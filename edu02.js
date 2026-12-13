/* CPP-EDU-02 — local, offline pedagogy. No execution or automatic semantic grading. */
const EDU02 = (() => {
  'use strict';
  const tasks = Object.values(EDU02_LESSONS).flatMap(l => l.tasks);
  const lookup = Object.fromEntries(tasks.map(t => [t.id,t]));
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const map = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const str = x => typeof x === 'string' && x.length <= 20000;
  const count = x => Number.isSafeInteger(x) && x >= 0;
  const blank = () => ({version:1,tasks:{},reflections:{},legacyHelp:{}});
  const fresh = () => ({draft:'',snapshot:'',attempts:0,hint:0,externalHelp:false,observed:[],confirmed:false,evidence:null});
  const normalizeOutput = x => x.replace(/\r\n/g,'\n').trim();
  const outputsMatch = (r,t) => t.kind !== 'cpp' || (r.observed.length===t.cases.length && t.cases.every((c,i)=>normalizeOutput(r.observed[i])===normalizeOutput(c.expected)));
  const independent = r => r.evidence && r.evidence.help===0 && !r.evidence.external;
  const freshReflection = () => ({answer:'',snapshot:'',revealed:false});
  const keysOK = (o, allowed) => Object.keys(o).every(k=>allowed.includes(k));
  const reflectionKeys = Object.keys(EDU02_LESSONS).flatMap(id=>['prediction','debug','recall'].map(k=>id+'.'+k));
  function validate(s) {
    if (!map(s) || s.version !== 1 || !keysOK(s,['version','tasks','reflections','legacyHelp']) || !map(s.tasks) || !map(s.reflections) || !map(s.legacyHelp)) throw Error('Progresso de prática inválido');
    for (const [id,r] of Object.entries(s.tasks)) {
      if (!own(lookup,id) || !map(r) || !keysOK(r,Object.keys(fresh())) || !str(r.draft) || !str(r.snapshot) || !count(r.attempts) || !count(r.hint) || r.hint>5 || !Array.isArray(r.observed) || !r.observed.every(str) || (r.attempts ? (r.observed.length!==lookup[id].cases.length || !r.snapshot.trim()) : (r.observed.length!==0 || r.snapshot!=='' || r.hint!==0)) || typeof r.externalHelp!=='boolean' || typeof r.confirmed!=='boolean' || (!r.attempts && r.confirmed)) throw Error('Tentativa inválida: '+id);
      if (r.evidence!==null && (!map(r.evidence)||!keysOK(r.evidence,['attempt','help','kind','external'])||r.evidence.attempt!==r.attempts||!count(r.evidence.help)||r.evidence.help>r.hint||r.evidence.kind!==lookup[id].kind||typeof r.evidence.external!=='boolean'||(r.evidence.external&&!r.externalHelp)||!outputsMatch(r,lookup[id])||!r.confirmed||!r.attempts||!r.observed.every(v=>v.trim()))) throw Error('Evidência inválida: '+id);
    }
    for (const [id,r] of Object.entries(s.reflections)) if (!reflectionKeys.includes(id)||!map(r)||!keysOK(r,Object.keys(freshReflection()))||!str(r.answer)||!str(r.snapshot)||typeof r.revealed!=='boolean'||(r.revealed&&!r.snapshot.trim())) throw Error('Reflexão inválida');
    for (const [id,v] of Object.entries(s.legacyHelp)) if (!own(EDU02_LESSONS,id)||v!==true) throw Error('Ajuda inválida');
    return s;
  }
  function get(s,id) { if(!own(lookup,id)) throw Error('Desafio desconhecido'); return s.tasks[id] || (s.tasks[id]=fresh()); }
  function submit(r,t) { if(!r.draft.trim()) return false; r.snapshot=r.draft; r.attempts++; r.observed=t.cases.map(()=> ''); r.confirmed=false; r.evidence=null; return true; }
  function hint(r) { if(!r.attempts || r.draft!==r.snapshot || r.hint>=5) return false; r.hint++; return true; }
  function verify(r,t) { if(!r.attempts||r.draft!==r.snapshot||!r.confirmed||r.observed.length!==t.cases.length||!r.observed.every(v=>v.trim())||!outputsMatch(r,t)) return false; r.evidence={attempt:r.attempts,help:r.hint,kind:t.kind,external:r.externalHelp}; return true; }
  function status(r) { if(!r) return 'Não iniciado'; if(r.evidence) return independent(r)?'Prática autodeclarada sem dicas ou ajuda declarada':r.evidence.help===5?'Prática autodeclarada com solução':r.evidence.external?'Prática autodeclarada com ajuda externa':'Prática autodeclarada com dicas'; return r.attempts?'Tentativa registrada':r.draft?'Rascunho':'Não iniciado'; }
  function stats(s) { const rs=Object.values(s.tasks), ev=rs.filter(r=>r.evidence); return {attempted:rs.filter(r=>r.attempts).length, verified:ev.length, independent:ev.filter(independent).length, assisted:ev.filter(r=>!independent(r)).length, revealed:rs.filter(r=>r.hint===5).length, reflections:Object.values(s.reflections).filter(r=>r.revealed).length}; }
  function recommended(s,id) { const a=lookup[id+'.core'], b=lookup[id+'.transfer']; return a && !s.tasks[a.id]?.evidence ? a.id : b && !s.tasks[b.id]?.evidence ? b.id : null; }
  return {tasks,lookup,blank,validate,get,freshReflection,submit,hint,verify,status,stats,recommended,outputsMatch,independent};
})();
