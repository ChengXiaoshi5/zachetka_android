from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
res = root / 'android/app/src/main/res'
blue = '#075bea'
white = '#ffffff'


def mark(draw, size, color, factor=1.0):
    scale = size / 192 * factor
    offset = size * (1 - factor) / 2

    def p(x, y):
        return (round(offset + x * scale), round(offset + y * scale))

    width = max(2, round(8 * scale))
    cap = [p(28, 75), p(96, 42), p(164, 75), p(96, 108), p(28, 75)]
    draw.line(cap, fill=color, width=width, joint='curve')
    for x in (54, 138):
        draw.line([p(x, 88), p(x, 128)], fill=color, width=width)
    curve = []
    for i in range(41):
        t = i / 40
        x = (1-t)**2*54 + 2*(1-t)*t*96 + t*t*138
        y = (1-t)**2*128 + 2*(1-t)*t*159 + t*t*128
        curve.append(p(x, y))
    draw.line(curve, fill=color, width=width, joint='curve')
    draw.line([p(164, 76), p(164, 124)], fill=color, width=width)


def icon(size, round_shape=False):
    canvas = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
    draw = ImageDraw.Draw(canvas)
    if round_shape:
        draw.ellipse((0, 0, 1023, 1023), fill=blue)
    else:
        draw.rounded_rectangle((0, 0, 1023, 1023), radius=224, fill=blue)
    mark(draw, 1024, white)
    return canvas.resize((size, size), Image.Resampling.LANCZOS)


def foreground(size):
    canvas = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
    mark(ImageDraw.Draw(canvas), 1024, white, factor=0.82)
    return canvas.resize((size, size), Image.Resampling.LANCZOS)


for density, scale in [('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)]:
    folder = res / f'mipmap-{density}'
    icon(round(48 * scale)).save(folder / 'ic_launcher.png')
    icon(round(48 * scale), True).save(folder / 'ic_launcher_round.png')
    foreground(round(108 * scale)).save(folder / 'ic_launcher_foreground.png')

background = res / 'values/ic_launcher_background.xml'
background.write_text('<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#075bea</color></resources>\n')

for splash in res.rglob('splash.png'):
    old = Image.open(splash)
    width, height = old.size
    canvas = Image.new('RGB', old.size, white)
    size = round(min(width, height) * 0.25)
    drawing = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
    mark(ImageDraw.Draw(drawing), 1024, blue)
    drawing = drawing.resize((size, size), Image.Resampling.LANCZOS)
    canvas.paste(drawing, ((width-size)//2, (height-size)//2), drawing)
    canvas.save(splash)
