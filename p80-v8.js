'use strict';
(()=>{
const P=window.P80,$=id=>document.getElementById(id);
let raw=null;
try{raw=JSON.parse(localStorage.getItem('p80v8')||localStorage.getItem('p80v2')||localStorage.getItem('p80v1')||'null')}catch{}
let state=P.migrate(raw),day=P.dayNumber(state.start),easy=false,session,screen='base',timer=null,toastTimer=null,ctx=null,activeNodes=new Set(),guideWasOpen=false,previewTimer=null;
const numberWords=['cero','uno','dos','tres','cuatro','cinco','seis','siete','ocho','nueve','diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve','veinte'];
function notify(t){const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.hidden=true,3200)}
function store(){try{localStorage.setItem('p80v8',JSON.stringify(state));return true}catch{notify('No se pudo guardar. Exporta una copia de tu partida.');return false}}
function mission(){return P.mission(state.start,day)}
function current(){return P.current(session)}
function time(s){return String(Math.floor(Math.max(0,s)/60)).padStart(2,'0')+':'+String(Math.max(0,s)%60).padStart(2,'0')}
function elem(tag,cls,text){let e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function setText(id,val){$(id).textContent=val}
function unlockAudio(){try{ctx ||= new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume().catch(()=>{});}catch{}}
function silence(){for(let item of activeNodes){try{item.stop()}catch{}}activeNodes.clear();if('speechSynthesis' in window)window.speechSynthesis.cancel()}
let wake=null, wakeGeneration=0;
async function keepAwake(){const generation=++wakeGeneration;try{if(wake||!navigator.wakeLock)return;const w=await navigator.wakeLock.request('screen');if(generation!==wakeGeneration||document.hidden){await w.release();return}wake=w;w.addEventListener('release',()=>{if(wake===w)wake=null})}catch{}}
function releaseAwake(){wakeGeneration++;if(wake){const w=wake;wake=null;w.release().catch(()=>{})}}
function stopTicker(){if(timer!==null){clearInterval(timer);timer=null}}
function stopAll(){stopTicker();releaseAwake();silence();if(previewTimer!==null){clearInterval(previewTimer);previewTimer=null}}
function speech(t,force=false){if(!(state.audio.voice||force)||!t)return;
 if(!('speechSynthesis' in window)){if(force)notify('La voz del sistema no está disponible en este navegador.');return}
 try{const synth=window.speechSynthesis;synth.cancel();const u=new SpeechSynthesisUtterance(t);const voices=synth.getVoices();const v=voices.find(x=>x.lang.toLowerCase()==='es-es'&&x.localService)||voices.find(x=>x.lang.toLowerCase().startsWith('es'));
 if(v)u.voice=v;u.lang='es-ES';u.rate=1.05;u.pitch=1;u.volume=1;u.onerror=ev=>{if(force&&ev.error!=='interrupted'&&ev.error!=='canceled')notify('No ha sido posible reproducir la voz. Puedes leer la explicación.');};synth.speak(u);}catch{if(force)notify('Voz no disponible.')}
}
// Original musical motifs. A beat every second; strong downbeat at each movement/repetition.
// Short notes are explicitly stopped on pause, rest or page exit.
function note(freq,volume,seconds,type='sine',offset=0){if(!ctx||ctx.state!=='running')return;
 try{const o=ctx.createOscillator(),g=ctx.createGain(),now=ctx.currentTime+offset;o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(.0001,now);g.gain.linearRampToValueAtTime(volume,now+.025);g.gain.exponentialRampToValueAtTime(.0001,now+seconds);o.connect(g);g.connect(ctx.destination);activeNodes.add(o);o.onended=()=>{activeNodes.delete(o);o.disconnect();g.disconnect()};o.start(now);o.stop(now+seconds+.01)}catch{}}
function musicBeat(elapsed,e,force=false){if(!state.audio.music&&!force)return;
 const chords=[[130.81,164.81,196,261.63],[110,130.81,164.81,220],[87.31,130.81,174.61,261.63],[98,146.83,196,293.66]];
 const c=chords[Math.floor(elapsed/4)%4],beat=elapsed%4,boundary=e?.reps&&elapsed%e.period===0,half=e?.reps&&elapsed%e.period===Math.floor(e.period/2);
 // Bass, arpeggio, soft chord pad and a subtle percussive accent.
 note(c[0]/2,(beat===0||boundary) ? .10 : .055,.65,'triangle');
 note(c[1+beat%3]*2,.042,.55,'sine');note(c[1+(beat+1)%3]*2,.022,.38,'sine',.48);
 if(beat===0)for(let f of c.slice(1))note(f,.018,1.8,'sine');
 if(boundary||half)note(boundary?523.25:392,.046,.16,'triangle');
}
function alertTone(freq=660){if(state.audio.sound)note(freq,.075,.22,'sine')}
function renderAudio(){for(let k of ['music','voice','sound']){$(k).setAttribute('aria-pressed',String(state.audio[k]));$(k).textContent=({music:'♫ Música',voice:'◉ Voz',sound:'♬ Avisos'}[k])+(state.audio[k]?' ✓':'')}}
function renderBase(){
 let m=mission(),x=P.xp(state),n=Object.values(state.days).filter(v=>v==='full'||v==='alt').length;
 setText('rank','Nivel '+(1+Math.floor(x/200))+' · '+state.role);setText('xp',x+' XP');setText('missions',n+'/28 misiones activas');$('xpbar').style.width=(x%200/2)+'%';
 $('heroImg').src='chapter'+m.zone+'.jpg';$('heroImg').alt='Escenario de '+P.regions[m.zone];
 setText('daytag','Día '+(day+1)+' / 28 · '+P.regions[m.zone]);setText('missionTitle',m.title);setText('missionMeta',m.label+' · '+(m.kind==='swim'?'45 min':Math.round(P.totalTime(P.phases(m))/60)+' min aprox.'));
 setText('story',m.description);$('guardian').classList.toggle('on',!state.route);$('scout').classList.toggle('on',!!state.route);
 setText('branchText',state.route?'La ruta del explorador revela señales ocultas entre los árboles.':'La ruta del guardián protege la energía del santuario.');
 setText('clueResult',state.codes[day]?'✦ Señal descifrada y añadida al inventario.':'');$('secret').disabled=!!state.codes[day];
 setText('missionStatus',state.days[day]?{full:'✓ Misión completada',alt:'✓ Alternativa registrada',rest:'Descanso registrado'}[state.days[day]]:'Misión disponible');
}
function initSession(){stopAll();session=P.startSession(P.phases(mission(),easy));renderTraining()}
function chooseDay(i){if(i>P.dayNumber(state.start)||i<0)return;if(session&&['running','paused','countdown'].includes(session.mode)&&!confirm('¿Cambiar de misión y abandonar el entrenamiento en curso?'))return;
 closeGuide(false);day=i;easy=false;initSession();renderAll();show('base')}
function show(next){
 if(screen==='train'&&next!=='train')pauseSession(false);
 if(screen==='profile'&&next!=='profile')stopAll();
 if(!$('guideModal').hidden)closeGuide(false);
 screen=next;document.querySelectorAll('.screen').forEach(e=>e.hidden=e.id!==next);document.querySelectorAll('[data-screen]').forEach(e=>{e.classList.toggle('active',e.dataset.screen===next);e.setAttribute('aria-current',e.dataset.screen===next?'page':'false')});$('main').scrollTop=0;
 if(next==='train'){renderTraining();if(session.mode==='rest'&&timer===null)startTicker()}
 if(next==='bag')renderBag();if(next==='map')renderMap();if(next==='profile')renderProfile();
}
function renderTraining(){
 const m=mission(),e=current(),isSwim=!easy&&m.kind==='swim',done=session.mode==='done';
 setText('trainDay','Día '+(day+1)+' · '+P.regions[m.zone]);$('workout').hidden=isSwim||done;$('finished').hidden=!done;$('swimPanel').hidden=!isSwim;
 $('normal').classList.toggle('on',!easy);$('easy').classList.toggle('on',easy);
 $('normal').setAttribute('aria-pressed',String(!easy));$('easy').setAttribute('aria-pressed',String(easy));
 if(isSwim){const d=state.swims[day];if(d){$('laps').value=d.laps;$('pool').value=d.pool;$('minutes').value=d.minutes;$('feeling').value=d.feeling}else{$('laps').value='';$('pool').value='25';$('minutes').value='';$('feeling').value='Muy bien'};distance()}
 if(e&&!isSwim&&!done){
  setText('phaseLabel','Ejercicio '+(session.index+1)+'/'+session.list.length);setText('seriesLabel','Serie '+session.set+'/'+(e.sets||1));$('phaseProgress').style.width=(session.index/session.list.length*100)+'%';
  setText('exerciseTitle',e.name);setText('location',e.place+(e.perSide?' · Alterna ambos lados':e.id==='ankle'?' · '+(session.set===1?'Pie derecho':'Pie izquierdo'):e.id==='shoulder'&&!easy?' · '+(session.set===1?'Hacia atrás':'Hacia delante'):''));
  $('exercisePhoto').src='photo-'+(e.img||e.id)+'.jpg';$('exercisePhoto').alt='Referencia visual de '+e.name;
  $('stepList').replaceChildren(...session.list.map((x,i)=>elem('li',null,(i+1)+'. '+x.name+' · '+(x.reps?(x.sets||1)+' × '+x.reps+(x.perSide?' alternas':''):' '+time(x.seconds)))));
  setText('duration','Duración aproximada '+Math.round(P.totalTime(session.list)/60)+' min, sin contar descansos adicionales ni preparación.');
 }
 updateCounter();
 const result=state.days[day];setText('report',result?'Resultado guardado: '+({full:'misión completa · +100 XP',alt:'alternativa · +25 XP',rest:'descanso'}[result]):'Todavía no has registrado el resultado.');
 $('complete').hidden=isSwim;$('alt').hidden=false;
 renderAudio();
}
function updateCounter(){
 const e=current();if(!e||(!easy&&mission().kind==='swim'))return;
 let mode=session.mode,t=P.duration(e),reps=e.reps||0,completed=reps?Math.min(reps,Math.floor(session.elapsed/e.period)):0;
 let remaining=t-session.elapsed;
 setText('status',{ready:'PREPARADO',rest:'DESCANSO · SIGUIENTE SERIE O EJERCICIO',restDone:'DESCANSO TERMINADO · TÚ DECIDES',countdown:'PREPÁRATE',running:'EN MARCHA',paused:'EN PAUSA',done:'FINALIZADO'}[mode]||mode);
 setText('count',mode==='countdown'?String(session.countdown):mode==='rest'?time(session.rest):mode==='restDone'?'✓':reps?(mode==='running'?Math.min(completed+1,reps):completed)+' / '+reps:time(remaining));
 setText('countSub',mode==='rest'||mode==='restDone'?'Descansa, lee la siguiente explicación y comienza cuando estés listo.':reps?(mode==='running'?'Repetición actual · '+completed+' completadas':'Repeticiones completadas')+(e.perSide?' · '+reps/2+' por lado':''):'Tiempo restante');
 let progress=mode==='rest'?0:session.elapsed/t*100;$('repProgress').style.width=Math.max(0,Math.min(100,progress))+'%';
 let phase=reps?Math.floor(session.elapsed%e.period/(e.period/2)):0;
 setText('movement',mode==='running'?(reps?(e.cue[phase]||'Respira con normalidad')+(e.perSide?' · '+(completed%2===0?'Derecha':'Izquierda'):''):e.cue[Math.min(e.cue.length-1,Math.floor(session.elapsed/Math.max(1,t/3)))]):mode==='rest'||mode==='restDone'?'Siguiente: '+e.name:mode==='paused'?'Reanuda a tu ritmo.':mode==='countdown'?'Colócate en posición inicial.':e.breath);
 setText('start',mode==='paused'?'Reanudar':mode==='restDone'?'Comenzar siguiente':mode==='rest'?'Descansando…':mode==='running'?'En marcha':mode==='countdown'?'Preparación…':'▶ Comenzar ejercicio');
 $('start').disabled=!['ready','paused','restDone'].includes(mode);
 $('pause').disabled=!['countdown','running'].includes(mode);
 $('next').disabled=!['running','paused','ready'].includes(mode);
 setText('next',reps?'Terminar serie':'Terminar fase');
}
function pauseSession(force=true){if(!session)return;stopTicker();releaseAwake();silence();if(['countdown','running'].includes(session.mode))P.pause(session);if(force)updateCounter()}
function countText(n){return numberWords[n]||String(n)}
function speakRep(e,n){let side=e.perSide?(n%2?' derecha':' izquierda'):'';let move=e.cue[0];let extra=n%4===0&&e.period>=6?' Muy bien.':n%3===0&&e.period>=6?' Respira.':'';speech(countText(n)+side+'. '+move+extra)}
function nextEvent(){
 if(!session)return;
 const ev=P.tick(session),e=current();
 if(ev.type==='countdown'){alertTone(440);speech(countText(ev.value));}
 if(ev.type==='begin'){alertTone(880);musicBeat(session.elapsed,e);if(e.reps){let n=Math.floor(session.elapsed/e.period)+1;if(session.elapsed%e.period>=e.period/2)speech(e.cue[1]);else speakRep(e,n)}else speech('Empezamos. '+e.cue[0]);}
 if(ev.type==='rep'){
  if(ev.finished){finishSeries();return}
  musicBeat(session.elapsed,e);speakRep(e,ev.count+1);
 }else if(ev.type==='phase'){
  musicBeat(session.elapsed,e);speech(e.cue[1]);
 }else if(ev.type==='time'){
  musicBeat(session.elapsed,e);
  if(!e.reps&&session.elapsed%15===0)speech(e.cue[Math.min(e.cue.length-1,Math.floor(session.elapsed/Math.max(1,P.duration(e)/3)))]);
 }
 if(ev.type==='finished'){finishSeries();return}
 if(ev.type==='ready'){stopTicker();releaseAwake();alertTone(540);speech('Descanso terminado. Comienza cuando estés listo.');}
 updateCounter();
}
function startTicker(){stopTicker();timer=setInterval(nextEvent,1000)}
function startExercise(){
 if(!$('guideModal').hidden)return;
 if(P.start(session)){stopAll();keepAwake();unlockAudio();speech('Tres');alertTone(440);updateCounter();startTicker()}
}
function finishSeries(manual=false){
 if(!current())return;const was=current();stopAll();
 if(manual)P.advance(session);else P.endSeries(session);
 renderTraining();if(session.mode==='rest'){keepAwake();alertTone(700);speech('Muy bien. Descansa. '+(current().id===was.id?'Siguiente serie.':'Siguiente ejercicio: '+current().name+'.'));startTicker()}
 else if(session.mode==='done'){alertTone(990);speech('Misión terminada. Excelente trabajo. Confirma tu resultado.');$('main').scrollTop=0}
}
function toggleMode(v){if(easy===v)return;if(session.completed||session.elapsed||session.mode==='countdown'){if(!confirm('¿Cambiar el modo? Se reiniciará este entrenamiento.'))return}easy=v;initSession()}
function openGuide(){
 const e=current();if(!e||e.id==='swim')return;
 pauseSession();guideWasOpen=true;$('guideModal').hidden=false;setText('guideTitle',e.name);
 $('guidePhoto').src='photo-'+(e.img||e.id)+'.jpg';$('guidePhoto').alt='Posición inicial y movimiento de '+e.name;
 $('guideSteps').replaceChildren(...e.guide.map(x=>elem('li',null,x)));setText('breath',e.breath);
 $('videoArea').hidden=!e.vid;$('videoFrame').replaceChildren();$('playVideo').hidden=false;
 if(e.vid){$('videoLink').href='https://www.youtube.com/watch?v='+e.vid+(e.start?'&t='+e.start+'s':'');setText('videoSource',e.source+' · demostración de referencia (puede estar en inglés)');}
 $('additional').hidden=!e.additional;if(e.additional){$('additional').href=e.additional;setText('additional','Ver guía adicional de recuperación');}
 $('closeGuide').focus();document.querySelector('.modal-inner').scrollTop=0;
}
function closeGuide(focus=true){if($('guideModal').hidden)return;silence();$('videoFrame').replaceChildren();$('guideModal').hidden=true;if(focus){$('visual').focus();updateCounter();if(session.mode==='rest'&&timer===null)startTicker()}guideWasOpen=false}
function playVideo(){silence();const e=current();if(!e?.vid)return;const iframe=elem('iframe');iframe.title='Demostración: '+e.name;iframe.src='https://www.youtube-nocookie.com/embed/'+e.vid+'?playsinline=1&rel=0'+(e.start?'&start='+e.start:'');iframe.allow='accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen';iframe.allowFullscreen=true;iframe.referrerPolicy='strict-origin-when-cross-origin';$('videoFrame').replaceChildren(iframe);$('playVideo').hidden=true}
function distance(){let l=Number($('laps').value),len=Number($('pool').value);setText('distance',$('laps').value!==''&&Number.isFinite(l)&&l>=0?l*len+' metros':'Introduce los largos para calcular la distancia.')}
function logSwim(){
 let laps=Number($('laps').value),pool=Number($('pool').value),minutes=Number($('minutes').value),feeling=$('feeling').value;
 if($('laps').value===''||$('minutes').value===''||!Number.isInteger(laps)||laps<0||laps>500||!Number.isInteger(minutes)||minutes<1||minutes>180){notify('Introduce los largos y minutos reales.');return}
 if(!confirm('¿Confirmas la clase de natación realizada?'))return;
 P.record(state,day,'full');state.swims[day]={laps,pool,minutes,feeling};store();stopAll();renderAll();show('bag');
}
function result(v){
 if(v==='full'&&easy){notify('Estás en modo alternativo. Registra +25 XP o cambia al principal.');return}
 if(!confirm('¿Confirmas el resultado real de esta misión?'))return;
 P.record(state,day,v);store();stopAll();pauseSession(false);renderAll();if(v!=='rest')show('bag');else show('base');
}
function renderMap(){
 let now=P.dayNumber(state.start),container=$('mapList');container.replaceChildren();
 P.regions.forEach((zone,j)=>{let c=elem('article','card zone'),img=elem('img');img.src='chapter'+j+'.jpg';img.alt=zone;let inr=elem('div','zoneInner'),h=elem('h2',null,zone),p=elem('p','muted','Capítulo '+(j+1)+' · '+(now>=j*7?'Disponible':'Se desbloquea con el calendario')),grid=elem('div','days');
 for(let i=j*7;i<j*7+7;i++){let b=elem('button',i===day?'chosen':'',String(i+1)+(state.days[i]==='full'||state.days[i]==='alt'?' ✓':state.days[i]==='rest'?' ·':''));b.disabled=i>now;if(['full','alt'].includes(state.days[i]))b.classList.add('done');if(state.days[i]==='rest')b.classList.add('rested');b.setAttribute('aria-label','Día '+(i+1)+' — '+P.mission(state.start,i).title);b.onclick=()=>chooseDay(i);grid.append(b)}inr.append(h,p,grid);c.append(img,inr);container.append(c)})
}
function renderBag(){
 let eligible=['full','alt'].includes(state.days[day]),opened=!!state.opened[day];
 setText('chestTitle',opened?'Fragmento recuperado':eligible?'Cofre desbloqueado':'Cofre de misión '+(day+1));
 setText('chestInfo',opened?'Tu botín permanece en el inventario.':eligible?'Abre el cofre para obtener una pieza del mapa.':'Completa una misión o su alternativa para descubrir el botín.');
 setText('chestIcon',opened?'💎':eligible?'✦':'⬡');$('openChest').disabled=!eligible||opened;$('reward').textContent='';
 let inv=$('inventory');inv.replaceChildren(elem('h2',null,'Colección · '+Object.keys(state.opened).length+' fragmentos'),elem('p','muted',Object.keys(state.codes).length+' señales descifradas'));
 P.relics.forEach((r,j)=>{let n=Object.keys(state.opened).filter(k=>Math.floor(+k/7)===j).length,unlocked=n>=4;let c=elem('div','card relic'+(unlocked?'':' locked')),im=elem('img');im.src='chapter'+j+'.jpg';im.alt='';let t=elem('div');t.append(elem('strong',null,unlocked?r:'Reliquia misteriosa'),elem('p','muted',P.regions[j]+' · '+Math.min(n,4)+'/4 fragmentos'));c.append(im,t);inv.append(c)})
}
function openChest(){if(!['full','alt'].includes(state.days[day])||state.opened[day])return;state.opened[day]=true;store();unlockAudio();alertTone(900);note(392,.06,.6,'sine',.13);renderBag();$('chestIcon').classList.remove('reveal');requestAnimationFrame(()=>$('chestIcon').classList.add('reveal'));setText('reward','✦ ¡Fragmento recuperado!')}
function renderProfile(){$('role').value=state.role;$('date').value=state.start;$('date').max=P.dateStr();$('date').disabled=Object.keys(state.days).length>0;$('dateSave').disabled=$('date').disabled;setText('weights',state.weights.length?state.weights.map(x=>x.date+': '+x.kg.toLocaleString('es-ES')+' kg').join(' · '):'Sin registros todavía.');}
function renderAll(){renderBase();renderTraining();renderMap();renderBag();renderProfile()}
$('today').onclick=()=>chooseDay(P.dayNumber(state.start));$('launch').onclick=()=>show('train');$('back').onclick=()=>show('base');document.querySelectorAll('[data-screen]').forEach(b=>b.onclick=()=>show(b.dataset.screen));
$('guardian').onclick=()=>{state.route=0;store();renderBase()};$('scout').onclick=()=>{state.route=1;store();renderBase()};
const clues=[
['En Atlantis, cubro los templos sin ser piedra. ¿Agua o fuego?','agua'],
['Tengo agujas y no sé coser. ¿Reloj o mapa?','reloj'],
['Guío a los barcos desde la costa. ¿Faro o ancla?','faro'],
['No tengo boca pero devuelvo tu voz. ¿Eco o arena?','eco'],
['Viajo sin pies y lleno las velas. ¿Viento o coral?','viento'],
['Soy dura como piedra y crezco bajo el mar. ¿Coral o nube?','coral'],
['Brillo bajo el agua y nazco en una ostra. ¿Perla o madera?','perla'],
['Soy la piedra verde del santuario. ¿Jade o hierro?','jade'],
['Bebo del suelo y busco la luz. ¿Árbol o puente?','árbol'],
['Caigo del cielo y alimento la selva. ¿Lluvia o arena?','lluvia'],
['Cruzo dos orillas sin ser un barco. ¿Puente o remo?','puente'],
['Soy fina y verde, una parte del árbol. ¿Hoja o roca?','hoja'],
['Me deslizo sin patas. ¿Serpiente o mono?','serpiente'],
['Protejo la entrada al templo. ¿Guardián o semilla?','guardián'],
['Cubro las montañas y oculto senderos. ¿Niebla o lava?','niebla'],
['Soy agua que duerme en el frío. ¿Hielo o arcilla?','hielo'],
['Me buscas arriba después de subir. ¿Cima o valle?','cima'],
['Con mi aguja encuentras el norte. ¿Brújula o linterna?','brújula'],
['Caigo en copos y cubro la montaña. ¿Nieve o polvo?','nieve'],
['Soy una gran abertura en la roca. ¿Cueva o rama?','cueva'],
['Me colocas a la espalda para viajar. ¿Mochila o anillo?','mochila'],
['Doy luz a la fortaleza de día. ¿Sol o luna?','sol'],
['Soy agua y sombra en el desierto. ¿Oasis o glaciar?','oasis'],
['El viento me amontona en el desierto. ¿Duna o escalera?','duna'],
['Me giras y se abre una cerradura. ¿Llave o pluma?','llave'],
['Brillo de noche en el cielo. ¿Estrella o ladrillo?','estrella'],
['Tengo puertas y murallas, no soy un barco. ¿Fortaleza o canoa?','fortaleza'],
['No soy un objeto: me consigues avanzando día a día. ¿Constancia o prisa?','constancia']
];
function simplify(s){return s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')}
$('secret').onclick=()=>{let [question,answer]=clues[day],a=prompt(question);if(a===null)return;if(simplify(a)===simplify(answer)){state.codes[day]=true;store();renderBase();unlockAudio();alertTone(880);notify('Señal descifrada.')}else notify('Prueba otra vez.');};
$('normal').onclick=()=>toggleMode(false);$('easy').onclick=()=>toggleMode(true);
$('start').onclick=startExercise;$('pause').onclick=()=>pauseSession();$('next').onclick=()=>{if(confirm('¿Has terminado esta serie o fase?'))finishSeries(true)};
$('reset').onclick=()=>{if(confirm('¿Reiniciar el entrenamiento? No se borrarán las misiones guardadas.'))initSession()};
$('visual').onclick=openGuide;$('closeGuide').onclick=()=>closeGuide();$('closeGuideBottom').onclick=()=>closeGuide();$('playVideo').onclick=playVideo;$('explain').onclick=()=>{let e=current();if(e){silence();$('videoFrame').replaceChildren();$('playVideo').hidden=false;speech(e.guide.join(' ')+'. '+e.breath,true)}};
for(let k of ['music','voice','sound'])$(k).onclick=()=>{state.audio[k]=!state.audio[k];store();unlockAudio();if(!state.audio[k]&&k==='voice'&&'speechSynthesis'in window)speechSynthesis.cancel();if(!state.audio[k]&&k==='music'){for(let n of activeNodes){try{n.stop()}catch{}}activeNodes.clear()}if(state.audio[k]&&k==='voice')speech('Voz activada. A tu ritmo.');if(state.audio[k]&&k==='music')musicBeat(0,current());renderAudio()};
$('laps').oninput=distance;$('pool').onchange=distance;$('logSwim').onclick=logSwim;
$('complete').onclick=()=>result('full');$('alt').onclick=()=>result('alt');$('rest').onclick=()=>result('rest');$('openChest').onclick=openChest;
$('role').onchange=()=>{state.role=$('role').value;store();renderBase()};
$('dateSave').onclick=()=>{if(Object.keys(state.days).length||!P.validDate($('date').value)||$('date').value>P.dateStr()){notify('No se puede cambiar esa fecha.');return}state.start=$('date').value;store();day=P.dayNumber(state.start);easy=false;initSession();renderAll()};
$('saveWeight').onclick=()=>{let kg=Number($('weight').value);if(!Number.isFinite(kg)||kg<30||kg>250){notify('Introduce un peso válido.');return}const date=P.dateStr();state.weights=state.weights.filter(w=>w.date!==date);state.weights.push({date,kg});store();$('weight').value='';renderProfile();notify('Registro guardado.')};
$('export').onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));const a=elem('a');a.href=url;a.download='project80-partida.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)};
$('import').onchange=async e=>{try{let file=e.target.files[0];if(!file)return;const data=JSON.parse(await file.text());if(!data||typeof data.days!=='object'||!Array.isArray(data.weights))throw Error();if(!confirm('¿Importar esta copia y reemplazar tu partida local?'))return;state=P.normalize(data);store();day=P.dayNumber(state.start);easy=false;initSession();renderAll();show('base');notify('Partida importada.')}catch{notify('Copia de partida no válida.')}finally{e.target.value=''}};
$('testVoice').onclick=()=>speech('Preparado. Uno, dos, tres. Respira con calma. ¡Buen trabajo!',true);
$('testMusic').onclick=()=>{stopAll();unlockAudio();let i=0;musicBeat(i++,{reps:8,period:6},true);previewTimer=setInterval(()=>{if(i>=8){clearInterval(previewTimer);previewTimer=null;return}musicBeat(i++,{reps:8,period:6},true)},1000);setText('audioStatus','Prueba de ocho segundos. Ajusta el volumen del iPhone.')};
window.addEventListener('pagehide',()=>{pauseSession(false);stopAll()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){pauseSession(false);silence();if(previewTimer!==null){clearInterval(previewTimer);previewTimer=null}}else{if(screen==='train'&&session.mode==='rest'&&$('guideModal').hidden)startTicker();updateCounter()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('guideModal').hidden)closeGuide()});
renderAudio();initSession();renderAll();show('base');store();
if('serviceWorker'in navigator){navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>r.update()).catch(()=>{});}
})();
