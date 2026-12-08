# Зачётка для Android

Это Android-приложение на Capacitor с интерфейсом Framework7. Веб-файлы и Framework7 входят в APK, поэтому локальный HTTP-сервер для запуска на телефоне не нужен.

## Установка на телефон

Передайте файл `Зачётка-Android-debug.apk` на Android-устройство и откройте его. Если система попросит разрешить установку приложений из этого источника, подтвердите установку для выбранного файлового менеджера.

## Сборка из исходников

Нужны Node.js, Android Studio и Android SDK. Откройте каталог `android` в Android Studio или выполните:

```bash
npm install
npm run prepare:web
npm run sync
npm run build:apk
```

Результат появится в `android/app/build/outputs/apk/debug/app-debug.apk`.

Веб-код находится в `www`. После его изменения выполните `npm run sync` перед новой сборкой.
