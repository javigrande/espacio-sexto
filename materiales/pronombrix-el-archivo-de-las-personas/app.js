(() => {
'use strict';
const M=window.MISIONES;
const TOTAL=M.reduce((s,m)=>s+m.questions.length,0);
const KEY='pronombrix_v1_espacio6';
const colors={gold:['#ffd56b','#bd873c'],cyan:['#5ee6ef','#237a92'],pink:['#ffa0c4','#9e4071'],green:['#8aebb0','#326f64'],violet:['#c6a9ff','#624c9d'],orange:['#ffc28f','#a36b53']};
let S={solved:{},points:0,energy:5,mistakes:0,sound:true,mission:0,q:0};
let selected=[],options=[],locked=false;
const $=q=>document.querySelector(q);
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
function load(){try{let v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&typeof v==='object'&&v.solved)S={...S,...v}}catch{}}
function key(mi,qi){return mi+'_'+qi}
function completed(mi){return M[mi].questions.every((q,i)=>S.solved[key(mi,i)])}
function unlocked(mi){return mi===0||completed(mi-1)}
function totalDone(){return Object.keys(S.solved).filter(k=>S.solved[k]).length}
function navigate(id){document.querySelectorAll('.screen').forEach(e=>e.classList.toggle('visible',e.id===id));$('#headerProgress').textContent=totalDone()+'/'+TOTAL+' RESUELTOS';if(id==='map')drawMap();window.scrollTo({top:0,behavior:'instant'})}
window.navigate=navigate;
function beep(good=true){if(!S.sound)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const ctx=new AC();let osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=good?'sine':'triangle';osc.frequency.setValueAtTime(good?510:180,ctx.currentTime);if(good)osc.frequency.exponentialRampToValueAtTime(810,ctx.currentTime+.17);gain.gain.setValueAtTime(.07,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.24);osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.25);osc.onended=()=>ctx.close()}catch{}}
window.toggleSound=()=>{S.sound=!S.sound;save();$('#soundToggle').textContent=S.sound?'♪ ON':'♪ OFF'};
window.fullScreen=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()};
window.openReference=()=>{$('#refModal').classList.remove('hidden')};
window.closeReference=()=>{$('#refModal').classList.add('hidden')};
$('#refModal').addEventListener('click',e=>{if(e.target.id==='refModal')closeReference()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeReference()});
function drawMap(){
 $('#countAll').textContent=totalDone()+' / '+TOTAL;$('#pointsAll').textContent=S.points;$('#energyAll').textContent='●'.repeat(S.energy)+'○'.repeat(5-S.energy);
 const grid=$('#missionGrid');grid.innerHTML='';
 M.forEach((m,i)=>{
  const done=completed(i),off=!unlocked(i),btn=document.createElement('button');btn.className='mission-card'+(done?' done':'')+(off?' locked':'');btn.disabled=off;btn.style.setProperty('--accent',colors[m.theme][0]);
  const good=m.questions.filter((q,j)=>S.solved[key(i,j)]).length;
  btn.innerHTML=`<span class="state">${done?'✓ COMPLETADA':off?'◇ BLOQUEADA':'✦ DISPONIBLE'}</span><div class="number">${m.icon}</div><h3>${m.name}</h3><p>${m.desc}</p><span class="state">${good}/${m.questions.length} DESAFÍOS</span>`;
  btn.onclick=()=>beginMission(i);grid.appendChild(btn)
 });
}
function firstUnsolved(mi){return M[mi].questions.findIndex((q,i)=>!S.solved[key(mi,i)])}
function beginMission(mi){if(!unlocked(mi))return;S.mission=mi;let ix=firstUnsolved(mi);if(ix<0)ix=0;S.q=ix;save();renderQuestion();navigate('game')}
function scene(mi){const m=M[mi];const [c,g]=colors[m.theme];$('#scenePanel').style.setProperty('--accent',c);$('#scenePanel').style.setProperty('--accent-glow',g+'bb');$('#missionNumber').textContent='ARCHIVO '+m.icon;$('#missionShort').textContent=m.short.toUpperCase();$('#sceneTitle').textContent=m.name;$('#sceneDescription').textContent=m.desc;$('#artToken').textContent=['YO','TÚ','MÍ','NOS','ELLA','P·'][mi]}
function shuffle(a){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function renderQuestion(){
 const mi=S.mission,qi=S.q,m=M[mi],q=m.questions[qi];locked=!!S.solved[key(mi,qi)];selected=[];options=[];scene(mi);
 $('#gamePosition').textContent=`${qi+1} / ${m.questions.length}`;$('#gamePoints').textContent=S.points;$('#gameEnergy').textContent=S.energy;$('#questionLabel').textContent=`DESAFÍO ${String(qi+1).padStart(2,'0')} DE ${String(m.questions.length).padStart(2,'0')}`;$('#questMeterFill').style.width=((qi+1)/m.questions.length*100)+'%';$('#questionText').textContent=q.q;
 const types={choice:'ELIGE UNA RESPUESTA',classify:'CLASIFICA CON PRECISIÓN',multi:'SELECCIONA TODAS LAS CORRECTAS',fill:'COMPLETA EL MENSAJE'};
 $('#questionType').textContent=types[q.type]||'RESUELVE';$('#feedback').textContent='';$('#feedback').className='feedback';$('#checkBtn').classList.toggle('hidden',locked);$('#nextBtn').classList.toggle('hidden',!locked);
 const body=$('#questionInputs');body.innerHTML='';
 if(q.type==='fill'){
  const inp=document.createElement('input');inp.className='input-answer';inp.type='text';inp.autocomplete='off';inp.placeholder='Escribe el pronombre correcto…';inp.id='textAnswer';inp.disabled=locked;inp.maxLength=60;inp.onkeydown=e=>{if(e.key==='Enter'&&!locked)checkAnswer()};body.appendChild(inp);const tip=document.createElement('div');tip.className='input-hint';tip.textContent='Escribe solo la palabra que falta, con sus tildes si las lleva.';body.appendChild(tip)
 }else{
  options=shuffle(q.options.map((text,idx)=>({text,idx})));const box=document.createElement('div');box.className='option-list';
  options.forEach((o,j)=>{const b=document.createElement('button');b.type='button';b.className='option';b.dataset.idx=o.idx;b.innerHTML=`<span class="optkey">${'ABCDE'[j]}</span><span>${o.text}</span>`;
   b.onclick=()=>{if(locked)return;if(q.type==='multi'){selected=selected.includes(o.idx)?selected.filter(x=>x!==o.idx):[...selected,o.idx]}else selected=[o.idx];box.querySelectorAll('button').forEach(btn=>btn.classList.toggle('selected',selected.includes(Number(btn.dataset.idx))))};box.appendChild(b)
  });body.appendChild(box)
 }
 if(locked){showCorrectAnswer(q);$('#feedback').innerHTML='<strong>Ya habías superado este desafío.</strong>'+q.why;$('#feedback').classList.add('good')}
}
function normalize(v){return String(v??'').trim().toLowerCase().normalize('NFC').replace(/[.!?¡¿,;:]+$/,'').replace(/\s+/g,' ')}
function equalSet(a,b){return a.length===b.length&&a.every(x=>b.includes(x))}
function showCorrectAnswer(q){if(q.type==='fill')return;document.querySelectorAll('.option').forEach(b=>{let i=Number(b.dataset.idx);if(q.type==='multi'?(q.a.includes(i)):(q.a===i))b.classList.add('correct');b.disabled=true})}
window.checkAnswer=function(){
 if(locked)return;const mi=S.mission,qi=S.q,q=M[mi].questions[qi];let ok=false;
 if(q.type==='fill'){let v=$('#textAnswer').value;ok=q.a.some(a=>normalize(a)===normalize(v));if(!v.trim())return}
 else {if(!selected.length)return;ok=q.type==='multi'?equalSet(selected,q.a):selected[0]===q.a}
 const f=$('#feedback');f.className='feedback '+(ok?'good':'bad');
 if(ok){locked=true;const was=!!S.solved[key(mi,qi)];S.solved[key(mi,qi)]=true;if(!was)S.points+=100;save();beep(true);f.innerHTML='<strong>✦ ¡ACIERTO! Archivo recuperado · +100 puntos</strong>'+q.why;showCorrectAnswer(q);$('#checkBtn').classList.add('hidden');$('#nextBtn').classList.remove('hidden')}
 else{S.mistakes++;S.energy=Math.max(0,S.energy-1);if(S.energy===0)S.energy=5;save();beep(false);f.innerHTML='<strong>◇ Todavía no. Revisa las pistas e inténtalo otra vez.</strong>'+q.why;$('#gameEnergy').textContent=S.energy;
  if(q.type!=='fill'){document.querySelectorAll('.option').forEach(b=>b.classList.toggle('wrong',selected.includes(Number(b.dataset.idx))));setTimeout(()=>{if(!locked)document.querySelectorAll('.option').forEach(b=>b.classList.remove('wrong'))},700)}
 }
 $('#gamePoints').textContent=S.points;$('#headerProgress').textContent=totalDone()+'/'+TOTAL+' RESUELTOS'
};
window.nextQuestion=function(){
 const mi=S.mission;let ix=firstUnsolved(mi);if(ix<0){chapterDone(mi);return}S.q=ix;save();renderQuestion();window.scrollTo({top:0,behavior:'instant'})
};
function chapterDone(mi){const m=M[mi];$('#chapterTitle').textContent=m.name+' · completada';$('#chapterText').textContent=mi===M.length-1?'Has superado los seis archivos. El sistema ya puede interpretar los pronombres correctamente.':'Has recuperado este archivo. Ahora podrás aplicar lo aprendido en una misión con mayor dificultad.';$('#chapterScore').textContent=`${m.questions.length} / ${m.questions.length} desafíos · ${S.points} puntos`;$('#chapterNextBtn').textContent=mi===M.length-1?'VER RESULTADOS →':'SIGUIENTE MISIÓN →';navigate('chapter')}
window.goNextMission=function(){const i=S.mission+1;if(i<M.length)beginMission(i);else showFinal()};
function showFinal(){const rank=S.mistakes<=5?'MAESTRÍA DEL ARCHIVO':S.mistakes<=15?'GUARDIÁN DE LOS PRONOMBRES':'EXPLORADOR DEL LENGUAJE';$('#finalMetrics').innerHTML=`<div><b>${totalDone()}/${TOTAL}</b>Retos resueltos</div><div><b>${S.points}</b>Puntos</div><div><b>${S.mistakes}</b>Intentos de refuerzo</div><div><b>${rank}</b>Rango</div>`;navigate('final')}
window.printResults=()=>window.print();
window.resetAll=function(){if(!confirm('¿Seguro que quieres reiniciar todos los desafíos y borrar el progreso guardado en este navegador?'))return;S={solved:{},points:0,energy:5,mistakes:0,sound:S.sound,mission:0,q:0};save();navigate('home')};
load();$('#soundToggle').textContent=S.sound?'♪ ON':'♪ OFF';$('#headerProgress').textContent=totalDone()+'/'+TOTAL+' RESUELTOS';
if(totalDone()===TOTAL)showFinal();
})();
