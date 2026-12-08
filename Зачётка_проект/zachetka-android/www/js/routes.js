let frameworkApp, mainView;
let route = {name:'welcome'};
let stack = [];
let navigationSerial = 0;
let pendingNavigation = null;
const routeNames = ["welcome", "register", "home", "subject", "quiz", "result", "review", "mistakes", "transcript", "profile", "settings", "documents", "document", "application", "plan", "add-plan", "notifications", "subscription", "checkout", "terms", "subapproval", "editor", "edit"];
const routeMarkup = name => `<div class="page f7-route-page" data-name="${name}"><div class="z-screen app"></div></div>`;
const routes = routeNames.map(name => ({path:`/${name}/`, content:routeMarkup(name)}));
function completeNavigation(pageEl) {
  const pending = pendingNavigation; if(!pending) return;
  pendingNavigation=null;
  screenRoot=pageEl.querySelector('.z-screen');
  render(pending.reverse); window.scrollTo(0,pending.scroll); maybePromotion();
}
function initializeFramework() {
  if(typeof Framework7 !== 'function') {document.documentElement.dataset.framework='fallback'; return;}
  frameworkApp = new Framework7({el:'#framework-app',name:'Зачётка',theme:'ios',routes, touch:{tapHold:false}});
  frameworkApp.on('pageInit', page => {if(pendingNavigation) completeNavigation(page.el);});
  mainView=frameworkApp.views.create('.view-main',{url:'/welcome/',browserHistory:false,iosSwipeBack:false,animate:false});
  screenRoot=document.querySelector('.f7-route-page.page-current .z-screen') || document.querySelector('.z-screen');
  document.documentElement.dataset.framework='framework7';
}
function navigateScreen(reverse=false,scroll=0) {
  if(!mainView){render(reverse);window.scrollTo(0,scroll);maybePromotion();return;}
  pendingNavigation={reverse,scroll};
  mainView.router.navigate('/'+route.name+'/?n='+(++navigationSerial),{reloadCurrent:true,ignoreCache:true,animate:false});
}
function go(name,params={},root=false) {closeModal();if(root) stack=[];else stack.push({...route,scroll:window.scrollY});route={name,...params};navigateScreen();}
function back() {closeModal();route=stack.pop()||{name:state.registered?'home':'welcome'};navigateScreen(true,route.scroll||0);}
function render(reverse=false) {
  const screens={welcome:splashPage,register:registrationPage,home:homePage,subject:subjectPage,quiz:quizPage,result:resultPage,review:reviewPage,mistakes:mistakesPage,transcript:transcriptPage,profile:profilePage,settings:settingsPage,documents:documentsPage,document:documentPage,application:applicationPage,plan:planPage,'add-plan':addPlanPage,notifications:notificationsPage,subscription:subscriptionPage,checkout:checkoutPage,terms:termsPage,subapproval:subapprovalPage,editor:editorPage,edit:editPage};
  (screens[route.name]||homePage)();if(reverse)$('#page').classList.add('reverse');document.title=($('#page h1')?.textContent||'Зачётка');
}
