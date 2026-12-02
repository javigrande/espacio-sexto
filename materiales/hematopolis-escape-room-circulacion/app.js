/* HEMATÓPOLIS — escape room educativo 6.º. Sin bibliotecas ni servicios externos. */
const $=s=>document.querySelector(s);
const ROOM_DOSSIERS=[
 {title:'El problema del transporte',text:'Cada célula necesita recibir nutrientes y oxígeno, y también genera desechos que deben retirarse. El sistema circulatorio conecta los puntos de abastecimiento, los tejidos y los órganos de intercambio. Analiza qué ocurre cuando falta una de esas conexiones.',question:'¿Qué funciones se mantienen si el corazón late, pero un vaso está interrumpido?'},
 {title:'Pista científica: circuito menor',text:'En el recorrido pulmonar, la sangre sale del corazón hacia los pulmones, atraviesa vasos cada vez más finos y regresa al corazón. Los capilares pulmonares permiten perder dióxido de carbono y tomar oxígeno. Importa distinguir el vaso de salida y el de regreso.',question:'¿Cómo sabes si un vaso pulmonar se dirige hacia el corazón o sale de él?'},
 {title:'Pista científica: circuito mayor',text:'En el recorrido general, la sangre impulsada desde el corazón se distribuye por arterias, alcanza los capilares del cuerpo y se reúne en venas para regresar al corazón. En los tejidos se deja oxígeno y se recoge dióxido de carbono.',question:'¿Por qué hacen falta capilares entre arterias y venas?'},
 {title:'Dos recorridos conectados',text:'El circuito de los pulmones recibe el nombre de circulación menor. El que va al resto del cuerpo es el mayor. Son dos recorridos conectados: la sangre viaja por vasos y pasa dos veces por el corazón al completar el viaje completo.',question:'¿Cómo explicarías «doble» y «cerrada» usando un único dibujo?'},
 {title:'Pista científica: el ciclo cardíaco',text:'Cada contracción del músculo cardíaco es un latido. Las aurículas se contraen y envían sangre a los ventrículos; después se contraen los ventrículos para impulsar la sangre a las arterias; al relajarse el corazón, entra sangre de nuevo. El texto ofrece 70–90 latidos/min como intervalo orientativo en personas jóvenes, con variaciones individuales.',question:'¿Qué cambiaría si el corazón se contrajera, pero no se relajara para llenarse?'},
 {title:'Pista científica: válvulas y sonidos',text:'En cada ciclo se oyen dos ruidos. El primero se asocia al cierre de las válvulas entre aurículas y ventrículos al comenzar la sístole ventricular. El segundo aparece al iniciarse la diástole. Un cierre defectuoso puede dejar que sangre retroceda durante una contracción.',question:'¿Por qué un flujo que retrocede dificulta la eficacia del bombeo?'},
 {title:'Todas las pruebas están conectadas',text:'Una respuesta completa debe combinar: intercambio gaseoso en los pulmones, circulación hacia los tejidos, retorno por las venas y contracciones coordinadas del corazón. Comprueba el sistema como un conjunto: no basta con que una sola pieza funcione.',question:'Si falla la entrega de oxígeno, ¿qué tres tipos de causas investigarías?'},
];
const REFLECTIONS=[
 'Explica por qué el latido del corazón no es suficiente si los pulmones o los vasos dejan de funcionar.',
 'Un compañero cree que todas las venas transportan sangre con poco oxígeno. ¿Qué prueba del circuito pulmonar usarías para explicarle por qué no siempre es así?',
 'Imagina que hay oxígeno en los pulmones pero no llega a los dedos del pie. ¿Qué recorrido revisarías y por qué?',
 'Explica con tus palabras qué significan doble y cerrada y predice qué sucede cuando se rompe un vaso.',
 'Relaciona las fases del latido con el movimiento de sangre y explica por qué las tres son necesarias.',
 'Explica la cadena de causa y consecuencia: válvula que no ajusta → sangre que retrocede → dificultad para impulsar suficiente sangre.',
 'Describe sin copiar el esquema la ruta completa de la sangre e integra el intercambio en pulmones y tejidos.'
];
const ROOM_KEYS=[
 {name:'Función vital recuperada',summary:'La circulación distribuye nutrientes y oxígeno, y retira desechos producidos por las células.',code:'TRANSPORTE'},
 {name:'Circuito pulmonar recuperado',summary:'Ventrículo derecho → arteria pulmonar → capilares pulmonares (toma O₂ y deja CO₂) → venas pulmonares → aurícula izquierda.',code:'OXIGENAR'},
 {name:'Circuito general recuperado',summary:'Ventrículo izquierdo → aorta → arterias → capilares del cuerpo (entrega O₂ y recoge CO₂) → venas cavas → aurícula derecha.',code:'DISTRIBUIR'},
 {name:'Lazo doble y cerrado',summary:'La sangre viaja dentro de vasos y completa dos circuitos conectados, pasando dos veces por el corazón.',code:'DOS CIRCUITOS'},
 {name:'Latido sincronizado',summary:'Sístole auricular → sístole ventricular → diástole (relajación). Ejemplo: 80 lat/min × 60 × 24 = 115 200 latidos/día.',code:'CICLO'},
 {name:'Válvulas protegidas',summary:'Primer ruido: cierre de válvulas entre aurículas y ventrículos al iniciar sístole ventricular. Segundo ruido: inicio de diástole. Un cierre defectuoso puede dejar retroceder sangre.',code:'FLUJO DIRIGIDO'},
 {name:'Reactor restablecido',summary:'Para abastecer las células se necesitan intercambios pulmonares, transporte sanguíneo continuo y contracciones coordinadas del corazón.',code:'VIDA'}
];
const FIRST=()=>({version:1,room:0,solved:{},tries:0,hints:0,xp:0,usedHints:{},mistakes:{},reflections:{}});
const KEY='hematopolis_escaperoom_2026_27_v1';
let S=FIRST(),qNow=null,draft=null,optionsOrder=[],sequenceOrder=[],matchOrder=[];
const ICONS={central:'♥',lungs:'O₂',cells:'✦',network:'∞',heartbeat:'⌁',valves:'◈',reactor:'✶'};
const THINK={single:'Contrasta todas las posibilidades. ¿Cuál explica mejor lo que sucede?',multi:'Puede haber más de una opción correcta. Busca relaciones y descarta contradicciones.',order:'Construye un recorrido lógico: de dónde sale, qué ocurre y adónde llega.',match:'Asocia cada elemento con su función. Considera el papel que desempeña.',numeric:'Calcula, escribe solo el número y explica oralmente tu operación.'};
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.version===1&&typeof x.solved==='object')S={...FIRST(),...x}}catch(e){}}
function completed(i){return CHALLENGES.filter(x=>x.room===i).every(q=>S.solved[q.id]);}
function roomOpen(i){return i===0||(completed(i-1)&&String(S.reflections?.[i-1]||'').trim().length>=45);}
function doneRooms(){return ROOMS.filter((_,i)=>completed(i)).length;}
function countIn(i){return CHALLENGES.filter(q=>q.room===i&&S.solved[q.id]).length;}
function randomize(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
function safe(s){return String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function setView(id){document.querySelectorAll('.screen').forEach(el=>el.classList.toggle('visible',el.id===id));scrollTo({top:0,behavior:'instant'});updateHUD();}
function updateHUD(){$('#scoreHud').textContent='✦ '+S.xp+' XP';$('#roomHud').textContent=doneRooms()+' / 7 SALAS';}
function openMap(){renderMap();setView('map');}
function renderMap(){
 const g=$('#mapGrid');g.innerHTML='';ROOMS.forEach((room,i)=>{
  const open=roomOpen(i),done=completed(i),num=countIn(i),total=CHALLENGES.filter(q=>q.room===i).length;
  const b=document.createElement('button');b.type='button';b.disabled=!open;b.className='room-card'+(!open?' locked':'')+(done?' finished':'');b.style.setProperty('--room',room.color);
  b.innerHTML=`<div class="rnum">${safe(room.symbol)}</div><h3>${safe(room.name)}</h3><p>${safe(room.desc)}</p><span class="rstatus">${done?'✓ SALA RESUELTA':open?`${num}/${total} PRUEBAS · ENTRAR →`:'⌑ BLOQUEADA'}</span>`;
  b.addEventListener('click',()=>enterRoom(i));g.appendChild(b)
 });
 $('#mapPct').textContent=Math.round(doneRooms()/ROOMS.length*100)+'%';
}
function enterRoom(i){if(!roomOpen(i))return;S.room=i;save();nextUnsolved(i);}
function nextUnsolved(i){const qs=CHALLENGES.filter(q=>q.room===i);qNow=qs.find(q=>!S.solved[q.id]);if(!qNow){roomDoneModal(i);return}draft=null;renderQuestion();setView('challenge');}
function renderQuestion(){
 const r=ROOMS[qNow.room],qs=CHALLENGES.filter(q=>q.room===qNow.room),local=qs.findIndex(x=>x.id===qNow.id);
 $('.mission-panel').style.setProperty('--accent',r.color);$('#missionIllustration').style.setProperty('--accent',r.color);
 $('#sceneGiant').textContent=ICONS[r.scene];$('#missionNumber').textContent=`SALA ${r.symbol} · ${r.tag}`;
 $('#missionName').textContent=r.name;$('#missionDesc').textContent=r.desc;$('#missionSkill').textContent=r.skill;
 $('#stepCount').textContent=countIn(qNow.room)+' / '+qs.length;$('#stepMeter').style.width=(countIn(qNow.room)/qs.length*100)+'%';
 $('#questionCode').textContent=`PRUEBA ${String(local+1).padStart(2,'0')} / ${qs.length} · ${qNow.id.toUpperCase()}`;
 $('#questionType').textContent=({single:'DECISIÓN',multi:'SELECCIÓN DE PRUEBAS',order:'RECONSTRUCCIÓN',match:'CONEXIONES',numeric:'CÁLCULO'})[qNow.kind];
 $('#caseLabel').textContent=qNow.lead;$('#questionText').textContent=qNow.prompt;$('#thinkingPrompt').textContent=THINK[qNow.kind];
 $('#feedback').innerHTML='';$('#feedback').className='feedback';$('#hintArea').hidden=true;$('#hintArea').textContent='';
 $('#continueBtn').hidden=true;$('#verifyBtn').hidden=false;$('#hintBtn').disabled=!!S.usedHints[qNow.id];
 if(draft===null)draft=qNow.kind==='multi'?[]:qNow.kind==='order'?[]:qNow.kind==='match'?{}:null;
 buildInteraction();
}
function buildInteraction(){
 const w=$('#interaction');w.innerHTML='';const q=qNow;
 if(q.kind==='single'||q.kind==='multi'){
  if(!optionsOrder.length||optionsOrder.key!==q.id){optionsOrder=randomize(q.choices.map((txt,id)=>({txt,id})));optionsOrder.key=q.id;}
  const g=document.createElement('div');g.className='option-list';
  optionsOrder.forEach((o,j)=>{const checked=q.kind==='single'?draft===o.id:draft.includes(o.id);
   const b=document.createElement('button');b.type='button';b.className='option'+(checked?' selected':'');b.setAttribute('aria-pressed',String(checked));
   b.innerHTML=`<span class="option-bullet">${q.kind==='multi'?'✓':String.fromCharCode(65+j)}</span><span>${safe(o.txt)}</span>`;
   b.onclick=()=>{if(q.kind==='single'){draft=o.id}else{if(draft.includes(o.id))draft=draft.filter(x=>x!==o.id);else draft=[...draft,o.id]}buildInteraction()};g.appendChild(b)
  });w.appendChild(g);
 }else if(q.kind==='order'){
  if(sequenceOrder.key!==q.id){sequenceOrder=randomize(q.choices.map((txt,id)=>({txt,id})));sequenceOrder.key=q.id;}
  const z=document.createElement('div');z.className='sequence';let bank=document.createElement('div');bank.className='seq-bank';bank.innerHTML='<h3>Piezas disponibles · toca para añadir</h3>';
  sequenceOrder.forEach(o=>{const b=document.createElement('button');b.type='button';b.className='seq-item';b.disabled=draft.includes(o.id);b.textContent=o.txt;b.onclick=()=>{draft.push(o.id);buildInteraction()};bank.appendChild(b)});
  let used=document.createElement('div');used.className='seq-slots';used.innerHTML='<h3>Tu recorrido · toca para retirar</h3>';
  if(!draft.length){used.innerHTML+='<div class="empty-slot">Todavía no has colocado ninguna pieza.</div>'}
  draft.forEach((id,pos)=>{const row=document.createElement('div');row.className='seq-picked';let span=document.createElement('span');span.textContent=(pos+1)+'. '+q.choices[id];let b=document.createElement('button');b.type='button';b.textContent='×';b.title='Quitar esta pieza';b.onclick=()=>{draft.splice(pos,1);buildInteraction()};row.append(span,b);used.append(row)});z.append(bank,used);w.append(z)
 }else if(q.kind==='match'){
  if(matchOrder.key!==q.id){matchOrder=randomize(q.data.pairs.map((p,id)=>({label:p[1],id})));matchOrder.key=q.id;}
  const g=document.createElement('div');g.className='match-grid';q.data.pairs.forEach((p,i)=>{const row=document.createElement('div');row.className='match-row';const label=document.createElement('label');label.textContent=p[0];const sel=document.createElement('select');sel.setAttribute('aria-label','Función de '+p[0]);sel.innerHTML='<option value="">Selecciona una relación…</option>'+matchOrder.map(o=>`<option value="${o.id}">${safe(o.label)}</option>`).join('');sel.value=draft[i]??'';sel.onchange=()=>{draft[i]=sel.value===''?null:Number(sel.value)};row.append(label,sel);g.append(row)});w.append(g);
 }else if(q.kind==='numeric'){
  const z=document.createElement('div');z.className='numeric-box';const input=document.createElement('input');input.type='number';input.inputMode='numeric';input.min='0';input.placeholder='Tu resultado';input.setAttribute('aria-label','Resultado numérico');input.value=draft??'';input.oninput=()=>{draft=input.value};input.onkeydown=e=>{if(e.key==='Enter')verify()};z.append(input);const suffix=document.createElement('span');suffix.textContent=q.data.unit||'';z.append(suffix);w.append(z);
 }
}
function answerValid(){const q=qNow;if(q.kind==='single')return draft!==null;if(q.kind==='multi')return draft.length>0;if(q.kind==='order')return draft.length===q.choices.length;if(q.kind==='match')return Object.keys(draft).length===q.data.pairs.length&&Object.values(draft).every(v=>v!==null&&v!==undefined);if(q.kind==='numeric')return String(draft??'').trim()!=='';return false;}
function correct(){const q=qNow;if(q.kind==='single')return draft===q.answer;if(q.kind==='multi')return draft.length===q.answer.length&&q.answer.every(x=>draft.includes(x));if(q.kind==='order')return draft.length===q.choices.length&&q.answer.every((x,i)=>draft[i]===x);if(q.kind==='match')return q.answer.every((x,i)=>draft[i]===x);if(q.kind==='numeric')return Number(draft)===q.answer;return false;}
function verify(){
 if(!answerValid()){$('#feedback').className='feedback bad';$('#feedback').innerHTML='<b>Faltan datos.</b> Completa tu hipótesis antes de comprobarla.';return}
 S.tries++;if(correct()){
  const mis=S.mistakes[qNow.id]||0,tip=!!S.usedHints[qNow.id];const gained=Math.max(35,100-mis*25-(tip?15:0));S.solved[qNow.id]={xp:gained,tries:mis+1,hint:tip};S.xp+=gained;save();
  $('#feedback').className='feedback good';$('#feedback').innerHTML=`<h3>✓ HIPÓTESIS CONFIRMADA</h3><p>${safe(qNow.explanation)}</p><p class="reward">+${gained} XP · Evidencia incorporada al cuaderno</p>`;
  $('#verifyBtn').hidden=true;$('#continueBtn').hidden=false;$('#hintBtn').disabled=true;
  document.querySelectorAll('.interaction button,.interaction select,.interaction input').forEach(b=>b.disabled=true);
  updateHUD();
 }else{
  S.mistakes[qNow.id]=(S.mistakes[qNow.id]||0)+1;save();$('#feedback').className='feedback bad';
  const msgs=['Una de las conexiones no encaja. Busca una contradicción y revisa el recorrido.','Tu hipótesis deja una pieza sin explicar. ¿Qué pasaría antes y después?','Vuelve a comparar las pruebas: acertar exige explicar la relación entre ellas.'];
  $('#feedback').innerHTML=`<h3>✕ HIPÓTESIS INCOMPLETA</h3><p>${msgs[(S.mistakes[qNow.id]-1)%msgs.length]}</p><p>No pierdes la partida. Puedes modificar la respuesta o pedir una pista.</p>`;
 }
}
function showHint(){if(!qNow||S.usedHints[qNow.id])return;S.usedHints[qNow.id]=true;S.hints++;save();$('#hintArea').hidden=false;$('#hintArea').textContent='◈ PISTA DE INVESTIGACIÓN: '+qNow.hint;$('#hintBtn').disabled=true;}
function nextStep(){if(!qNow)return;const room=qNow.room;optionsOrder=[];sequenceOrder=[];matchOrder=[];if(completed(room))roomDoneModal(room);else nextUnsolved(room);}
function roomDoneModal(i){
 const k=ROOM_KEYS[i];
 const previous=String(S.reflections?.[i]||'');
 modal('SALA RESUELTA · '+ROOMS[i].name,
 `<div class="notebook-entry"><b>✓ NUEVA EVIDENCIA · ${safe(k.code)}</b><p>${safe(k.summary)}</p></div><div class="reflection-box"><h3>◈ CONSEJO DE INVESTIGADORES: EXPLICA TU RAZONAMIENTO</h3><p>${safe(REFLECTIONS[i])}</p><label for="reflectionAnswer">Tu explicación, con tus propias palabras:</label><textarea id="reflectionAnswer" rows="4" placeholder="Porque...; por eso...; si ocurre..., entonces...">${safe(previous)}</textarea><small>Al menos 45 caracteres. Esta reflexión no se corrige automáticamente: sirve para construir una explicación propia.</small><div class="reflection-error" id="reflectionError"></div></div><div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap"><button class="btn primary" id="modalNext">${i===ROOMS.length-1?'RESTABLECER EL REACTOR →':'REGISTRAR Y ENTRAR EN LA SIGUIENTE SALA →'}</button><button class="btn secondary" id="modalToMap">EXPLORAR EL MAPA</button></div>`);
 $('#modalNext').onclick=()=>{
  const val=$('#reflectionAnswer').value.trim();
  if(val.length<45){$('#reflectionError').textContent='Tu explicación necesita un poco más de desarrollo. Relaciona al menos dos ideas y justifícalas.';return}
  S.reflections[i]=val;save();closeModal();
  if(i===ROOMS.length-1)showVictory();else enterRoom(i+1);
 };
 $('#modalToMap').onclick=()=>{
  const val=$('#reflectionAnswer').value.trim();if(val.length>=45){S.reflections[i]=val;save()}
  closeModal();openMap()
 };
}
function modal(title,content){$('#modalTitle').textContent=title;$('#modalContent').innerHTML=content;$('#overlay').hidden=false;$('#modalClose').focus();}
function closeModal(){$('#overlay').hidden=true;}
function dossier(){const r=ROOM_DOSSIERS[S.room];modal('ARCHIVO CIENTÍFICO · SALA '+String(S.room+1).padStart(2,'0'),'<div class="notebook-entry"><b>'+safe(r.title)+'</b><p>'+safe(r.text)+'</p></div><div class="note-mini"><b>Pregunta para discutir con tu equipo:</b><p>'+safe(r.question)+'</p></div>')}
function notebook(){
 const done=ROOMS.map((_,i)=>completed(i));let h='<p>Las evidencias aparecen a medida que resuelves una sala. Al final podrás utilizarlas para explicar el sistema completo.</p>';
 ROOMS.forEach((r,i)=>{h+=`<div class="notebook-entry" style="border-color:${r.color}"><b>${done[i]?'✓':'⌑'} ${safe(r.name)} · ${done[i]?safe(ROOM_KEYS[i].code):'Pendiente'}</b><p>${done[i]?safe(ROOM_KEYS[i].summary):'Esta evidencia se obtendrá cuando superes todas las pruebas de la sala.'}</p></div>`});
 h+='<div class="note-mini"><b>Desafío de transferencia:</b> explica en voz alta qué relación existe entre el intercambio de gases, las dos vueltas de la sangre y las contracciones del corazón. No basta con enumerar palabras.</div>';modal('CUADERNO DE EVIDENCIAS',h);
}
function diagram(){
 const lungsDone=completed(1),bodyDone=completed(2),doubleDone=completed(3);
 const l=lungsDone?['Arteria pulmonar','Capilares pulmonares','Venas pulmonares']:['Conducto A','Zona X','Conducto B'];
 const b=bodyDone?['Aorta y arterias','Capilares del cuerpo','Venas cavas']:['Conducto C','Zona Y','Conducto D'];
 const html=`<p>Mapa esquemático reconstruido a partir de las evidencias: <b>los nombres se desbloquean cuando investigas cada circuito.</b></p><div class="diagram-wrap"><svg viewBox="0 0 840 475" role="img" aria-label="Esquema de circulación pulmonar y general"><defs><marker id="arrowCyan" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0 0 L9 4 L0 8 Z" fill="#4bdfca"/></marker><marker id="arrowPink" markerWidth="10" markerHeight="8" refX="8" refY="4" orient="auto"><path d="M0 0 L9 4 L0 8 Z" fill="#ff8b93"/></marker></defs><rect x="285" y="170" width="270" height="140" rx="25" fill="#18384a" stroke="#527889" stroke-width="3"/><text x="420" y="202" fill="white" font-size="21" font-weight="800" text-anchor="middle">CORAZÓN</text><text x="340" y="240" fill="#53e6d2" text-anchor="middle" font-size="15">Derecha</text><text x="502" y="240" fill="#ffacb5" text-anchor="middle" font-size="15">Izquierda</text><text x="340" y="267" fill="#fff" text-anchor="middle" font-size="13">VD / AD</text><text x="502" y="267" fill="#fff" text-anchor="middle" font-size="13">AI / VI</text><rect x="275" y="15" width="290" height="87" rx="22" fill="#214b59" stroke="#4bdfca" stroke-width="3"/><text x="420" y="54" fill="#fff" font-size="23" text-anchor="middle" font-weight="800">PULMONES</text><text x="420" y="79" fill="#8cf7e4" font-size="16" text-anchor="middle">${safe(l[1])}</text><rect x="275" y="377" width="290" height="87" rx="22" fill="#5b3548" stroke="#ff8b93" stroke-width="3"/><text x="420" y="413" fill="#fff" font-size="23" text-anchor="middle" font-weight="800">TEJIDOS</text><text x="420" y="438" fill="#ffb5bd" font-size="16" text-anchor="middle">${safe(b[1])}</text><path d="M333 170 Q140 120 275 55" stroke="#4bdfca" stroke-width="8" fill="none" marker-end="url(#arrowCyan)"/><path d="M563 55 Q700 120 505 170" stroke="#ff8b93" stroke-width="8" fill="none" marker-end="url(#arrowPink)"/><path d="M505 310 Q695 360 560 422" stroke="#ff8b93" stroke-width="8" fill="none" marker-end="url(#arrowPink)"/><path d="M277 422 Q145 365 335 310" stroke="#4bdfca" stroke-width="8" fill="none" marker-end="url(#arrowCyan)"/><text x="115" y="129" fill="#b7fbed" font-size="14">${safe(l[0])}</text><text x="624" y="130" fill="#ffc4c6" font-size="14">${safe(l[2])}</text><text x="616" y="348" fill="#ffc4c6" font-size="14">${safe(b[0])}</text><text x="60" y="350" fill="#b7fbed" font-size="14">${safe(b[2])}</text></svg><div class="diagram-legend"><div><b>Circulación pulmonar</b><p>Corazón → pulmones → corazón</p></div><div><b>Circulación general</b><p>Corazón → cuerpo → corazón</p></div></div></div><div class="note-mini">${doubleDone?'✓ Has demostrado que la sangre completa dos circuitos conectados y que circula por vasos.':'⌑ La explicación de por qué la circulación es doble y cerrada se desbloquea en la cuarta sala.'}</div><p class="diagram-hint">Esquema conceptual original, no a escala: las flechas muestran el recorrido, no sustituyen las cavidades anatómicas reales.</p>`;
 modal('MAPA DE LA DOBLE CIRCULACIÓN',html);
}
function showVictory(){if(!completed(6)||String(S.reflections?.[6]||'').trim().length<45){openMap();return}$('#winXP').textContent=S.xp;$('#winTries').textContent=S.tries;$('#winHints').textContent=S.hints;const report=$('#printReport');if(report){report.innerHTML='<h2>Cuaderno final de investigación</h2>'+ROOMS.map((r,i)=>'<h3>'+safe(r.name)+'</h3><p>'+safe(S.reflections?.[i]||'Sin reflexión escrita')+'</p>').join('')}setView('victory');}
function resetAll(){if(confirm('¿Borrar todo el progreso de este navegador? Esta acción no se puede deshacer.')){S=FIRST();save();$('#resumeBtn').hidden=true;setView('home')}}
function initial(){
 load();$('#playBtn').onclick=()=>{if(Object.keys(S.solved).length)openMap();else enterRoom(0)};
 if(Object.keys(S.solved).length)$('#resumeBtn').hidden=false;
 $('#resumeBtn').onclick=openMap;$('#resetBtn').onclick=resetAll;
 $('#journalBtn').onclick=notebook;$('#mapJournal').onclick=notebook;$('#openNotebook').onclick=notebook;$('#victoryJournal').onclick=notebook;
 $('#openMap').onclick=openMap;$('#openDiagram').onclick=diagram;$('#openDossier').onclick=dossier;
 $('#verifyBtn').onclick=verify;$('#continueBtn').onclick=nextStep;$('#hintBtn').onclick=showHint;
 $('#modalClose').onclick=closeModal;$('#closeOverlay').onclick=closeModal;
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#overlay').hidden)closeModal()});
 $('#fullBtn').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()};
 $('#replayBtn').onclick=openMap;$('#printBtn').onclick=()=>window.print();
 updateHUD();setView('home');
}
window.addEventListener('DOMContentLoaded',initial);
