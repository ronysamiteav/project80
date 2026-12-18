/* PROJECT 80 – original campaign and exercise definitions. */
(function(root){
const E={
 march:{name:'Marcha suave',place:'De pie',seconds:120,guide:['Ponte de pie con los pies a la anchura de las caderas, cerca de una pared si necesitas apoyo.','Eleva un pie unos centímetros, apóyalo suavemente y cambia de lado. Alterna los brazos sin tensión.','Mantén un ritmo que te permita hablar; no saltes ni levantes las rodillas más de lo cómodo.'],breath:'Respira con naturalidad, sin sincronizar a la fuerza.',cue:['Cambia de pie','Hombros relajados','Muy bien, pasos tranquilos'],vid:'_Ox0N-Ab3Sc',source:"Doctor O’Donovan · fisioterapeuta Ella Boys",start:3},
 shoulder:{name:'Círculos de hombros',place:'De pie o sentado',sets:2,reps:10,period:4,rest:30,guide:['Deja los brazos colgando y mantén la cabeza alineada.','Eleva suavemente los hombros, llévalos hacia atrás y bájalos formando un círculo. Haz diez.','En la segunda serie, cambia de sentido. Los círculos son pequeños y sin dolor.'],breath:'Respira de forma continua; no eleves los hombros con fuerza.',cue:['Círculo suave','Baja y relaja','Buen trabajo, cuello relajado'],vid:'X7NtqY9kCCM',source:'Leicestershire Partnership NHS Trust · vídeo recomendado'},
 chair:{name:'Sentarse y levantarse',place:'Silla estable',sets:2,reps:8,period:6,rest:40,guide:['Coloca una silla firme, sin ruedas, contra una pared. Siéntate cerca del borde, pies completamente apoyados.','Inclina un poco el tronco hacia delante, empuja el suelo con los pies y ponte de pie. Usa las manos si lo necesitas.','Desplaza la cadera hacia atrás y siéntate con control. Evita dejarte caer.'],breath:'Exhala al levantarte; inspira al sentarte.',cue:['Sube, suelta el aire','Siéntate despacio','Excelente, controla la bajada'],vid:'Dg20pIkkzh8',source:'University Hospitals Plymouth NHS'},
 bridge:{name:'Puente de glúteos',place:'Suelo',sets:2,reps:8,period:6,rest:40,guide:['Túmbate boca arriba sobre una superficie cómoda. Rodillas flexionadas, pies planos y brazos a los lados.','Presiona suavemente con los pies y eleva la pelvis hasta alinear muslos y tronco, sin arquear la espalda.','Baja lentamente la pelvis hasta el suelo. No mantengas la postura ni contengas el aire.'],breath:'Exhala al elevar la pelvis; inspira al bajar.',cue:['Eleva, suelta el aire','Baja con control','Bien, espalda sin arquear'],vid:'R1OXPHRqehw',source:'Cleveland Clinic'},
 heel:{name:'Elevación de talones',place:'Silla o pared',sets:2,reps:10,period:4,rest:35,guide:['Ponte junto a una pared o al respaldo de una silla firme. Apoya las manos para equilibrarte.','Elévate sobre las puntas de ambos pies, manteniendo las rodillas relajadas.','Baja ambos talones de forma lenta y controlada.'],breath:'Exhala al subir; inspira al bajar.',cue:['Sube','Baja','Buen ritmo, sin rebotes'],vid:'A_npfqG65vs',source:'NHS Ayrshire & Arran'},
 knee:{name:'Rodillas alternas sentado',place:'Silla estable',sets:2,reps:16,perSide:true,period:4,rest:35,guide:['Siéntate erguido, pies planos y manos apoyadas en los muslos o en la silla.','Separa un pie del suelo levantando un poco la rodilla. Evita inclinarte hacia atrás.','Vuelve a apoyar el pie y repite con la otra pierna. Cada elevación cuenta como una repetición.'],breath:'Exhala al elevar; inspira al bajar.',cue:['Eleva rodilla','Baja y cambia','Bien, mantén el tronco estable'],vid:'m1dU70p2fVQ',source:'Patient Exercises'},
 wall:{name:'Flexiones contra la pared',place:'Pared',sets:2,reps:8,period:6,rest:40,guide:['De pie frente a una pared estable, coloca las manos a la altura del pecho y los pies algo separados de ella.','Inspira y dobla los codos, acercando el pecho a la pared. Mantén el cuerpo alineado.','Empuja la pared mientras sueltas el aire y regresa a la posición inicial. Acerca los pies si cuesta demasiado.'],breath:'Inspira al acercarte y exhala al empujar.',cue:['Acércate despacio','Empuja y exhala','Muy bien, cuerpo alineado'],vid:'wIPJvBQs7RA',source:'Hinge Health · fisioterapeutas'},
 back:{name:'Retracción escapular',place:'Silla o de pie',sets:2,reps:10,period:4,rest:35,guide:['Siéntate o ponte de pie erguido, con los codos doblados a los lados.','Mueve suavemente los omóplatos hacia atrás y ligeramente hacia dentro, sin levantar los hombros.','Relaja y vuelve al inicio. No aprietes con fuerza ni mantengas la contracción.'],breath:'Suelta el aire al llevar los hombros atrás; inspira al relajar.',cue:['Hombros atrás','Relaja','Perfecto, sin tensión en el cuello'],vid:'u_7VgcoVbpQ',source:'Arthritis Foundation'},
 curl:{name:'Flexión de brazos sin peso',place:'De pie o sentado',sets:2,reps:10,period:4,rest:35,guide:['Coloca los brazos a los lados con las palmas mirando hacia delante; codos relajados.','Dobla ambos codos llevando las manos hacia los hombros sin mover los brazos superiores.','Baja despacio hasta casi estirarlos. No aprietes los puños ni balancees el tronco.'],breath:'Exhala al flexionar; inspira al bajar.',cue:['Flexiona','Baja','Buen control, codos quietos'],vid:'Qv0Iw6pgf_w',source:'Physio REHAB'},
 bird:{name:'Extensión de pierna a cuatro apoyos',place:'Suelo',sets:2,reps:12,perSide:true,period:6,rest:40,guide:['Apoya ambas manos bajo los hombros y ambas rodillas bajo las caderas. Mira al suelo para alinear el cuello.','Desliza y extiende una sola pierna hacia atrás hasta una altura cómoda, manteniendo ambas manos apoyadas.','Recoge la pierna, vuelve a cuatro apoyos y cambia. No eleves el brazo ni gires la pelvis. Si molesta, hazlo de pie con apoyo.'],breath:'Exhala al extender la pierna; inspira al recogerla.',cue:['Extiende la pierna','Recoge y cambia','Bien, pelvis estable'],vid:'rbZZQ3SZDo4',source:'TrackActive'},
 balance:{name:'Equilibrio con apoyo',place:'Silla estable',sets:1,reps:6,perSide:true,period:10,rest:30,guide:['Coloca una silla firme contra la pared y sujeta el respaldo con ambas manos.','Eleva ligeramente un pie 5 segundos; si lo necesitas, deja los dedos del pie en contacto con el suelo.','Apoya de nuevo, relaja 5 segundos y cambia de pierna. No cierres los ojos ni sueltes el apoyo.'],breath:'Respira normalmente todo el tiempo.',cue:['Eleva un pie','Apoya y cambia','Muy bien, sin prisas'],vid:'7SF7AYh2_Yw',source:'Coury & Buehler Physical Therapy'},
 ankle:{name:'Movilidad de tobillos sentado',place:'Silla estable',sets:2,reps:12,period:4,rest:30,guide:['Siéntate con espalda erguida y pies cerca del suelo.','Eleva ligeramente un pie, apunta los dedos hacia arriba y luego hacia abajo sin forzar.','En la primera serie mueve el pie derecho; en la segunda, el izquierdo.'],breath:'Respira normalmente.',cue:['Punta arriba','Punta abajo','Suave, sin dolor'],vid:'KxfFzSOAT7g',source:'Michigan Medicine'},
 cool:{name:'Vuelta a la calma',place:'De pie',seconds:180,guide:['Durante el primer minuto, camina poco a poco más despacio.','Durante el segundo, baja el ritmo y mueve los hombros suavemente hacia atrás.','Durante el último minuto, sigue dando pasos lentos o siéntate si estás cómodo, relaja los brazos y respira con naturalidad.'],breath:'No fuerces la respiración ni los estiramientos.',cue:['Reduce el ritmo','Relaja hombros y brazos','Has hecho un buen trabajo'],vid:'_Ox0N-Ab3Sc',source:"Doctor O’Donovan · marcha a ritmo suave",start:3,img:'march',additional:'https://www.asthmaandlung.org.uk/living-with/keeping-active/keep-active-programme/cool-down-stretching'},
 swim:{name:'Clase de natación dirigida',place:'Piscina',seconds:2700,guide:['Clase de 14:15 a 15:00. Sigue las instrucciones del monitor.','No necesitas un cronómetro ni llevar el móvil al agua.','Registra los largos, los minutos y cómo te has sentido al terminar.'],breath:'Sigue tu ritmo habitual y las indicaciones del monitor.',cue:[]}
};
const weekdays=[
 {kind:'swim',name:'Operación Atlantis',label:'Clase de natación · 14:15–15:00',ids:['swim']},
 {kind:'legs',name:'El templo del dragón',label:'Piernas, glúteos y abdomen',ids:['march','shoulder','chair','bridge','heel','knee','cool']},
 {kind:'swim',name:'La corriente perdida',label:'Clase de natación · 14:15–15:00',ids:['swim']},
 {kind:'upper',name:'Los brazos del guerrero',label:'Pecho, brazos y espalda',ids:['march','shoulder','wall','back','curl','bird','cool']},
 {kind:'balance',name:'El puente de niebla',label:'Abdomen, equilibrio y movilidad',ids:['march','shoulder','knee','balance','ankle','bird','cool']},
 {kind:'whole',name:'La fortaleza',label:'Circuito de cuerpo completo',ids:['march','shoulder','chair','wall','bridge','back','cool']},
 {kind:'rest',name:'La cámara secreta',label:'Recuperación suave',ids:['march','shoulder','ankle','cool']}
];
const regions=['Atlantis','Santuario de jade','Montañas de niebla','Fortaleza solar'];
const relics=['Cristal de Atlantis','Sello de jade','Brújula de la niebla','Llave del sol'];
const story=[
 ['Descenso a Atlantis','El templo del dragón','El eco de la corriente','Los brazos del guerrero','El puente de niebla','La puerta sumergida','La cámara del cristal'],
 ['El río de jade','Guardianes del santuario','El cauce secreto','La forja del guardián','El jardín suspendido','La puerta de jade','Juramento del bosque'],
 ['Aguas del glaciar','Sendero del ascenso','La laguna helada','El refugio de piedra','El paso de niebla','La cima perdida','La brújula antigua'],
 ['La fuente solar','Camino de las dunas','El oasis escondido','El núcleo de energía','El arco del sol','La fortaleza solar','La última puerta']
];
const narr=[
 'Una señal se filtra desde las ruinas. Recupera energía para revelar la entrada.',
 'El camino se abre ante ti. Con práctica y paciencia, recuperarás una pieza del mapa.',
 'Una segunda señal aparece. Tu misión es volver a la superficie con energía.',
 'La puerta requiere control y equilibrio, no fuerza bruta.',
 'El camino es estrecho. Avanza con precisión y sin prisa.',
 'El desafío protege un fragmento antiguo. Cada movimiento seguro cuenta.',
 'Descansa y recupera energía. El próximo capítulo guarda nuevos secretos.'
];
const DAY=864e5, REST=30;
function dateStr(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function validDate(s){return typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(Date.parse(s)).toISOString().slice(0,10)===s}
function addDays(start,i){return new Date(Date.parse(start)+i*DAY).toISOString().slice(0,10)}
function dayNumber(start,today=dateStr()){return Math.max(0,Math.min(27,Math.floor((Date.parse(today)-Date.parse(start))/DAY)||0))}
function mission(start,i){let d=(new Date(Date.parse(addDays(start,i))).getUTCDay()+6)%7;return {...weekdays[d],title:story[Math.floor(i/7)][d],description:narr[d],date:addDays(start,i),zone:Math.floor(i/7)}}
function phases(m,easy=false){
 if(easy)return [{...E.march,id:'march',seconds:90},{...E.shoulder,id:'shoulder',sets:1,reps:10,period:6,guide:['Relaja brazos y cuello.','Haz cinco círculos pequeños hacia atrás y cinco hacia delante.','Respira con calma y no fuerces.']},{...E.cool,id:'cool',seconds:90,guide:['Camina cada vez más despacio durante 45 segundos.','Relaja los hombros y sigue con pasos lentos durante 45 segundos.','Respira con naturalidad; no fuerces.']}];
 return m.ids.map(id=>({...E[id],id}));
}
function duration(e){return e.reps?e.reps*e.period:e.seconds}
function totalTime(list){return list.reduce((t,e,i)=>t+duration(e)*(e.sets||1)+(e.rest||REST)*((e.sets||1)-1)+(i<list.length-1?REST:0),0)}
const defaultState=()=>({version:8,start:'2026-12-14',days:{},opened:{},codes:{},weights:[],role:'Explorador',route:0,swims:{},audio:{music:false,voice:true,sound:true},confirmedDec14:false});
function normalize(raw, today=dateStr()){
 let s=defaultState();if(!raw||typeof raw!=='object')return s;
 if(validDate(raw.start)&&raw.start<=today)s.start=raw.start;
 for(let [k,v] of Object.entries(raw.days||{}))if(/^\d+$/.test(k)&&+k>=0&&+k<28&&String(+k)===k&&['full','alt','rest'].includes(v))s.days[k]=v;
 for(let [k,v] of Object.entries(raw.opened||{}))if(v&&['full','alt'].includes(s.days[k]))s.opened[k]=true;
 for(let [k,v] of Object.entries(raw.codes||{}))if(v&&/^\d+$/.test(k)&&+k<28)s.codes[k]=true;
 s.weights=Array.isArray(raw.weights)?raw.weights.filter(w=>w&&typeof w.date==='string'&&Number.isFinite(w.kg)&&w.kg>=30&&w.kg<=250).map(w=>({date:w.date,kg:w.kg})):[];
 s.role=['Explorador','Guardián','Samurái'].includes(raw.role)?raw.role:s.role;s.route=raw.route?1:0;
 if(raw.swims&&typeof raw.swims==='object')for(let [k,v] of Object.entries(raw.swims))if(/^\d+$/.test(k)&&+k<28&&v&&Number.isFinite(v.laps)&&Number.isFinite(v.minutes)&&v.laps>=0&&v.laps<=500&&v.minutes>=1&&v.minutes<=180&&[25,50].includes(v.pool))s.swims[k]={laps:v.laps,pool:v.pool,minutes:v.minutes,feeling:['Muy bien','Bien','Cansado','Con molestias'].includes(v.feeling)?v.feeling:'Bien'};
 for(let k of ['voice','music','sound'])if(typeof raw.audio?.[k]==='boolean')s.audio[k]=raw.audio[k];
 s.confirmedDec14=!!raw.confirmedDec14;
 return s;
}
function migrate(raw,today=dateStr()){return normalize(raw,today)}
function xp(s){return Object.values(s.days).reduce((a,v)=>a+(v==='full'?100:v==='alt'?25:0),0)}
function record(s,i,v){if(!Number.isInteger(i)||i<0||i>27||!['full','alt','rest'].includes(v))throw Error('Resultado inválido');s.days[i]=v;if(v!=='full')delete s.swims[i];if(v==='rest')delete s.opened[i];return s}
function startSession(list){return {list,index:0,set:1,mode:'ready',elapsed:0,countdown:3,rest:0,completed:0}}
function current(s){return s.list[s.index]}
function start(s){if(['ready','rest','paused','restDone'].includes(s.mode)&&current(s)&&current(s).id!=='swim'){s.countdown=3;s.mode='countdown';return true}return false}
function pause(s){if(s.mode==='running'||s.mode==='countdown'){s.mode='paused';return true}if(s.mode==='rest'){s.mode='restDone';s.rest=0;return true}return false}
function advance(s){if(!current(s)||current(s).id==='swim')return;
 const prev=current(s),same=s.set<(prev.sets||1);s.completed++;
 if(same)s.set++;else {s.index++;s.set=1}
 s.elapsed=0;s.countdown=3;
 if(!current(s)){s.mode='done';s.rest=0;return}
 s.mode='rest';s.rest=same?(prev.rest||REST):REST;
}
function tick(s){
 if(s.mode==='countdown'){s.countdown--;if(!s.countdown){s.mode='running';return {type:'begin'}}return {type:'countdown',value:s.countdown}}
 if(s.mode==='rest'){s.rest=Math.max(0,s.rest-1);if(s.rest===0){s.mode='restDone';return {type:'ready'}}return {type:'rest'}}
 if(s.mode!=='running')return {type:'idle'};
 const e=current(s),t=duration(e);s.elapsed=Math.min(t,s.elapsed+1);
 if(e.reps&&s.elapsed%e.period===0){let count=s.elapsed/e.period;return {type:'rep',count,finished:s.elapsed===t}}
 if(s.elapsed===t)return {type:'finished'};
 if(e.reps&&s.elapsed%e.period===Math.floor(e.period/2))return {type:'phase',phase:1};
 return {type:'time',elapsed:s.elapsed};
}
function endSeries(s){if(s.mode==='running'&&s.elapsed===duration(current(s))){advance(s);return true}return false}
const api={E,weekdays,regions,relics,dateStr,validDate,addDays,dayNumber,mission,phases,duration,totalTime,defaultState,normalize,migrate,xp,record,startSession,current,start,pause,advance,tick,endSeries};
if(typeof module!=='undefined')module.exports=api;else root.P80=api;
})(typeof globalThis!=='undefined'?globalThis:this);
