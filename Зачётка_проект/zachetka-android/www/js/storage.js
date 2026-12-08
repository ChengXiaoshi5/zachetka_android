const storageKey = 'zachetka.framework7.v2';
const fresh = () => ({version:2,registered:false,semester:1,profile:{name:'Студент Обыкновенный',group:'АС-23-04',email:'student@example.com',phone:'+7 (926) 481-73-05',birthday:'0001-01-01'},documents:{},answers:{},overrides:{},results:[],draft:null,plan:[],notificationsRead:false,lastChallenge:-1,applicationSubmitted:null,subscriptionSubmitted:null});
let state = fresh();
let storageFailed = false;
function restoreState() {
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (stored?.version === 2) state = {...state,...stored,profile:{...state.profile,...stored.profile}};
  if (!catalog.semesters.some(s => s.id === state.semester)) state.semester = 1;
  state.results = state.results.filter(r => subjectById.has(r.subjectId));
  for (const [id,opt] of Object.entries(state.answers)) if (!baseQuestions.has(id) || !question(id).options.some(o => o.id === opt)) delete state.answers[id];
  if (state.draft && (!state.draft.ids.length || state.draft.ids.some(id => !baseQuestions.has(id)) || state.draft.index >= state.draft.ids.length)) state.draft = null;
} catch { storageFailed = true; }
}
function save() { try { localStorage.setItem(storageKey,JSON.stringify(state)); storageFailed=false; } catch { storageFailed=true; toast('Не удалось сохранить данные. Освободите место в браузере.'); } }
