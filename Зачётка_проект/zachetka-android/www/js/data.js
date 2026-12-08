'use strict';
let catalog, interfaceContent, subjectById, baseQuestions;
async function loadData() {
  const load = async path => { const r = await fetch(path); if(!r.ok) throw new Error(path + ': ' + r.status); return r.json(); };
  [catalog, interfaceContent] = await Promise.all([load('data/questions.json'), load('data/interface.json')]);
  subjectById = new Map(catalog.subjects.map(s => [s.id,s]));
  baseQuestions = new Map(catalog.questions.map(q => [q.id,q]));
}
function question(id) { return state.overrides[id] || baseQuestions.get(id); }
function questionsFor(id) { return catalog.questions.filter(q => q.subject_id === id).map(q => question(q.id)); }
