
const WORKER="https://espacio-sexto-resultados.javigr77.workers.dev/api/attempts";
const ACTIVITY_ID="lengua-numerales-cardinales-ordinales-funciones";
const ACTIVITY_TITLE="Misión Numerales · Cardinales, ordinales y funciones";
const $=s=>document.querySelector(s);
let Q=[],mode="practice",idx=0,answers=[],started=null,studentCode="",group="",xp=0,combo=0,bestCombo=0;

async function init(){
 Q=await fetch("questions.json").then(r=>r.json());
 mode=document.body.dataset.mode||"practice";
 $("#total").textContent=Q.length;
 if(mode==="evaluation") $("#identity").classList.remove("hidden"); else startQuiz();
}
async function startEvaluation(){
 const v=await window.ESPACIO6_validateStudent($("#studentCode").value,$("#group").value);
 $("#identityMsg").textContent="";
 if(!v.ok){$("#identityMsg").textContent=v.error;return}
 studentCode=v.code;group=v.group;$("#identity").classList.add("hidden");startQuiz();
}
function startQuiz(){started=new Date().toISOString();$("#quiz").classList.remove("hidden");render()}
function render(){
 const q=Q[idx];
 $("#mission").textContent=q.mission;
 $("#qnum").textContent=idx+1;
 $("#bar").style.width=(idx/Q.length*100)+"%";
 $("#question").textContent=q.q;

 const box=$("#options");
 box.innerHTML="";
 $("#feedback").textContent="";
 $("#next").disabled=true;

 // Barajado Fisher-Yates: la respuesta correcta puede aparecer en cualquier posición.
 const shuffled=q.o.map((text,originalIndex)=>({text,originalIndex}));
 for(let i=shuffled.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
 }
 q._shuffled=shuffled;

 shuffled.forEach((opt,displayIndex)=>{
   const b=document.createElement("button");
   b.className="opt";
   b.textContent=String.fromCharCode(65+displayIndex)+". "+opt.text;
   b.onclick=()=>choose(displayIndex);
   box.appendChild(b);
 });

 updateHud();
}

function choose(displayIndex){
 const q=Q[idx];
 const selected=q._shuffled[displayIndex];

 // Guardamos el índice ORIGINAL para que evaluación y registro sigan siendo correctos.
 answers[idx]=selected.originalIndex;

 [...document.querySelectorAll(".opt")].forEach((b,n)=>b.classList.toggle("sel",n===displayIndex));
 $("#next").disabled=false;

 if(mode==="practice"){
   const ok=selected.originalIndex===q.a;

   [...document.querySelectorAll(".opt")].forEach((b,n)=>{
     b.disabled=true;
     const opt=q._shuffled[n];
     if(opt.originalIndex===q.a)b.classList.add("ok");
     if(n===displayIndex&&!ok)b.classList.add("bad");
   });

   if(ok){
     combo++;
     bestCombo=Math.max(bestCombo,combo);
     xp+=100+Math.min(combo*10,60);
     $("#feedback").textContent="✓ Correcto";
     $("#feedback").className="feedback good";
   }else{
     combo=0;
     $("#feedback").textContent="✗ Revisa la idea antes de continuar";
     $("#feedback").className="feedback badmsg";
   }
   updateHud();
 }
}

function nextQ(){if(answers[idx]===undefined)return;if(mode==="evaluation"){const ok=answers[idx]===Q[idx].a;if(ok){combo++;bestCombo=Math.max(bestCombo,combo);xp+=100+Math.min(combo*10,60)}else combo=0}idx++;if(idx>=Q.length)finish();else render()}
function updateHud(){$("#xp").textContent=xp;$("#combo").textContent=combo}
async function finish(){
 const correct=answers.reduce((n,a,i)=>n+(a===Q[i].a?1:0),0),acc=Math.round(correct/Q.length*100),score=Math.round(correct/Q.length*100)/10;
 $("#quiz").classList.add("hidden");$("#result").classList.remove("hidden");
 $("#rCorrect").textContent=correct+"/"+Q.length;$("#rAcc").textContent=acc+"%";$("#rScore").textContent=score.toFixed(1).replace(".",",");$("#rXp").textContent=xp;
 const rank=acc>=95?"S+":acc>=90?"S":acc>=80?"A":acc>=70?"B":acc>=60?"C":"D";$("#rank").textContent=rank;
 if(mode==="evaluation"){
   const events=Q.map((q,i)=>({type:"answer",questionNumber:i+1,mission:q.mission,question:q.q,answer:q.o[answers[i]],expected:q.o[q.a],correct:answers[i]===q.a,xp,combo:bestCombo}));
   const payload={activityId:ACTIVITY_ID,activityTitle:ACTIVITY_TITLE,studentCode,group,startedAtIso:started,finishedAtIso:new Date().toISOString(),finished:true,xp,comboBest:bestCombo,correct,answered:answers.filter(x=>x!==undefined).length,accuracy:acc,score10:score,stage:4,events};
   await send(payload);
 }
}
async function send(payload){
 const status=$("#saveState");status.textContent="Guardando resultado…";status.className="feedback";
 try{
   const key="attempt_"+ACTIVITY_ID+"_"+studentCode+"_"+started;
   if(sessionStorage.getItem(key)==="sent"){status.textContent="✓ Resultado ya registrado";status.className="feedback good";return}
   const r=await fetch(WORKER,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
   if(!r.ok)throw new Error("No se pudo registrar");
   sessionStorage.setItem(key,"sent");status.textContent="✓ Resultado registrado correctamente";status.className="feedback good";
 }catch(e){
   window._pendingPayload=payload;status.textContent="No se ha podido registrar el resultado. No cierres esta página y avisa al profesor.";status.className="feedback badmsg";$("#retry").classList.remove("hidden");
 }
}
function retrySend(){if(window._pendingPayload)send(window._pendingPayload)}
window.addEventListener("DOMContentLoaded",init);
