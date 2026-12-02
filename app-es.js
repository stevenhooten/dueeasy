var REASONS = {
  mednec: {
    para: "La negación indica que el servicio no era médicamente necesario. Solicito una revisión completa y justa. He pedido al proveedor tratante que entregue los registros clínicos que respaldan este servicio, incluidas las notas de consulta, el historial de tratamientos previos y las razones por las que las alternativas no fueron suficientes. Por favor, identifiquen los criterios clínicos específicos que aplicaron, las credenciales de la persona que tomó esta decisión y cada registro en el que se basaron.",
    list: ["Una carta de su médico tratante que explique por qué esta atención es necesaria, con fechas y los tratamientos previos que se probaron", "Notas de las consultas y resultados de exámenes que respaldan la solicitud", "Una copia de la carta de negación", "La página de su plan o la sección de su póliza que cubre este tipo de atención, si la tiene"]
  },
  noauth: {
    para: "La negación indica que no se obtuvo autorización previa. Solicito una revisión completa y justa, que incluya si el proveedor pidió la autorización, si el servicio fue urgente y si mi plan permite una autorización retroactiva. Por favor, entreguen los registros de autorización que tengan para esta fecha de servicio, incluida cualquier solicitud enviada por el proveedor y su respuesta a ella.",
    list: ["Cualquier solicitud o confirmación de autorización de la oficina del proveedor, con fechas", "Notas de sus llamadas con la aseguradora: fecha, hora y el nombre de cada persona con la que habló", "Prueba de que la atención fue urgente, si lo fue, como los registros de la sala de emergencias", "Una copia de la carta de negación"]
  },
  coding: {
    para: "La negación parece basarse en un error de codificación o facturación. Solicito una revisión completa y justa, y una revisión de la reclamación corregida cuando el proveedor la vuelva a enviar con los códigos y registros correctos. Por favor, indiquen el código, modificador o problema de documentación exacto que encontraron, para que el proveedor pueda corregir el problema específico en lugar de reenviarla sin saber qué falló.",
    list: ["La factura detallada con códigos, de la oficina de facturación del proveedor", "Una reclamación corregida o una nota de la oficina de facturación del proveedor que describa la corrección", "Su EOB para este reclamo", "Una copia de la carta de negación"]
  },
  notcovered: {
    para: "La denegación indica que el servicio no está cubierto. Solicito una revisión completa y justa. Favor de citar la disposición exacta del plan en la que se basó y proporcionar una copia de esa disposición. Si el plan trata este servicio de forma distinta según el diagnóstico o el lugar, favor de explicar qué datos de mi reclamo causaron la exclusión y qué documentos cambiarían el resultado.",
    list: ["El apartado del folleto de beneficios del plan que citó la aseguradora, cuando lo envíe", "Una carta de su médico que describa el diagnóstico y por qué se ordenó este servicio", "Cualquier servicio parecido que su plan le haya cubierto antes, con las fechas", "Una copia de la carta de negación"]
  },
  oon: {
    para: "La denegación o el pago reducido se basa en estar fuera de la red. Solicito una revisión completa y justa, que incluya si aplica la Ley Sin Sorpresas (No Surprises Act). Esa ley por lo general limita el costo del paciente a los montos dentro de la red para atención de emergencia y para proveedores que el paciente no eligió en un centro dentro de la red. Favor de indicar si aplicaron esas protecciones y, si no, la razón específica por la que no aplican a este reclamo.",
    list: ["Su EOB y la factura del proveedor, con los montos uno al lado del otro", "Prueba de que el centro estaba dentro de la red, como una captura de pantalla o una página del directorio del plan", "Cualquier formulario de aviso y consentimiento que la aseguradora diga que usted firmó, o una nota de que nunca firmó uno", "Una copia de la carta de negación"]
  },
  other: {
    para: "Solicito una revisión completa y justa de esta denegación. Favor de proporcionar la razón específica de la denegación por escrito, las disposiciones del plan y los criterios que aplicaron, los registros en los que se basaron, y el nombre y las credenciales de la persona que tomó esta decisión, para poder responder a la base real de la denegación.",
    list: ["Una copia de la carta de negación", "Su EOB para este reclamo", "Registros de su médico relacionados con este servicio", "Notas de cada llamada con la aseguradora: fecha, hora y el nombre de cada persona con la que habló"]
  }
};

function val(id){return document.getElementById(id).value.trim();}
var SAMPLE_DEMO=false;
function countEvent(n){try{if(window.__nocount)return;if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:n,event:true});}}catch(e){}}
function fmtDate(iso){ if(!iso) return ""; var d=new Date(iso+"T12:00:00"); return d.toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"}); }

var QUICK_VERDICT="";
var PACKET_DEADLINES={};
function toISODate(d){ var m=("0"+(d.getMonth()+1)).slice(-2); var day=("0"+d.getDate()).slice(-2); return d.getFullYear()+"-"+m+"-"+day; }
function setDeadline(d,label){ try{ PACKET_DEADLINES[label]={iso:toISODate(d), text:d.toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"})}; window.__lastDeadline={label:label, iso:toISODate(d)}; localStorage.setItem("dueeasyDeadlinesV1", JSON.stringify(PACKET_DEADLINES)); }catch(e){} }
try{ var __savedDl=JSON.parse(localStorage.getItem("dueeasyDeadlinesV1")||"{}"); Object.keys(__savedDl).forEach(function(k){ PACKET_DEADLINES[k]=__savedDl[k]; }); }catch(e){}
function announce(msg){
  var s=document.getElementById("sr-status"); if(!s) return;
  s.textContent=""; setTimeout(function(){ s.textContent=msg; },50);
}
function flagError(id,msg){
  var el=document.getElementById(id); if(!el) return;
  el.setAttribute("aria-invalid","true");
  el.addEventListener("input",function h(){ el.removeAttribute("aria-invalid"); el.removeEventListener("input",h); });
  announce(msg); el.focus();
}
function saveIdentity(nameId, providerId){
  try{
    var cur={}; try{ cur=JSON.parse(localStorage.getItem("dueeasyIdentity")||"{}"); }catch(e){}
    if(nameId&&document.getElementById(nameId)&&val(nameId)) cur.name=val(nameId);
    if(providerId&&document.getElementById(providerId)&&val(providerId)) cur.provider=val(providerId);
    if(cur.name||cur.provider) localStorage.setItem("dueeasyIdentity",JSON.stringify(cur));
  }catch(e){}
}
function prefillIdentity(){
  try{
    var cur=JSON.parse(localStorage.getItem("dueeasyIdentity")||"{}"); if(!cur) return;
    if(cur.name){ ["f-name","a-name","g-name","w-name","iz-name"].forEach(function(id){ var el=document.getElementById(id); if(el&&!el.value) el.value=cur.name; }); }
    if(cur.provider){ ["f-provider","g-provider","iz-provider"].forEach(function(id){ var el=document.getElementById(id); if(el&&!el.value) el.value=cur.provider; }); }
  }catch(e){}
}
var __wakeLock=null;
function keepAwake(){
  try{
    if(navigator.wakeLock&&!__wakeLock){
      navigator.wakeLock.request("screen").then(function(wl){
        __wakeLock=wl;
        wl.addEventListener("release",function(){ __wakeLock=null; });
      }).catch(function(){});
    }
  }catch(e){}
}
document.addEventListener("visibilitychange",function(){ if(document.visibilityState==="visible"&&__wakeLockWanted) keepAwake(); });
var __wakeLockWanted=false;
function wantAwake(){ __wakeLockWanted=true; keepAwake(); }
function saveBlob(blob,filename){
  if(window.showSaveFilePicker){
    var ext=filename.split(".").pop();
    var types={"txt":["text/plain"],"html":["text/html"],"json":["application/json"],"ics":["text/calendar"]};
    window.showSaveFilePicker({suggestedName:filename,types:[{description:"File",accept:{[(types[ext]||["application/octet-stream"])[0]]:["."+ext]}}]})
      .then(function(h){ return h.createWritable(); })
      .then(function(w){ return w.write(blob).then(function(){ return w.close(); }); })
      .catch(function(err){ if(err&&err.name!=="AbortError") anchorDownload(blob,filename); });
  } else { anchorDownload(blob,filename); }
}
function anchorDownload(blob,filename){
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=filename; a.click(); URL.revokeObjectURL(a.href);
}
function showPath(k){
  var box=document.getElementById("path-result");
  var P={
   afford:"<b>Su ruta: no puedo pagar esta factura.</b><br>1. <a href='#assistance'>Revisión para que se la condonen (Paso 2)</a>: ver si el hospital puede tener que ayudarle según su política de asistencia financiera, y obtener la carta de solicitud.<br>2. <a href='#errorscan'>Revisión de Errores de la Factura</a>: quitar cualquier cargo que no debería estar.<br>3. <a href='#paycalc'>¿Cuánto debería pagar?</a>: sobre lo que queda, obtener una propuesta inicial y el guion exacto de llamada.<br>Hacerlos en ese orden. Cada uno toma unos minutos. El tiempo cuenta: una factura puede pasar a cobros mientras usted hace estos pasos, así que durante el paso 1, pedir a la oficina de facturación que anote su cuenta y pause los cobros mientras se decide su solicitud de ayuda, y obtener esa respuesta por escrito.",
   denied:"<b>Su ruta: mi reclamo fue denegado.</b><br>1. <a href='#quickcheck'>Revisión de 60 segundos</a>: confirmar que la factura y el EOB en verdad no coinciden. O <a href='#decoder'>pegar la carta de denegación</a> y obtener primero la explicación de sus códigos.<br>2. <a href='#appeal'>Creador de Apelaciones (Paso 3)</a>: obtener su fecha límite objetivo y una carta de apelación lista para enviar.<br>3. <a href='#packet'>Paquete de acción</a>: imprimir todo y descargar los recordatorios de fechas límite.",
   estimate:"<b>Su ruta: sin seguro, y la factura superó el estimado.</b><br>1. <a href='#gfe'>Revisor de la Estimación de Buena Fe</a>: ingresar cada factura de proveedor con su propio estimado, factura y fecha de la primera factura. Cada factura que califica tiene su propia fecha límite y su propia carta.<br>2. <a href='#packet'>Paquete de acción</a>: mantener juntos los números, las cartas, la lista de envío y las fechas límite.",
   collections:"<b>Su ruta: una factura está en cobros.</b><br>1. <a href='medical-bill-in-collections.html'>El plan para cobros</a>: primero la validación de la deuda, por escrito, antes de pagar algo a alguien.<br>2. <a href='#bills'>Mi registro de facturas</a>: marcar la factura como En cobros y guardar su fecha límite para que llegue a sus recordatorios de calendario.",
   sued:"<b>Su ruta: recibió documentos de la corte. Esto es urgente, y no es lo mismo que una carta de cobros.</b> La ayuda legal gratuita puede revisar hoy sus documentos exactos: LawHelp.org, o marque 211. Lo que sigue es información general sobre cómo suelen funcionar estos plazos, no instrucciones para su caso. La guía completa está en su propia página, en inglés por ahora: <a href='sued-for-a-medical-bill.html'>sued over a medical bill</a>.<br>1. Busque la fecha límite para responder en la citación. La mayoría de las cortes da unos 20 a 30 días desde el día en que le entregaron los documentos para presentar una respuesta escrita ante la corte. Esa fecha lo controla todo.<br>2. No use ese plazo en una carta de validación de deuda. La validación es el paso correcto para la carta de un cobrador; una demanda necesita una respuesta presentada ante la corte. Si nadie responde, la otra parte puede ganar por falta de respuesta y embargar su salario o una cuenta bancaria.<br>3. Pida hoy una revisión gratuita de ayuda legal: <a href='https://www.lawhelp.org' target='_blank' rel='noopener'>LawHelp.org</a> encuentra ayuda legal gratuita por código postal, y la defensa contra deudas médicas es un caso común de ayuda legal. O marcar <a href='tel:211'>211</a> para ayuda local gratuita.<br>4. Muchas cortes ofrecen formularios de respuesta en lenguaje sencillo en la oficina del secretario o en el sitio web de la corte. Presentar una respuesta mantiene abiertas todas las defensas, incluso un monto incorrecto o un hospital que nunca revisó si calificaba para ayuda financiera.<br>5. <a href='#bills'>Poner la fecha límite de respuesta en Mis Facturas</a> con el estado Demanda / documentos de la corte, para que llegue a sus recordatorios de calendario.",
   mismatch:"<b>Su ruta: la factura y el estado de cuenta no coinciden.</b><br>1. <a href='#quickcheck'>Revisión de 60 segundos</a>: medir la diferencia con dos números.<br>2. <a href='#matcher'>Comparación de factura y EOB (Paso 4)</a>: encontrar las líneas exactas detrás de la diferencia y obtener el guion de llamada.",
   medicare:"<b>Su ruta: estas son facturas de Medicare.</b><br>Su EOB se llama <b>Aviso Resumen de Medicare</b>. En todo lo que esta página llama EOB, usar ese documento.<br>1. Si el proveedor aceptó la asignación de Medicare, el monto aprobado por Medicare en el Aviso Resumen es el tope, no un punto de partida para negociar. Si la factura pide más de lo que el Aviso dice que debe, el paso es corregir la factura: empezar con la <a href='#matcher'>comparación en el Paso 4</a>.<br>2. Si el dinero es el problema, preguntar por los <b>Programas de Ahorro de Medicare</b>, que pueden ayudar a pagar las primas de la Parte B y a veces más, y por su <b>Programa Estatal de Asistencia sobre Seguros de Salud (SHIP)</b>, que da orientación gratuita en persona sobre Medicare. Los Programas de Ahorro de Medicare se explican en <a href='https://www.medicare.gov' target='_blank' rel='noopener'>medicare.gov</a>, y los orientadores de SHIP aparecen en <a href='https://www.shiphelp.org' target='_blank' rel='noopener'>shiphelp.org</a>.<br>3. ¿Servicio denegado? El <a href='#appeal'>Creador de Apelaciones</a> conoce las fechas límite de Medicare y Medicare Advantage.",
   summary:"<b>Su ruta: solo tiene la factura resumen.</b><br>Nada más funciona bien hasta tener la factura detallada, la larga con líneas y códigos. Completar estos campos y copiar la carta de solicitud. Enviarla a la oficina de facturación indicada en su factura resumen.<br><br><label for='iz-name'>Su nombre completo</label><input id='iz-name' autocomplete='name' placeholder='Su nombre'><label for='iz-provider'>Oficina de facturación del hospital o proveedor</label><input id='iz-provider' placeholder='Ejemplo: St. Augustine Imaging'><label for='iz-account'>Número de cuenta o de estado de cuenta (si lo tiene)</label><input id='iz-account' placeholder='De la factura resumen'><div class='btnrow'><button type='button' onclick='buildItemizedTop()'>Generar la carta de solicitud</button> <button type='button' class='ghost' onclick=\"copyPre('iz-out')\">Copiar la carta</button></div><pre id='iz-out' tabindex='0'>Su carta de solicitud aparecerá aquí.</pre>"
  };
  box.className="result info show"; box.innerHTML=P[k]||"";
  document.querySelectorAll("[data-path]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-path")===k ? "true" : "false"); });
  announce("Su ruta: "+(PATH_NAMES[k]||"chosen")+". Los pasos aparecen abajo.");
  var steps=PATH_STEPS[k]||[];
  if(steps.length){
    var cur=getPath(); var done=(cur&&cur.key===k)?cur.done:[];
    setPath({key:k,done:done});
    renderPathControls(k);
  }
  renderResume();
}
var PATH_STEPS={afford:["#assistance","#errorscan","#paycalc"],denied:["#decoder","#quickcheck","#appeal","#packet"],estimate:["#gfe","#packet"],collections:["#bills","#packet"],sued:["#bills","#packet"],mismatch:["#quickcheck","#matcher"],medicare:["#matcher","#appeal"],summary:["#start","#packet"]};
var PATH_NAMES={afford:"No puedo pagar esta factura",denied:"Mi reclamo fue negado",estimate:"Sin seguro, factura mayor que el estimado",collections:"Mi factura está en cobros",sued:"Recibí documentos de la corte o me demandaron",mismatch:"Mi factura no coincide con mi estado de cuenta",medicare:"Facturas de Medicare"};
function getPath(){ try{ return JSON.parse(localStorage.getItem("dueeasyPath")||"null"); }catch(e){ return null; } }
function setPath(p){ try{ localStorage.setItem("dueeasyPath", JSON.stringify(p)); }catch(e){} }
function renderPathControls(k){
  var box=document.getElementById("path-result"); if(!box) return;
  var p=getPath(); if(!p||p.key!==k) return;
  var steps=PATH_STEPS[k]||[]; if(!steps.length) return;
  var old=document.getElementById("path-controls"); if(old) old.remove();
  var d=document.createElement("div"); d.id="path-controls"; d.style.marginTop="10px";
  var h="<b>Su progreso</b> (guardado en este dispositivo):<br>";
  steps.forEach(function(s,i){ var dn=p.done.indexOf(i)>=0; h+="<button type='button' class='ghost' onclick='pathToggle(\""+k+"\","+i+")'>"+(dn?"&#9746;":"&#9744;")+" Paso "+(i+1)+" listo</button> "; });
  var next=-1; for(var i=0;i<steps.length;i++){ if(p.done.indexOf(i)<0){ next=i; break; } }
  if(next>=0){ h+="<br><a class='nextstep' href='"+steps[next]+"'>Continuar: ir al paso "+(next+1)+"</a>"; }
  else { h+="<br><b>Ruta completa.</b> <a href='#packet'>Abrir su paquete de acción</a> para imprimir todo junto."; }
  d.innerHTML=h;
  var dnList=(getPath()||{done:[]}).done||[];
  d.querySelectorAll("button").forEach(function(btn,idx){
    var isDone=dnList.indexOf(idx)>=0;
    btn.setAttribute("aria-pressed", isDone?"true":"false");
    btn.setAttribute("aria-label","Marcar el paso "+(idx+1)+(isDone?", actualmente listo":"")+" as "+(isDone?"no listo":"done"));
  });
  box.appendChild(d);
}
function pathToggle(k,i){
  var p=getPath()||{key:k,done:[]}; p.key=k;
  var j=p.done.indexOf(i); if(j>=0) p.done.splice(j,1); else p.done.push(i);
  setPath(p); renderPathControls(k); renderResume();
}
function renderResume(){
  var el=document.getElementById("path-resume"); if(!el) return;
  var p=getPath(); if(!p||!PATH_STEPS[p.key]){ el.innerHTML=""; return; }
  var steps=PATH_STEPS[p.key]; var name=PATH_NAMES[p.key]||"Su ruta";
  var next=-1; for(var i=0;i<steps.length;i++){ if(p.done.indexOf(i)<0){ next=i; break; } }
  if(next<0){ el.innerHTML="<div class='result good show'>Terminó su ruta: <b>"+name+"</b>. <a href='#packet'>Abrir su paquete de acción</a> <button type='button' class='ghost' onclick='clearPath()'>Empezar una ruta nueva</button></div>"; }
  else { el.innerHTML="<div class='result info show'>Hola de nuevo. Su ruta: <b>"+name+"</b>, "+p.done.length+" of "+steps.length+" pasos marcados como listos. <a href='"+steps[next]+"'>Continuar en el paso "+(next+1)+"</a> <button type='button' class='ghost' onclick='clearPath()'>Empezar de nuevo</button></div>"; }
}
function clearPath(){ try{ localStorage.removeItem("dueeasyPath"); }catch(e){} renderResume(); var c=document.getElementById("path-controls"); if(c) c.remove(); }
function buildItemizedTop(){
  countEvent("itemized-letter");
  var name=val("iz-name")||"[Your name]"; var prov=val("iz-provider")||"[Provider billing office]"; var acct=val("iz-account");
  var today=new Date().toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"});
  var lines=[];
  lines.push(today); lines.push(""); lines.push(name); lines.push("");
  lines.push("To: "+prov+" (Billing Office)");
  if(acct){ lines.push("Re: Account or statement number "+acct); }
  lines.push("");
  lines.push("I am requesting a complete itemized statement for my care, including every charge line with its procedure or revenue code, the date of each service, and the amount charged for each line. I am also requesting a copy of the claim as submitted to my insurer, if one was submitted.");
  lines.push("");
  lines.push("Please send the itemized statement to me directly. If any part of this request requires a specific form, tell me in writing what form you need. I am asking for this so I can compare the charges against my explanation of benefits before I pay.");
  lines.push("");
  lines.push("Thank you,"); lines.push(name);
  document.getElementById("iz-out").textContent=lines.join("\n");
}
function runQuickCheck(){
  var box=document.getElementById("q-result");
  var bill=parseFloat(val("q-bill"));
  var eobRaw=val("q-eob");
  var eob=parseFloat(eobRaw);
  var billed=parseFloat(val("q-billed"));
  var noeob=document.getElementById("q-noeob").checked;
  if(isNaN(bill)){ flagError("q-bill","Revisión rápida sin ejecutar. Ingrese el monto que la factura dice que debe."); box.className="result warn show"; box.innerHTML="<b>Ingrese el monto que la factura dice que debe.</b> Es el saldo o monto a pagar impreso en la factura."; return; }
  countEvent("quick-check");
  if(noeob || eobRaw===""){
    box.className="result warn show";
    box.innerHTML="<span class='result-tag'>No pague todavía</span><b>No pague esta factura todavía.</b> Sin el EOB no se puede saber si "+money(bill)+" es correcto, y pagar primero hace que los errores sean mucho más difíciles de corregir. Dos pasos primero: 1. Obtener su EOB en la aplicación o el portal de su aseguradora, o llamar al número de su tarjeta de seguro y pedirlo. 2. Si la factura es solo un resumen, generar la solicitud de factura detallada en el Paso 6, abajo. Luego volver y hacer esta revisión con los dos números.";
    QUICK_VERDICT=box.innerText; return;
  }
  var gap=bill-eob;
  var billedTxt = isNaN(billed) ? "" : " El proveedor facturó "+money(billed)+" en total.";
  if(gap>0.009){
    box.className="result warn show";
    box.innerHTML="<span class='result-tag'>No pague todavía</span><strong class='result-figure'>"+money(gap)+" de diferencia</strong><b>La factura pide "+money(gap)+" más de lo que su EOB dice que debe.</b> La factura dice "+money(bill)+". Su EOB indica que su parte es "+money(eob)+"."+billedTxt+" Para un reclamo dentro de la red, el monto del EOB es lo que debería deber. <b>No pague la diferencia todavía.</b> Siguiente paso: usar el Paso 4, la comparación de factura y EOB, línea por línea. Encuentra qué líneas forman la diferencia y prepara el guion de llamada para la oficina de facturación.";
  } else if(gap<-0.009){
    box.className="result info show";
    box.innerHTML="<b>La factura pide menos que su EOB, por "+money(-gap)+".</b> Eso es poco común y por lo general le favorece. Antes de pagar, llamar a la oficina de facturación y confirmar que esta factura cierra la cuenta y que no viene una segunda factura por la misma fecha de servicio. Obtener esa confirmación con un nombre y un número de referencia.";
  } else {
    box.className="result good show";
    box.innerHTML="<span class='result-tag'>Los montos coinciden</span><b>Los montos coinciden.</b> La factura y el EOB dicen que debe "+money(bill)+"."+billedTxt+" Es una buena señal, no una garantía. Dos revisiones todavía valen la pena: el Paso 4 marca líneas duplicadas que los totales pueden esconder, y el Paso 2 muestra si el hospital puede condonar parte de esto antes de pagar.";
  }
  QUICK_VERDICT=box.innerText;
}

function runErrorScan(){
  var items=[
    ["e-dup","El mismo servicio, examen o artículo aparece más de una vez","Pedir a facturación que quite la línea duplicada y vuelva a emitir la factura. Los duplicados son el dinero más fácil de recuperar en cualquier factura."],
    ["e-never","Un servicio, examen o suministro que nunca recibí está en la factura","Disputar esa línea por escrito y pedir la nota del expediente médico que la respalda. Si no pueden mostrar un registro que respalde el cargo, disputar la línea por escrito y seguir disputándola."],
    ["e-qty","Una cantidad parece incorrecta","Pedir que la cantidad se corrija según el expediente. Diez facturados y uno dado es un error de facturación, no una negociación."],
    ["e-visit","La visita se factura como larga o compleja, pero fue corta y simple","Preguntar qué nivel de visita se facturó y qué parte de la nota de la visita lo respalda. Esto se llama sobrefacturación por nivel (upcoding) cuando la nota no respalda el nivel."],
    ["e-facility","Un cargo del centro o de emergencias no coincide con la atención recibida","Pedir el cargo del centro por escrito y saber qué cubre. La frase para usar por teléfono: 'Favor de desglosar el cargo del centro y decirme qué nivel de emergencias se facturó, y por qué.' Los cargos del centro se negocian mucho más seguido de lo que los hospitales admiten."],
    ["e-oon","Un proveedor que no elegí me atendió y está fuera de la red","Para atención de emergencia, y para proveedores que no eligió en un centro dentro de la red, la Ley Sin Sorpresas federal (No Surprises Act) por lo general limita su parte a los costos dentro de la red. Pedir a la aseguradora que reprocese, y llamar a la Línea de Ayuda Sin Sorpresas al 1-800-985-3059 si se niegan. Las ambulancias terrestres son el vacío federal; algunos estados sí las cubren. Una excepción: para atención programada que no es de emergencia, un formulario federal válido y firmado de aviso y consentimiento puede quitar esta protección, así que si firmó un montón de formularios, preguntar a la aseguradora si hay un consentimiento válido en el expediente antes de ceder. Y el consentimiento nunca aplica a servicios de emergencia ni a servicios auxiliares, incluidos cirujanos asistentes, anestesia, radiología, patología y laboratorio."],
    ["e-eob","La factura dice que debo más de lo que mi EOB dice que debo","Para un reclamo dentro de la red, el monto del EOB es lo que debería deber. Usar la comparación de factura y EOB en el Paso 4 para encontrar las líneas exactas detrás de la diferencia."],
    ["e-gfe","La factura supera por $400 o más mi Estimación de Buena Fe escrito","Si no tenía seguro o paga por su cuenta, puede abrir una disputa federal entre paciente y proveedor, por lo general dentro de los 120 días desde la primera factura. Guardar el estimado; la disputa se decide con base en él."]
  ];
  var hit=items.filter(function(it){ return document.getElementById(it[0]).checked; });
  var box=document.getElementById("scan-result");
  var out=document.getElementById("scan-out");
  var copyrow=document.getElementById("scan-copyrow");
  if(!hit.length){
    box.className="result good show";
    box.innerHTML="<b>Sin señales de alerta en esta lista. Es una buena señal, no una garantía.</b> Dos revisiones todavía valen la pena antes de pagar: la comparación de factura y EOB en el Paso 4 detecta errores de línea que los totales pueden esconder, y la revisión de ayuda en el Paso 2, abajo, muestra si el hospital puede condonar parte de esto.";
    out.style.display="none"; copyrow.style.display="none"; return;
  }
  var lis=hit.map(function(it){ return "<li><b>"+it[1]+".</b> "+it[2]+"</li>"; }).join("");
  box.className="result warn show";
  box.innerHTML="<div class='flagcount'><strong>"+hit.length+"</strong><span><b>posibles problemas marcados</b><br>de 8 revisiones. No pague esta factura todavía.</span></div><div class='scorebar'><i style='width:"+(hit.length/8*100)+"%;background:#d99a26'></i></div>Sus pasos, en orden:<ul>"+lis+"</ul>Luego usar el resumen de disputa de abajo en su llamada o en su carta. Pedir a facturación que pause los cobros mientras la factura está en disputa, y anotar el nombre de cada persona con la que hable. Una distinción: algunas pausas son su derecho legal y otras son solo solicitudes. Si presentó una solicitud completa de ayuda financiera a un hospital sin fines de lucro, este debe suspender las acciones extraordinarias de cobro mientras decide. Si inició una disputa federal de Estimación de Buena Fe, el proveedor no puede cobrar el monto en disputa ni aplicar cargos por atraso mientras la disputa está abierta. Una disputa de la Ley Sin Sorpresas entre su plan y un proveedor no trae una pausa automática de cobros para usted; su protección allí es el tope de costos dentro de la red, así que pedir a facturación una pausa por escrito de todos modos. Para una disputa por error de facturación, la pausa es una solicitud, así que obtener la respuesta por escrito.";
  var lines=["RESUMEN DE DISPUTA DE FACTURA MÉDICA","","Estoy disputando lo siguiente en mi factura. Favor de pausar los cobros mientras se revisa esta disputa:",""];
  hit.forEach(function(it,i){ lines.push((i+1)+". "+it[1]+"."); });
  lines.push("","Favor de enviarme una factura corregida y totalmente detallada, y confirmar por escrito esta disputa y la pausa de cobros.","Nombre: ______________________   Cuenta: ______________________   Fecha: ____________");
  out.textContent=lines.join("\n"); out.style.display="block"; copyrow.style.display="flex";
  if(window.goatcounter&&!window.__nocount){ try{ goatcounter.count({path:"event/error-scan", title:"error-scan", event:true}); }catch(e){} }
}

function buildAssistLetter(){
  var name=val("a-name")||"[Your name]", hosp=val("a-hospital")||"[Hospital]", acct=val("a-account")||"[see bill]", amt=parseFloat(val("a-amount"));
  var amtTxt=isNaN(amt)?"the balance on my account":"the balance of "+money(amt)+" on my account";
  var orgEl=document.getElementById("hh-org"); var org=orgEl?orgEl.value:"nonprofit";
  var mid;
  if(org==="forprofit"){
    mid="Please tell me whether you offer any financial assistance, hardship, or discount program. Federal law does not require a for profit provider to have an assistance policy, so I am asking what you offer voluntarily. If a program exists, please send the policy and the application. Please also confirm whether you will pause collection activity while my request is being considered.";
  } else if(org==="unsure"){
    mid="Please tell me whether your organization is a nonprofit hospital with a financial assistance policy. If it is, please send the policy and the application. I understand I generally have 240 days from the first bill to apply for nonprofit hospital assistance. If it is not, please tell me what hardship or discount options you offer.";
  } else {
    mid="Please send me your financial assistance policy and application. I understand that once I submit a completed application, federal rules for nonprofit hospitals require you to suspend extraordinary collection actions, including credit reporting and legal action, while you decide it. Please note my account today that I have requested the application, and confirm in writing that you received this request. Please tell me if my application is inside your application window, and what that window is. If I am found eligible for assistance at any level, please also reprice my account to your Amounts Generally Billed, as federal rules require for eligible patients.";
  }
  var lines=["Date: "+new Date().toLocaleDateString("es-US"),"","To: Financial Assistance Department, "+hosp,"From: "+name,"Account: "+acct,"","I am writing to apply for financial assistance for "+amtTxt+".","",mid,"","If your office offers hardship review or a partial discount outside the standard policy, I am asking to be considered for that as well. Please confirm in writing that you received this request.","","Thank you,",name];
  document.getElementById("assist-out").textContent=lines.join(String.fromCharCode(10));
  countEvent("assist-letter");
}

function runPayCalc(){
  var amt=parseFloat(val("p-amount")); var mo=parseFloat(val("p-monthly"));
  var box=document.getElementById("pay-result"); var out=document.getElementById("pay-out");
  if(!val("p-kind")){ flagError("p-kind","Calculadora de pago sin ejecutar. Primero elegir qué tipo de monto es."); box.className="result warn show"; box.innerHTML="<b>Primero elegir qué tipo de monto es</b>, arriba del cuadro de monto. El paso correcto depende de eso: los montos de contrato y de Medicare siguen reglas distintas a los saldos negociables."; return; }
  if(isNaN(amt)||amt<=0){ flagError("p-amount","Calculadora de pago sin ejecutar. Ingresar el monto que queda en la factura."); box.className="result warn show"; box.innerHTML="<b>Ingresar el monto que queda en la factura</b> para que la calculadora funcione."; return; }
  if(val("p-kind")==="medicare-nonassign"){ box.className="result warn show"; box.innerHTML="<b>Primero revisar esta factura contra el tope federal.</b> Un proveedor que no acepta la asignación de Medicare tampoco puede facturar montos ilimitados. La ley federal limita el cargo al cargo límite, el 115 por ciento del monto de no participante, que a su vez es el 95 por ciento del monto aprobado participante, así que el tope real es cerca del 109 por ciento del monto aprobado que aparece en su Aviso Resumen de Medicare. Si la factura supera el tope, disputar el exceso por escrito. Si está bajo el tope, las líneas aún pueden estar mal, así que usar la comparación de factura y EOB en el Paso 4 con los números del Aviso Resumen. La negociación es el último recurso aquí, no el primer paso."; out.textContent="Sin guion de negociación: primero revisar el tope de cargo límite, usando el Aviso Resumen de Medicare."; return; }
  if(val("p-kind")==="contract"){ box.className="result warn show"; box.innerHTML="<b>Detenerse aquí: este monto lo fija su contrato de seguro.</b> Un deducible o coseguro dentro de la red de su EOB no es un número que el hospital pueda descontar, y ofrecer un porcentaje como pago completo puede dejarle debiendo el resto. Sus pasos reales son de precisión: usar la Revisión de Errores de la Factura arriba y la comparación de factura y EOB en el Paso 4 para asegurar que el monto en sí sea correcto, y hacer la revisión de ayuda, porque la ayuda puede aplicar incluso cuando un monto de contrato es correcto."; out.textContent="Sin guion de negociación: es un monto de contrato. Mejor revisarlo en busca de errores, usando la Revisión de Errores y la comparación de factura y EOB."; return; }
  if(val("p-kind")==="medicare"){ box.className="result warn show"; box.innerHTML="<b>No negociar esta.</b> Si el proveedor aceptó la asignación de Medicare, el monto aprobado por Medicare en su Aviso Resumen de Medicare es el tope. Si la factura pide más de lo que el Aviso Resumen dice que debe, eso es un error de facturación, no una negociación. Usar la comparación de factura y EOB en el Paso 4 con los números del Aviso Resumen y, si el dinero sigue siendo el problema, preguntar por los Programas de Ahorro de Medicare en medicare.gov y por la orientación gratuita de su Programa Estatal de Asistencia sobre Seguros de Salud (SHIP) en shiphelp.org."; out.textContent="Sin guion de negociación: con la asignación de Medicare, manda el monto del Aviso Resumen. Mejor corregir la factura, usando la comparación en el Paso 4."; return; }
  wantAwake();
  var low=Math.round(amt*0.60/5)*5, high=Math.round(amt*0.70/5)*5;
  var months=isNaN(mo)||mo<=0?0:Math.ceil(amt/mo);
  var planTxt=months?(" At "+money(mo)+" al mes, el monto completo tarda unos "+months+" meses en pagarse, y por eso importa el descuento por pago único."):"";
  box.className="result info show";
  box.innerHTML="<span class='result-tag'>Su propuesta inicial</span><strong class='result-figure'>"+money(low)+" to "+money(high)+"</strong><b>Una propuesta inicial: "+money(low)+" to "+money(high)+" como pago único.</b> Eso es un 30 a 40 por ciento de descuento sobre "+money(amt)+", un rango inicial común que los defensores buscan en saldos negociables. No toda factura puede bajar, y los montos de contrato por lo general no. Pedir no cuesta nada."+planTxt+" Si no bajan el precio, aceptar el plan de pagos sin intereses del propio hospital con su monto mensual, no una tarjeta de crédito médica. Obtener cualquier acuerdo por escrito antes de pagar.";
  var lines=["GUION DE LLAMADA: NEGOCIACIÓN DE "+money(amt),"","OPENING:","Hola, mi nombre es [su nombre], cuenta [número de cuenta]. Antes de pagar algo, comparé mi factura con mi EOB y revisé su política de ayuda financiera. Llamo para saldar esta cuenta hoy si podemos acordar un monto justo.","","SU OFERTA:","Puedo pagar "+money(low)+" hoy, en su totalidad, si pueden aceptarlo como pago completo y enviarme ese acuerdo por escrito antes de pagar. Eso cierra esta cuenta para ambos hoy.","","SI DICEN QUE NO:","¿Qué es lo mejor que su oficina puede hacer por un pago completo hoy? [Escuchar. No competir contra su propia oferta.] Si ese monto no funciona, ¿qué puede aprobar un supervisor? Le pido que lo lleve con un supervisor y me devuelva la llamada.","","SI OFRECEN UN PLAN DE PAGOS EN SU LUGAR:","Consideraré un plan solo al 0 por ciento de interés, manejado por el hospital, de "+(isNaN(mo)||mo<=0?"un monto que sí puedo pagar":money(mo)+" al mes")+", sin cargos y sin tarjeta de crédito. Enviarme primero las condiciones por escrito.","","SI LE PRESIONAN:","No me estoy negando a pagar. Estoy pidiendo un monto justo y el acuerdo por escrito. Favor de marcar esta cuenta como en negociación activa, y anotar que pedí una pausa de cobros mientras lo resolvemos.","","ANTES DE COLGAR:","Favor de confirmar: su nombre, un número de referencia para esta llamada, y que viene un acuerdo por escrito o la llamada de un supervisor. Gracias."];
  out.textContent=lines.join("\n");
  if(window.goatcounter&&!window.__nocount){ try{ goatcounter.count({path:"event/pay-calc", title:"pay-calc", event:true}); }catch(e){} }
}

function runExampleMatch(){
  loadMatchSample();
  runMatcher();
  document.getElementById("matcher").scrollIntoView({behavior:"smooth"});
}
function runExampleAssistance(){
  document.getElementById("hh-size").value="4";
  document.getElementById("hh-income").value="52000";
  runAssistance();
  document.getElementById("assistance").scrollIntoView({behavior:"smooth"});
}

function runTriage(){
  var out=[];
  if(document.getElementById("t-denied").checked){ out.push("<li><b>Apelar la denegación.</b> La mayoría de las personas nunca apela, y las denegaciones apeladas se revocan con suficiente frecuencia como para que apelar siempre valga la pena. Ir al Paso 3 y armar su paquete ahora, y anotar su fecha límite.</li>"); }
  if(document.getElementById("t-er").checked){ out.push("<li><b>Revisar la protección de la Ley Sin Sorpresas.</b> Para atención de emergencia, y para proveedores que no eligió en un centro dentro de la red, la ley federal por lo general limita lo que debe a sus costos dentro de la red. Pedir a la aseguradora que reprocese el reclamo bajo esas protecciones, y llamar a la Línea de Ayuda Sin Sorpresas al 1-800-985-3059 si se niegan. Un vacío para conocer: la ley federal no cubre las facturas de ambulancia terrestre, aunque algunos estados sí, y la ambulancia aérea sí está cubierta.</li>"); }
  if(document.getElementById("t-gfe").checked){ out.push("<li><b>Comparar la factura con su Estimación de Buena Fe.</b> Si la factura final es al menos $400 más alta que el estimado para ese proveedor, puede usar el proceso federal de disputa entre paciente y proveedor. Por lo general tiene 120 días desde la primera factura. Guardar el estimado, es su documento clave.</li>"); }
  if(document.getElementById("t-mismatch").checked){ out.push("<li><b>No pagar la diferencia todavía.</b> El monto que su EOB indica como responsabilidad del paciente es lo que debería deber. Pedir a la oficina de facturación del proveedor que ajuste la factura al EOB, por escrito, antes de pagar.</li>"); }
  if(document.getElementById("t-hardship").checked){ out.push("<li><b>Hacer la revisión de ayuda en el Paso 2 antes de pagar.</b> Una condonación o descuento por ayuda financiera supera cualquier plan de pagos.</li>"); }
  var box=document.getElementById("triage-result");
  if(out.length===0){ box.className="result warn show"; box.innerHTML="<b>Nada marcado.</b> Si nada de esto aplica, el siguiente paso es pedir una factura detallada y su EOB, y luego compararlos línea por línea antes de pagar."; return; }
  box.className="result good show"; box.innerHTML="<b>Sus primeros pasos, en orden:</b><ul>"+out.join("")+"</ul>";
}

function runAssistance(){
  var size=parseInt(val("hh-size"),10)||1;
  var income=parseFloat(val("hh-income"));
  var box=document.getElementById("assistance-result");
  if(isNaN(income)){ flagError("hh-income","Revisión de condonación sin ejecutar. Ingresar los ingresos de su hogar."); box.className="result warn show"; box.innerHTML="<b>Ingresar los ingresos de su hogar</b> para que la revisión funcione."; return; }
  saveIdentity("a-name",null);
  var base=15960+(size-1)*5680;
  var pct=Math.round(income/base*100);
  var msg="";
  if(pct<=200){ msg="<b>Señal fuerte: sus ingresos equivalen a cerca del "+pct+" por ciento del nivel federal de pobreza de 2026.</b> Muchos hospitales sin fines de lucro ofrecen ayuda financiera completa con ingresos iguales o menores al 200 por ciento. La ley federal exige que los hospitales sin fines de lucro tengan una política escrita de ayuda y permitan presentar una solicitud, pero cada hospital fija sus propios límites de ingresos, por eso conviene leer su política para conocer los límites exactos. Conviene pedir hoy a la oficina de facturación del hospital su política de ayuda financiera y la solicitud. Por lo general, hay 240 días desde la primera factura después del alta para presentar la solicitud, y el hospital debe pausar el cobro agresivo mientras decide sobre una solicitud completa. Si el papeleo parece mucho, la organización gratuita sin fines de lucro Dollar For (dollarfor.org) completa y presenta la solicitud por usted después de una breve evaluación."; }
  else if(pct<=300){ msg="<b>Posibilidad real: sus ingresos equivalen a cerca del "+pct+" por ciento del nivel federal de pobreza de 2026.</b> Muchos hospitales sin fines de lucro ofrecen descuentos parciales entre el 200 y el 300 por ciento. La ley federal exige que los hospitales sin fines de lucro tengan una política escrita de ayuda y permitan presentar una solicitud, pero cada hospital fija sus propios límites de ingresos, por eso conviene leer su política para conocer los límites exactos. Conviene pedir la política de ayuda financiera y la solicitud, y presentar la solicitud aunque tenga seguro. Las personas con seguro insuficiente califican en muchos hospitales. Por lo general, hay 240 días desde la primera factura después del alta para presentar la solicitud, y el hospital debe pausar el cobro agresivo mientras decide sobre una solicitud completa. Si el papeleo parece mucho, la organización gratuita sin fines de lucro Dollar For (dollarfor.org) completa y presenta la solicitud por usted después de una breve evaluación."; }
  else { msg="<b>Sus ingresos equivalen a cerca del "+pct+" por ciento del nivel federal de pobreza de 2026.</b> Eso está por encima del rango que la mayoría de los hospitales usa para la ayuda según los ingresos. Aun así, conviene pedir dos cosas: una revisión de la factura detallada y un descuento por pago rápido o por dificultad económica. Los hospitales conceden excepciones que nunca aparecen en un sitio web."; }
  var orgNote=""; var org=val("hh-org");
  if(org==="forprofit"){ orgNote="<br><b>Importante:</b> esta factura se marcó como de un hospital o grupo médico con fines de lucro. La ley federal no les exige tener una política de ayuda financiera, así que esto se trata como una petición de descuento, no como un derecho bajo una política. Aun así, conviene pedir. Muchos ofrecen descuentos que nunca aparecen en un sitio web."; }
  else if(org==="unsure"){ orgNote="<br><b>Una verificación primero:</b> este cálculo supone un hospital sin fines de lucro, porque la ley federal exige que esos hospitales tengan políticas de ayuda. Si la factura es de un hospital con fines de lucro o de un grupo médico aparte, ninguna política federal la respalda y la petición se convierte en una petición de descuento. El nombre del hospital en la factura y una búsqueda rápida de su política de ayuda financiera indican cuál de los dos casos es."; }
  if(org==="forprofit"){
    msg=msg.replace("La ley federal exige que los hospitales sin fines de lucro tengan una política escrita de ayuda y permitan presentar una solicitud, pero cada hospital fija sus propios límites de ingresos, por eso conviene leer su política para conocer los límites exactos. ","")
             .replace("Por lo general, hay 240 días desde la primera factura después del alta para presentar la solicitud, y el hospital debe pausar el cobro agresivo mientras decide sobre una solicitud completa. ","De todos modos, conviene pedir cualquier política de ayuda o de descuento por escrito, y obtener la respuesta por escrito. ");
  }
  var medLine="<br>¿Tiene Medicare? También conviene preguntar por los Medicare Savings Programs en medicare.gov y por la orientación gratuita de su State Health Insurance Assistance Program (SHIP) en shiphelp.org.";
  box.className="result good show"; box.innerHTML=msg+orgNote+medLine+"<br><span class='small'>Cálculo mostrado: nivel de pobreza para un hogar de "+size+" is $"+base.toLocaleString()+" según las pautas de 2026 del HHS para los 48 estados contiguos y DC. Alaska y Hawái usan montos más altos.</span>";
}

function calcDeadline(){
  var letterDate=val("f-deadline");
  var denialDate=val("f-denial-date");
  var box=document.getElementById("deadline-result");
  var target=null;
  var plan=document.getElementById("f-plan").value;
  var win=180, winNote=" Esta fecha usa el plazo común de 180 días para la apelación interna en planes privados y del Mercado de Seguros. La carta de denegación manda si indica una fecha distinta.";
  var dlLabel="Fecha límite para apelar ante el seguro";
  if(plan==="medicareadv"){ win=60; winNote=" Esta fecha usa el plazo estándar de 60 días para pedir a un plan Medicare Advantage una reconsideración. La carta de denegación manda si indica una fecha distinta."; }
  else if(plan==="medicaidffs"){ win=90; winNote=" Ese es el límite máximo federal para Medicaid de pago por servicio: el estado debe dar un tiempo razonable para pedir una audiencia imparcial, no más de 90 días desde la fecha en que se envió por correo el aviso de la acción (42 CFR 431.221(d)). La fecha límite exacta impresa en el aviso es la que manda. Con el pago por servicio no hay apelación ante el plan primero."; dlLabel="Fecha límite para pedir una audiencia imparcial estatal"; }
  else if(plan==="medicare"){ win=120; winNote=" Esta fecha usa el plazo estándar de 120 días para pedir a Medicare Original que revise la decisión de nuevo. El aviso de denegación manda si indica una fecha distinta."; }
  else if(plan==="medicaid"){ win=60; winNote=" Esta fecha usa el plazo federal estándar de 60 días calendario para apelar ante su plan de atención administrada de Medicaid (42 CFR 438.402(c)(2)(ii)). Si el plan mantiene su decisión, el estado debe permitir no menos de 90 y no más de 120 días calendario desde el aviso de resolución del plan para pedir una audiencia imparcial estatal (42 CFR 438.408(f)(2)), y ese aviso indica la fecha exacta. La carta de denegación manda si indica una fecha distinta."; }
  if(letterDate){ target=new Date(letterDate+"T12:00:00"); }
  else if(denialDate){ target=new Date(denialDate+"T12:00:00"); target.setDate(target.getDate()+win); }
  if(!target){ box.className="result warn"; box.innerHTML=""; return; }
  setDeadline(target,dlLabel);
  var today=new Date(); today.setHours(12,0,0,0);
  var days=Math.ceil((target-today)/86400000);
  box.className="result warn show";
  if(days<0){
    if(plan==="medicaidffs"){ box.innerHTML="<b>Esa fecha límite ya pasó en papel.</b> Aun así, conviene comunicarse hoy con la oficina de audiencias imparciales de la agencia de Medicaid de su estado. Cada estado fija sus propias reglas para las solicitudes tardías, y la oficina de audiencias puede decir si el caso aún puede escucharse."; }
    else if(plan==="medicare"||plan==="medicareadv"){ box.innerHTML="<b>Esa fecha límite ya pasó en papel.</b> Aun así, conviene llamar hoy al 1-800-MEDICARE (1-800-633-4227). Las apelaciones tardías pueden aceptarse por causa justificada según las reglas de Medicare, y es posible que otros niveles de apelación sigan abiertos."; }
    else { box.innerHTML="<b>Esa fecha límite ya pasó en papel.</b> Aun así, conviene llamar hoy a la aseguradora y al departamento de seguros de su estado. A veces se aceptan apelaciones tardías, y los derechos de revisión externa pueden seguir abiertos."; }
  }
  else { box.innerHTML="<b>Fecha límite objetivo para su apelación: "+target.toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"})+"</b>, en unos "+days+" días a partir de hoy. Conviene presentarla mucho antes de esta fecha y guardar el comprobante de entrega."+(letterDate?"":winNote); }
}

function buildLetter(){
  countEvent(SAMPLE_DEMO ? "sample-letter" : "appeal-letter");
  var r=REASONS[val("f-reason")||"other"];
  var today=new Date().toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"});
  var lines=[];
  lines.push(today);
  lines.push("");
  lines.push(val("f-plan")==="medicaidffs" ? "To: State Medicaid Agency, Fair Hearings Office" : "To: "+(val("f-insurer")||"[Insurance company]")+", Claims Appeals Department");
  lines.push("From: "+(val("f-name")||"[Your name]"));
  lines.push("Member ID: "+(val("f-member")||"[Member ID]"));
  lines.push("Claim or denial reference: "+(val("f-claim")||"[Claim number]"));
  lines.push("Provider: "+(val("f-provider")||"[Provider]"));
  lines.push("Service: "+(val("f-service")||"[Service]"));
  if(val("f-dos")) lines.push("Date of service: "+fmtDate(val("f-dos")));
  if(val("f-denial-date")) lines.push("Denial date: "+fmtDate(val("f-denial-date")));
  lines.push("");
  lines.push(val("f-plan")==="medicaidffs" ? "Subject: Request for a state fair hearing" : "Subject: Request for internal appeal and full and fair review");
  lines.push("");
  lines.push(val("f-plan")==="medicaidffs" ? "Dear Fair Hearings Officer," : "Dear Appeals Department,");
  lines.push("");
  lines.push(val("f-plan")==="medicaidffs" ? "I am requesting a state fair hearing on the denial listed above." : "I am appealing the denial listed above and asking for a full and fair review of this decision.");
  lines.push("");
  lines.push(r.para);
  if(val("f-plan")==="medicaidffs"){ lines.push(""); lines.push("My Medicaid is fee for service, so there is no plan appeal first. I am requesting a state fair hearing on this denial. Federal rules require the state to give me a reasonable time, not more than 90 days from the date the notice of action was mailed, to make this request (42 CFR 431.221(d)). The exact deadline printed on my notice controls."); }
  if(val("f-facts")){ lines.push(""); lines.push("Facts I want considered in this review: "+val("f-facts")); }
  lines.push("");
  lines.push(val("f-plan")==="medicaidffs" ? "Please send me, free of charge, a copy of the documents and criteria relied on in this denial, and written notice of the hearing decision and of my further appeal rights (42 CFR 431.245 and 431.246)." : "Please send me, free of charge, a copy of the documents and criteria relied on in this denial, and written notice of your decision and of my external review rights if the denial stands. Please also state the credentials of the reviewer who made this decision, whether the reviewer is a physician licensed in the same specialty as the treating provider, and offer a peer to peer review between the treating provider and your medical director. Please answer within the response time my plan and applicable law give you, and state that deadline in your reply.");
  lines.push("");
  lines.push("Thank you for your time. Please contact me if anything further is needed to process this appeal before my deadline.");
  lines.push("");
  lines.push("Sincerely,");
  lines.push(val("f-name")||"[Your name]");
  document.getElementById("letter").textContent=lines.join("\n");
  saveIdentity("f-name","f-provider"); announce("Appeal letter built. The letter, your deadline, and a records checklist are in Step 3.");
  var list=r.list.map(function(i){return "<li>"+i+"</li>";}).join("");
  document.getElementById("checklist").innerHTML="<ul style='margin:6px 0;padding-left:20px'>"+list+"</ul><p class='small'>Keep a copy of everything you send, and send the appeal in a way that gives you proof of delivery.</p>";
  calcDeadline();
}

function letterText(){ return document.getElementById("letter").textContent; }
function copyLetter(){
  var t=letterText();
  if(navigator.clipboard){ navigator.clipboard.writeText(t).then(function(){ announce("Letter copied to your clipboard."); }); }
  else { announce("Copy is not available in this browser. Select the letter text and copy it manually."); }
}
function downloadLetter(){
  saveBlob(new Blob([letterText()],{type:"text/plain"}),"appeal-letter.txt");
}
function copyPre(id){
  var el=document.getElementById(id);
  var t=(el.tagName==="TEXTAREA") ? el.value : el.textContent;
  if(navigator.clipboard){ navigator.clipboard.writeText(t).then(function(){ announce("Copiado al portapapeles."); }); }
  else { announce("La copia no está disponible en este navegador. Es posible seleccionar el texto y copiarlo a mano."); }
}
function calcExternal(){
  var fd=val("x-final-date"); var box=document.getElementById("x-result");
  if(!fd){ box.className="result info show"; box.innerHTML="Primero conviene ingresar la fecha de la carta de denegación final."; return; }
  var d=new Date(fd+"T12:00:00"); d.setMonth(d.getMonth()+4);
  var today=new Date(); today.setHours(12,0,0,0);
  setDeadline(d,"Fecha límite para pedir la revisión externa");
  var days=Math.ceil((d-today)/86400000);
  box.className="result warn show";
  if(days<0){ box.innerHTML="<b>Ese objetivo de 4 meses ya pasó en papel.</b> El plazo federal de revisión externa no tiene una extensión general por causa justificada. Algunos procesos estatales fijan sus propias reglas, así que conviene verificar el suyo hoy con el departamento de seguros de su estado. Las opciones que quedan son cualquier apelación interna que siga abierta, una queja ante el departamento de seguros de su estado y negociar la factura directamente."; }
  else { box.innerHTML="<span class='result-tag'>Su fecha límite</span><strong class='result-figure'>"+d.toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"})+"</strong><b>Objetivo para pedir la revisión externa: "+d.toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"})+"</b>, en unos "+days+" días a partir de hoy. Esto usa el estándar federal de 4 meses desde la fecha de la denegación final. Algunos estados fijan plazos más cortos, así que conviene revisar la fecha límite impresa en la carta de denegación final y usar la fecha más temprana si son distintas."; }
}
function buildItemized(){
  countEvent("itemized-letter");
  var name=val("w-name")||"[Your name]"; var prov=val("w-provider")||"[Provider billing office]"; var acct=val("w-account");
  var today=new Date().toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"});
  var lines=[];
  lines.push(today); lines.push(""); lines.push(name); lines.push("");
  lines.push("To: "+prov+" (Billing Office)");
  if(acct){ lines.push("Re: Account or statement number "+acct); }
  lines.push("");
  lines.push("I am requesting a complete itemized statement for my care, including every charge line with its procedure or revenue code, the date of each service, and the amount charged for each line. I am also requesting a copy of the claim as submitted to my insurer, if one was submitted.");
  lines.push("");
  lines.push("Please send the itemized statement to me directly. If any part of this request requires a specific form, tell me in writing what form you need. I am asking for this so I can compare the charges against my explanation of benefits before I pay.");
  lines.push("");
  lines.push("Thank you,"); lines.push(name);
  document.getElementById("itemized-out").textContent=lines.join("\n");
}
function buildNegotiation(){
  wantAwake();
  saveIdentity("w-name","w-provider");
  var amt=parseFloat(val("w-amount"))||0; var prov=val("w-provider")||"the hospital";
  if(!amt){ document.getElementById("negotiation-out").textContent="Enter the bill amount above first, then generate the script."; return; }
  var wk=val("w-kind");
  if(!wk){ document.getElementById("negotiation-out").textContent="First pick what kind of amount this is. Contract amounts and Medicare amounts follow different rules than negotiable balances, and this script is only for negotiable balances."; return; }
  if(wk==="contract"){ document.getElementById("negotiation-out").textContent="No script generated: an in network deductible or coinsurance from your EOB is set by your insurance contract, and the hospital usually cannot discount it. Check the amount for errors with the Error Scan and the Bill vs EOB matcher instead."; return; }
  if(wk==="medicare"){ document.getElementById("negotiation-out").textContent="No script generated: if the provider accepted Medicare assignment, the Medicare approved amount on your Medicare Summary Notice is the ceiling. If the bill asks for more, correct the bill using the matcher in Step 4."; return; }
  if(wk==="medicare-nonassign"){ document.getElementById("negotiation-out").textContent="No script generated yet: check the bill against the limiting charge first, the federal limiting charge: 115 percent of the nonparticipating amount, which is itself 95 percent of the participating approved amount, so the ceiling works out to about 109 percent of the approved amount shown on your Medicare Summary Notice. Dispute anything above the cap in writing before negotiating what is under it."; return; }
  countEvent("negotiation-script");
  var low=Math.round(amt*0.60); var mid=Math.round(amt*0.70);
  var lines=[];
  lines.push("CALL SCRIPT: NEGOTIATING A VALID BILL OF "+money(amt));
  lines.push("");
  lines.push("1. Open: \"I am calling about my balance of "+money(amt)+" with "+prov+". I am not disputing the care. I am trying to settle this account, and I need to know what you can actually do on the amount.\"");
  lines.push("");
  lines.push("2. Ask for the settlement number first: \"What is the lowest lump sum you can accept to close this account in full if I pay it this week?\" Then stop talking and let them answer.");
  lines.push("");
  lines.push("3. Your targets: a common opening ask is 30 to 40 percent off for a lump sum on a negotiable balance. On this bill that means offering about "+money(low)+" (40 percent off) and treating about "+money(mid)+" (30 percent off) as a good outcome. Counter once, calmly: \"I can do "+money(low)+" today. I cannot do more than that.\"");
  lines.push("");
  lines.push("4. If they say no, ask for the next desk: \"Who above you has authority to approve a settlement? Can you note the account that I called and made a good faith offer, so it is not sent to collections while this is open?\"");
  lines.push("");
  lines.push("5. If a lump sum is impossible, ask for their own plan: \"Do you offer a zero interest payment plan directly through the hospital? I am not interested in a medical credit card or a third party loan.\"");
  lines.push("");
  lines.push("6. Before you pay anything: \"Send me that agreement in writing, showing the account will be settled in full for that amount, and I will pay as soon as I get it.\" Never pay on a verbal agreement, and write down the date, the name of everyone you spoke with, and any reference number.");
  document.getElementById("negotiation-out").textContent=lines.join("\n");
}
var FIELDS=["f-name","f-insurer","f-member","f-claim","f-provider","f-service","f-dos","f-denial-date","f-plan","f-reason","f-facts","f-deadline","hh-size","hh-income"];
var BILL_STATUSES=["Recién llegó","Revisando la factura","Apelación enviada","Esperando una decisión","Ayuda financiera solicitada","Negociando con facturación","En cobros","Demanda / papeles de la corte","Terminado: pagada","Terminado: no se debe"];
function loadBills(){ try{ return JSON.parse(localStorage.getItem("dueeasyBillsV1")||"[]"); }catch(e){ return []; } }
function storeBills(b){ try{ localStorage.setItem("dueeasyBillsV1", JSON.stringify(b)); }catch(e){} }
function addBill(){
  var provEl=document.getElementById("b-provider"), amtEl=document.getElementById("b-amount");
  if(provEl&&amtEl&&!provEl.value.trim()&&!amtEl.value.trim()){
    amtEl.setAttribute("aria-invalid","true");
    announce("Primero conviene agregar al menos el proveedor o el monto.");
    provEl.focus(); return;
  }
  var prov=val("b-provider"); var amt=parseFloat(val("b-amount"))||0;
  if(!prov && !amt){ announce("Primero conviene agregar al menos el proveedor o el monto."); return; }
  var b=loadBills();
  b.unshift({id:Date.now(), provider:prov||"[Provider]", amount:amt, status:val("b-status")||"Recién llegó", deadline:val("b-deadline"), note:val("b-note")});
  storeBills(b); renderBills();
  announce("Factura guardada. "+(prov||"Una factura")+" ya quedó registrada.");
  document.getElementById("b-provider").value=""; document.getElementById("b-amount").value=""; document.getElementById("b-deadline").value=""; document.getElementById("b-note").value="";
}
function setBillStatus(id, st){ var b=loadBills(); for(var i=0;i<b.length;i++){ if(b[i].id===id){ b[i].status=st; announce('Estado actualizado para '+b[i].provider+' to '+st+'.'); } } storeBills(b); renderBills(); }
function deleteBill(id){ var b=loadBills(); var gone=b.filter(function(x){ return x.id===id; })[0]; b=b.filter(function(x){ return x.id!==id; }); storeBills(b); renderBills(); if(gone) announce('Se eliminó '+gone.provider+', '+money(gone.amount)+', de su registro.'); }
function exportBills(){
  saveBlob(new Blob([JSON.stringify(loadBills(),null,2)],{type:"application/json"}),"dueeasy-bills-backup.json");
}
function importBills(input){
  var f=input.files&&input.files[0]; if(!f) return;
  var r=new FileReader();
  r.onload=function(){ try{ var arr=JSON.parse(r.result); if(!Array.isArray(arr)) throw new Error("bad"); storeBills(arr); renderBills(); announce("Copia de seguridad restaurada. Su lista de facturas ahora coincide con el archivo."); }catch(e){ announce("Ese archivo no pudo leerse como una copia de seguridad de facturas de DueEasy."); } input.value=""; };
  r.readAsText(f);
}
function eraseBills(){
  if(confirm("¿Borrar las facturas guardadas de este navegador? Esto no se puede deshacer. Conviene descargar primero una copia de seguridad si es posible que se necesiten de nuevo.")){ storeBills([]); renderBills(); }
}
function shareSite(btn){
  countEvent("share-site");
  var data={title:'DueEasy',text:'Herramientas gratuitas para revisar una factura médica antes de pagarla. Funciona en su dispositivo, no se sube nada.',url:'https://dueeasy.com/es.html?src=share-site'};
  if(navigator.share){navigator.share(data).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(data.text+' '+data.url).then(function(){var o=btn.textContent;btn.textContent='Enlace copiado';setTimeout(function(){btn.textContent=o;},1800);});}
}
var __outcomeRange='';
var OUTCOME_SHARE={none:'Estoy revisando una factura médica con una herramienta gratuita que funciona en mi dispositivo. Nada de lo que escribo se sube.',
under100:'Mi factura médica bajó menos de $100 después de revisarla con una herramienta gratuita. Funciona en su dispositivo, no se sube nada.',
'100-500':'Mi factura médica bajó entre $100 y $500 después de revisarla con una herramienta gratuita. Funciona en su dispositivo, no se sube nada.',
'500-2000':'Mi factura médica bajó entre $500 y $2,000 después de revisarla con una herramienta gratuita. Funciona en su dispositivo, no se sube nada.',
over2000:'Mi factura médica bajó más de $2,000 después de revisarla con una herramienta gratuita. Funciona en su dispositivo, no se sube nada.'};
function shareOutcome(){
  countEvent("share-outcome");
  var t=OUTCOME_SHARE[__outcomeRange]||OUTCOME_SHARE.none;
  if(navigator.share){navigator.share({title:'DueEasy',text:t,url:'https://dueeasy.com/es.html?src=share-outcome'}).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(t+' https://dueeasy.com/es.html?src=share-outcome');var b=document.getElementById('outcome-share');b.textContent='Texto del resultado copiado';setTimeout(function(){b.textContent='Compartir su resultado (sin detalles, solo el rango)';},1800);}
}
function reportOutcome(kind,btn){
  announce("Gracias. Su respuesta se contó de forma anónima.");
  countEvent("outcome-"+kind);
  var row=document.getElementById("outcome-row");
  if(row){ row.querySelectorAll("button").forEach(function(b){ b.disabled=true; }); }
  var t=document.getElementById("outcome-thanks");
  if(t) t.textContent="Gracias. Se contó de forma anónima. No se envió nada sobre su factura.";
  __outcomeRange=kind;
  var sb=document.getElementById("outcome-share"); if(sb) sb.style.display="inline-block";
}
function renderBills(){
  var b=loadBills(); var list=document.getElementById("bills-list"); var sum=document.getElementById("bills-summary");
  var activeId=null, activeKind=null;
  var ae=document.activeElement;
  if(ae&&list.contains(ae)){ var card=ae.closest("[data-bill-id]"); if(card){ activeId=card.getAttribute("data-bill-id"); activeKind=(ae.tagName==="SELECT")?"select":"button"; } }
  if(!b.length){ list.innerHTML='<div class="emptybox"><b>Aún no hay facturas guardadas</b><br><span class="small">Las facturas que se agreguen aparecerán aquí con sus fechas límite. Conviene agregar la primera arriba.</span></div>'; sum.style.display="none"; return; }
  b=b.slice().sort(function(x,y){ var xd=x.status.indexOf("Done:")===0, yd=y.status.indexOf("Done:")===0; if(xd!==yd) return xd?1:-1; if(x.deadline&&y.deadline) return x.deadline<y.deadline?-1:1; if(x.deadline) return -1; if(y.deadline) return 1; return 0; });
  var open=0, openCount=0;
  var html="";
  b.forEach(function(x){
    var done=x.status.indexOf("Done:")===0;
    if(!done){ open+=Number(x.amount||0); openCount++; }
    var opts=BILL_STATUSES.map(function(st){ return '<option'+(st===x.status?' selected':'')+'>'+st+'</option>'; }).join("");
    html+='<div class="card" data-bill-id="'+x.id+'" style="box-shadow:none;margin:10px 0;padding:14px 16px">'
      +'<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><b style="font-size:17px">'+x.provider+'</b><span style="font-size:20px;font-weight:800">'+money(x.amount)+'</span></div>'
      +(x.deadline?(function(){ var days=Math.round((new Date(x.deadline+"T12:00:00")-new Date(new Date().setHours(0,0,0,0)))/86400000); var chip=days<0?"background:#f6c9c0;color:#7a1f14":days<=14?"background:#ffe1a8;color:#5e3d05":"background:#fff6e6;color:#5e3d05"; var left=days<0?Math.abs(days)+" día"+(days===-1?"":"s")+" atrás":days===0?"hoy":days===1?"Queda 1 día":days+" días restantes"; return '<div class="small" style="margin-top:4px">Fecha límite a vigilar: <span style="'+chip+';padding:2px 8px;border-radius:6px;font-weight:700">'+fmtDate(x.deadline)+' ('+left+')</span></div>'; })():'')
      +(x.note?'<div class="small">'+x.note+'</div>':'')
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center"><label class="sr-only" for="bill-status-'+x.id+'">Estado de '+x.provider+'</label><select id="bill-status-'+x.id+'" onchange="setBillStatus('+x.id+', this.value)">'+opts+'</select>'
      +'<button type="button" class="ghost" aria-label="Eliminar '+x.provider+', '+money(x.amount)+'" onclick="deleteBill('+x.id+')">Eliminar</button></div></div>';
  });
  list.innerHTML=html;
  if(activeId){
    var repl=list.querySelector('[data-bill-id="'+activeId+'"] '+(activeKind==="select"?"select":"button"));
    if(repl) repl.focus();
    else if(activeKind==="button"){ sum.setAttribute("tabindex","-1"); sum.focus(); }
  }
  sum.style.display="block";
  sum.innerHTML="<b>"+b.length+" factura"+(b.length===1?"":"s")+" en el registro.</b> Aún abiertas: "+openCount+" por un total de "+money(open)+".";
}
if(document.getElementById('bills-list')){ renderBills(); }
prefillIdentity();
function saveLocal(){
  var data={}; FIELDS.forEach(function(id){ data[id]=val(id); });
  try{ localStorage.setItem("byp-appeal",JSON.stringify(data)); announce("Guardado en este navegador, solo en este dispositivo."); }catch(e){ announce("No es posible guardar en este navegador."); }
}
function clearLocal(){
  try{ ["byp-appeal","dueeasyIdentity","dueeasyBillsV1","dueeasyDeadlinesV1","dueeasyMatchRows","dueeasyGfeRows","dueeasyGfeMain","dueeasyPath","dueeasyMedMode"].forEach(function(k){ localStorage.removeItem(k); }); PACKET_DEADLINES={}; window.__lastDeadline=null; }catch(e){}
  try{ renderBills(); }catch(e){}
  try{ renderHomeBase(); }catch(e){}
  FIELDS.forEach(function(id){ document.getElementById(id).value=""; });
  document.getElementById("letter").textContent="Su carta aparecerá aquí.";
  document.getElementById("checklist").textContent="Su lista aparecerá aquí después de armar su paquete.";
  announce("Erased.");
}
function loadSample(){
  SAMPLE_DEMO=true;
  document.getElementById("f-name").value="Jordan Smith";
  document.getElementById("f-insurer").value="Blue Cross";
  document.getElementById("f-member").value="TEST123";
  document.getElementById("f-claim").value="CLM998877";
  document.getElementById("f-provider").value="St. Augustine Imaging";
  document.getElementById("f-service").value="Resonancia magnética de la parte baja de la espalda";
  document.getElementById("f-dos").value="2026-09-20";
  document.getElementById("f-denial-date").value="2026-10-01";
  document.getElementById("f-plan").value="private";
  document.getElementById("f-reason").value="mednec";
  document.getElementById("f-facts").value="Primero hice 8 semanas de terapia física y mi dolor empeoró. Mi médico lo dejó anotado en mi expediente.";
  document.getElementById("f-deadline").value="";
  buildLetter();
  SAMPLE_DEMO=false;
  document.getElementById("appeal").scrollIntoView({behavior:"smooth"});
}

function money(n){ return "$"+Number(n||0).toLocaleString("es-US",{minimumFractionDigits:2,maximumFractionDigits:2}); }

function addMatchRow(data){
  data=data||{};
  var wrap=document.getElementById("match-rows");
  var row=document.createElement("div"); row.className="mrow";
  var rn=(window.__mrowSeq=(window.__mrowSeq||0)+1);
  row.setAttribute("role","group"); row.setAttribute("aria-label","Línea de la factura "+rn);
  row.innerHTML=
    "<div><label for='match-"+rn+"-code'>Código</label><input id='match-"+rn+"-code' class='m-code' inputmode='numeric' enterkeyhint='next' placeholder='70551' value='"+(data.code||"")+"'></div>"+
    "<div><label for='match-"+rn+"-desc'>Qué dice la línea</label><input id='match-"+rn+"-desc' class='m-desc' enterkeyhint='next' placeholder='Resonancia cerebral' value='"+(data.desc||"")+"'></div>"+
    "<div><label for='match-"+rn+"-date'>Fecha</label><input id='match-"+rn+"-date' class='m-date' type='date' enterkeyhint='next' value='"+(data.date||"")+"'></div>"+
    "<div><label for='match-"+rn+"-billed'>Facturado ($)</label><input id='match-"+rn+"-billed' class='m-billed' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01' value='"+(data.billed||"")+"'></div>"+
    "<div><label for='match-"+rn+"-eob'>EOB: lo que debe ($)</label><input id='match-"+rn+"-eob' class='m-eob' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01' value='"+(data.eob||"")+"'></div>"+
    "<div><label for='match-"+rn+"-bill'>Factura: lo que debe ($)</label><input id='match-"+rn+"-bill' class='m-bill' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01' value='"+(data.bill||"")+"'></div>"+
    "<button type='button' class='rm' aria-label='Quitar línea de factura "+rn+"' onclick='this.parentElement.remove()'>Quitar</button>";
  wrap.appendChild(row);
}

function loadMatchSample(){
  document.getElementById("match-rows").innerHTML="";
  addMatchRow({code:"70551",desc:"Resonancia magnética del cerebro sin contraste",date:"2026-09-20",billed:"2400",eob:"450",bill:"450"});
  addMatchRow({code:"70551",desc:"Resonancia magnética del cerebro sin contraste",date:"2026-09-20",billed:"2400",eob:"0",bill:"2400"});
  addMatchRow({code:"80053",desc:"Análisis de sangre",date:"2026-09-20",billed:"310",eob:"42",bill:"95"});
}

function runMatcher(){
  var rows=document.querySelectorAll("#match-rows .mrow");
  var box=document.getElementById("match-result");
  var script=document.getElementById("match-script");
  if(rows.length===0){ box.className="result warn show"; box.innerHTML="<b>Todavía no hay líneas.</b> Agregar al menos una línea de la factura, o cargar las líneas de ejemplo."; return; }
  var seen={}, flags=[], totBilled=0, totEOB=0, totBill=0, problems=0, skipped=0;
  rows.forEach(function(r,i){
    var code=r.querySelector(".m-code").value.trim();
    var desc=r.querySelector(".m-desc").value.trim()||"línea "+(i+1);
    var date=r.querySelector(".m-date").value;
    var billed=parseFloat(r.querySelector(".m-billed").value)||0;
    var eob=parseFloat(r.querySelector(".m-eob").value)||0;
    var bill=parseFloat(r.querySelector(".m-bill").value)||0;
    if(!r.querySelector(".m-billed").value && !r.querySelector(".m-eob").value && !r.querySelector(".m-bill").value){ skipped++; return; }
    totBilled+=billed; totEOB+=eob; totBill+=bill;
    var key=(code+"|"+date+"|"+billed).toLowerCase();
    if(code && seen[key]){ flags.push("<li><b>Posible duplicado en la línea "+(i+1)+":</b> código "+code+" on "+(date||"la misma fecha")+" con un cargo de "+money(billed)+" coincide con la línea "+seen[key]+". Pedir a la oficina de facturación que compruebe que ambos servicios se prestaron, o que quite una de las líneas.</li>"); problems++; }
    else if(code){ seen[key]=i+1; }
    if(bill>eob){ flags.push("<li><b>Línea "+(i+1)+" ("+desc+") pide más de lo que indica el EOB:</b> la factura dice que debe "+money(bill)+", el EOB dice "+money(eob)+". Diferencia: "+money(bill-eob)+". El monto del EOB es lo que debería deber por un reclamo dentro de la red.</li>"); problems++; }
    if(billed>0 && eob===0 && bill===0){ flags.push("<li><b>Línea "+(i+1)+" ("+desc+") está cubierto por completo en el EOB.</b> Bien, no debe nada. Guardar el EOB por si una factura posterior lo cobra.</li>"); }
  });
  var diff=totBill-totEOB;
  var html=(totBill>totEOB?"<span class='result-tag'>Todavía no pagar la diferencia</span><strong class='result-figure'>"+money(totBill-totEOB)+" de diferencia</strong>":"<span class='result-tag'>Totales</span>")+"<b>Totales:</b> facturado "+money(totBilled)+". Su EOB dice que debe "+money(totEOB)+" en total. La factura le pide "+money(totBill)+".";
  if(skipped>0){ html+="<br><b>"+skipped+" línea en blanco"+(skipped===1?" quedó":" quedaron")+" fuera.</b> Agregar los montos de esas líneas y ejecutar la comparación de nuevo para incluirlas."; }
  announce("Comparación terminada. La factura pide "+money(totBill)+" frente a "+money(totEOB)+" en el EOB.");
  if(diff>0){ html+="<br><b>Diferencia a disputar antes de pagar: "+money(diff)+".</b>"; }
  if(flags.length){ html+="<ul>"+flags.join("")+"</ul>"; }
  else { html+="<br>No se encontraron líneas duplicadas ni diferencias entre la factura y el EOB en lo que se ingresó. Es una buena señal, no una garantía. Revisar las líneas y compararlas con la atención que realmente se recibió."; }
  box.className="result "+(problems>0?"warn":"good")+" show"; box.innerHTML=html;
  var nm=val("f-name")||"un paciente";
  var lines=[];
  lines.push("Guion de llamada, oficina de facturación del proveedor:");
  lines.push("");
  lines.push("\"Hola, mi nombre es "+nm+". Llamo por mi factura antes de pagarla. La comparé línea por línea con mi Explicación de Beneficios (EOB).");
  if(diff>0){ lines.push("Su factura dice que debo "+money(totBill)+", pero mi EOB dice que mi responsabilidad como paciente es "+money(totEOB)+". Es una diferencia de "+money(diff)+"."); }
  if(problems>0){ lines.push("También encontré "+problems+" problema de línea"+(problems===1?"":"s")+", incluyendo posibles líneas duplicadas o que no coinciden. Puedo leerle las líneas exactas."); }
  lines.push("Por favor, corregir la factura para que coincida con el EOB y enviarme una factura detallada actualizada. Por favor, también anotar la cuenta para que no pase a cobros mientras esto se corrige, y darme un número de referencia de esta llamada. Gracias.\"");
  lines.push("");
  lines.push("Anotar: el nombre de la persona con quien se habló, la fecha y la hora, el número de referencia, y lo que prometió, con fecha.");
  script.textContent=lines.join("\n");
}

function copyScript(){
  var t=document.getElementById("match-script").textContent;
  if(navigator.clipboard){ navigator.clipboard.writeText(t).then(function(){ announce("Guion copiado al portapapeles."); }); }
  else { announce("La copia no está disponible en este navegador. Seleccionar el texto del guion y copiarlo manualmente."); }
}

function gfeLetter(prov, est, bill, bd, deadline, expired){
  var L=["NOTICE OF INTENT TO DISPUTE A GOOD FAITH ESTIMATE BILL","",
  "To: "+prov+" (billing department)","",
  "Important: this letter does not file the dispute. The federal dispute is filed only through HHS, at the No Surprises Help Desk (1-800-985-3059) or cms.gov/nosurprises, and mailing this letter does not stop the 120 day clock. Filing carries a $25 federal fee, credited against what I owe if the decision lowers my bill.","",
  "I am an uninsured (or self pay) patient. Before my care I received a written Good Faith Estimate of "+money(est)+" from "+prov+". My final bill is "+money(bill)+", which is "+money(bill-est)+" above the estimate, more than the $400 threshold in the federal Good Faith Estimate rules (45 CFR 149.610; dispute process at 45 CFR 149.620).",
  "",
  "First bill date: "+(bd||"[date]")+". My 120 day filing deadline is "+(deadline||"[120 days from the first bill]")+".",
  "",
  "I am asking "+prov+" to honor the estimate or explain the difference in writing, line by line. If we cannot resolve this, I will initiate the federal patient provider dispute process through the No Surprises Help Desk (1-800-985-3059) and cms.gov/nosurprises.",
  "",
  "While a dispute is open, collections and late fees on the disputed amount must pause. Please confirm in writing that they have.",
  "",
  "Documents I hold: the written Good Faith Estimate, the itemized final bill, and the first bill showing the date above.",
  "",
  "Name: "+(document.getElementById("g-name").value||"______________________")+"   Account: "+(document.getElementById("g-account").value||"______________________")+"   Date: ____________"];
  if(expired){ L.splice(1,0,"NOTE: the federal 120 day deadline for this bill has passed. This letter is for negotiating directly with the provider, not for opening a federal dispute.",""); }
  return L.join("\n");
}
function addGFERow(){
  var wrap=document.getElementById("gfe-extra");
  var n=wrap.querySelectorAll(".gx-row").length+2;
  var seq=(window.__gxSeq=(window.__gxSeq||1)+1);
  var d=document.createElement("div");
  d.className="grid gx-row";
  d.setAttribute("role","group"); d.setAttribute("aria-label","Proveedor "+n);
  d.innerHTML="<div><label for='gx-"+seq+"-provider'>Proveedor "+n+"</label><input id='gx-"+seq+"-provider' class='gx-provider' enterkeyhint='next' placeholder='Ejemplo: Grupo de anestesia'></div><div><label for='gx-"+seq+"-est'>Su estimado ($)</label><input id='gx-"+seq+"-est' class='gx-est' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01'></div><div><label for='gx-"+seq+"-bill'>Su factura final ($)</label><input id='gx-"+seq+"-bill' class='gx-bill' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01'></div><div><label for='gx-"+seq+"-date'>Fecha de su primera factura</label><input id='gx-"+seq+"-date' class='gx-date' type='date' enterkeyhint='next'></div>";
  d.innerHTML+="<div><label>&nbsp;</label><button type='button' class='ghost' aria-label='Quitar al proveedor "+n+" factura' onclick='this.parentNode.parentNode.remove()'>Quitar esta factura</button></div>";
  wrap.appendChild(d);
}
function runGFE(){
  saveIdentity("g-name","g-provider");
  var est=parseFloat(val("g-estimate")), bill=parseFloat(val("g-bill")), bd=val("g-billdate"), prov=val("g-provider")||"el proveedor";
  var box=document.getElementById("gfe-result");
  var outEl=document.getElementById("gfe-out"); outEl.value="";
  if(isNaN(est)||isNaN(bill)){
    if(isNaN(est)) flagError("g-estimate","Revisión del estimado no ejecutada. Ingresar primero el monto del estimado.");
    else flagError("g-bill","Revisión del estimado no ejecutada. Ingresar el monto de la factura final.");
    box.className="result warn show"; box.innerHTML="<b>Ingresar ambos montos</b> para poder revisar la diferencia."; return; }
  var rows=[{prov:prov, est:est, bill:bill, date:bd}];
  var incomplete=false;
  document.querySelectorAll(".gx-row").forEach(function(r){
    var e=parseFloat(r.querySelector(".gx-est").value), b=parseFloat(r.querySelector(".gx-bill").value), pv=r.querySelector(".gx-provider").value||"otro proveedor", dt=r.querySelector(".gx-date").value;
    if(!isNaN(e)&&!isNaN(b)) rows.push({prov:pv, est:e, bill:b, date:dt});
    else if(!isNaN(e)||!isNaN(b)) incomplete=true;
  });
  var today=new Date(); today.setHours(12,0,0,0);
  rows.forEach(function(r){
    r.gap=r.bill-r.est; r.deadline=""; r.expired=false;
    if(r.date){ var d=new Date(r.date+"T12:00:00"); d.setDate(d.getDate()+120); r.deadline=d.toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"}); r.expired=d<today; if(r.gap>=400 && !r.expired) setDeadline(d,"Fecha límite de la disputa de la Estimación de Buena Fe: "+r.prov); }
  });
  var lines=rows.map(function(r){
    var t="<b>"+r.prov+": diferencia "+money(r.gap)+"</b>, "+(r.gap>=400?"supera el límite de $400.":"está por debajo del límite de $400, por lo que la disputa federal por lo general no aplica a esta factura.");
    if(r.gap>=400 && r.deadline) t+= r.expired? " Su fecha límite de 120 días fue <b>"+r.deadline+"</b>, y ya pasó. El plazo federal está cerrado para esta factura, así que las opciones que quedan son negociar directamente con el proveedor y presentar una queja ante la oficina estatal de protección al consumidor." : " Su fecha límite de 120 días: <b>"+r.deadline+"</b>.";
    return t;
  });
  if(incomplete) lines.push("<b>Una fila de proveedor agregada estaba incompleta y no se revisó.</b> Completar ambos montos de ese proveedor, o dejar la fila entera en blanco.");
  var winners=rows.filter(function(r){ return r.gap>=400; });
  if(!winners.length){
    box.className="result info show";
    box.innerHTML="<span class='result-tag'>Por debajo del límite de disputa</span>"+lines.join("<br>")+"<br>De todos modos se puede pedir a cada proveedor que explique cada línea por encima del estimado y solicitar un descuento por dificultad económica o por pago rápido. Si cree que una factura se revisó mal, la Línea de Ayuda de No Surprises, 1-800-985-3059, puede repasar las reglas (45 CFR 149.610 y 149.620) con usted.";
    return;
  }
  var letters=winners.map(function(r){ return gfeLetter(r.prov, r.est, r.bill, r.date, r.deadline, r.expired); });
  outEl.value=letters.join(String.fromCharCode(10)+String.fromCharCode(10)+"----- SIGUIENTE PROVEEDOR -----"+String.fromCharCode(10)+String.fromCharCode(10));
  box.className="result good show";
  winners.forEach(function(r){ if(!r.date){ lines.push("<b>No se calculó fecha límite para "+r.prov+":</b> no se ingresó la fecha de la primera factura. El plazo de 120 días corre desde la fecha de esa factura, así que ingresarla arriba y ejecutar la revisión de nuevo para obtener la fecha límite."); } });
  box.innerHTML="<span class='result-tag'>Por encima del límite de disputa de $400</span>"+lines.join("<br>")+"<br><br>Pasos siguientes: 1. Llamar a la oficina de facturación y pedir que respeten el estimado o expliquen la diferencia por escrito. 2. Si no lo corrigen, presentar la disputa federal entre paciente y proveedor a través de HHS: <a class='nextstep' href='https://www.cms.gov/nosurprises/consumers' target='_blank' rel='noopener'>Ir a la página de disputas de HHS<span class='sr-only'> (se abre en una pestaña nueva)</span></a>. La presentación abre un caso con HHS, no con el proveedor. En esa página, elegir la opción de disputa para pacientes sin seguro o que pagan por su cuenta. ¿Prefiere el teléfono? La Línea de Ayuda de No Surprises, 1-800-985-3059, puede abrirla con usted. Enviar la carta de abajo por correo no presenta nada y no detiene el plazo. 3. Abajo se prepara una carta por cada proveedor que supera el límite, cada una con su propia fecha y fecha límite, lista para copiar. Guardar juntos la Estimación de Buena Fe, la factura detallada y la fecha de la primera factura. La presentación cuesta un cargo federal de $25. CMS lo llama no reembolsable, pero si la decisión reduce su factura, los $25 se descuentan de lo que debe, así que los recupera como crédito. Los cobros y los cargos por pago tardío sobre el monto disputado deben pausarse mientras la disputa está abierta. Las reglas: Estimados de Buena Fe en 45 CFR 149.610, el proceso de disputa en 45 CFR 149.620.";
}

function packetPart(title, text){
  if(!text) return "";
  var t=String(text).trim();
  if(!t) return "";
  var placeholders=["Su carta aparecerá aquí.","Su guion de llamada aparecerá aquí después de revisar la factura.","Su carta de solicitud aparecerá aquí.","Su guion de llamada aparecerá aquí.","Su resumen de disputa aparecerá aquí después de ejecutar la revisión.","Sus números y su guion de llamada aparecerán aquí."];
  for(var i=0;i<placeholders.length;i++){ if(t===placeholders[i]) return ""; }
  return "<h2>"+title+"</h2><pre>"+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</pre>";
}
function buildPacket(){
  var parts=[];
  if(QUICK_VERDICT){ parts.push(packetPart("Veredicto de la revisión rápida", QUICK_VERDICT)); }
  var dl=document.getElementById("deadline-result");
  if(dl && dl.className.indexOf("show")>=0){ parts.push(packetPart("Fecha límite de apelación", dl.innerText)); }
  parts.push(packetPart("Carta de apelación", letterText()));
  var cl=document.getElementById("checklist");
  if(cl && cl.innerText && cl.innerText.indexOf("will appear here")<0){ parts.push(packetPart("Lista de documentos: enviar estos con la apelación", cl.innerText)); }
  var mr=document.getElementById("match-result");
  if(mr && mr.className.indexOf("show")>=0){ parts.push(packetPart("Resultados de la comparación factura y EOB", mr.innerText)); }
  parts.push(packetPart("Guión de llamada al proveedor (comparación de factura)", document.getElementById("match-script").textContent));
  parts.push(packetPart("Resumen de disputa de la revisión de errores", document.getElementById("scan-out").textContent));
  parts.push(packetPart("Cuánto debe pagar: números y guión de llamada", document.getElementById("pay-out").textContent));
  var gf=document.getElementById("gfe-result");
  if(gf && gf.className.indexOf("show")>=0){ parts.push(packetPart("Revisión de la Estimación de Buena Fe", gf.innerText)); }
  var go=document.getElementById("gfe-out"); if(go && go.value){ parts.push(packetPart("Carta de disputa de la Estimación de Buena Fe", go.value)); }
  var gfcItems=[]; ["gfc-1","gfc-2","gfc-3","gfc-4"].forEach(function(id){ var c=document.getElementById(id); if(c&&c.checked) gfcItems.push("[x] "+c.parentNode.textContent.trim()); });
  if(gfcItems.length){ parts.push(packetPart("Lista de la disputa de la Estimación: lo que confirmó tener", gfcItems.join("\n"))); }
  var xr=document.getElementById("x-result");
  if(xr && xr.className.indexOf("show")>=0){ parts.push(packetPart("Fecha límite de revisión externa", xr.innerText)); }
  parts.push(packetPart("Carta de solicitud de factura detallada", document.getElementById("itemized-out").textContent));
  parts.push(packetPart("Guión de llamada de negociación", document.getElementById("negotiation-out").textContent));
  var bills=loadBills();
  if(bills.length){
    var bl=bills.map(function(x){ return (x.provider||"[Provider]")+" - "+money(x.amount)+" - "+x.status+(x.deadline?(" - deadline "+fmtDate(x.deadline)):"")+(x.note?(" - "+x.note):""); });
    parts.push(packetPart("Mis facturas registradas", bl.join("\n")));
  }
  parts=parts.filter(function(p){ return p!==""; });
  var box=document.getElementById("packet-result");
  if(!parts.length){
    box.className="result warn show";
    box.innerHTML="<b>Nothing to pack yet.</b> Run at least one check first: the 60 second check at the top is the fastest. The sample case counts too, tap Load the sample case in Step 3 and then build the packet.";
    return;
  }
  countEvent("action-packet");
  var today=new Date().toLocaleDateString("es-US",{year:"numeric",month:"long",day:"numeric"});
  var dlEntries=Object.keys(PACKET_DEADLINES).map(function(k){ return {label:k, iso:PACKET_DEADLINES[k].iso, text:PACKET_DEADLINES[k].text}; }).filter(function(e){ return e.iso; }).sort(function(a,b){ return a.iso<b.iso?-1:1; });
  var dlBox=dlEntries.length?("<div class='deadlines'><h2>Sus fechas límite</h2>"+dlEntries.map(function(e){ return "<p style='margin:4px 0'><b>"+e.label+":</b> "+e.text+"</p>"; }).join("")+"<p class='small'>Estimaciones según las fechas que ingresó. Sus cartas y los documentos de su plan controlan.</p></div>"):"";
  var doc="<!DOCTYPE html><html lang='es'><head><meta charset='utf-8'><title>Paquete de Acción DueEasy</title><style>body{font-family:Georgia,serif;max-width:720px;margin:32px auto;padding:0 20px;color:#1c2b33;line-height:1.55}h1{font-size:26px}h2{font-size:18px;margin-top:28px;border-bottom:1.5px solid #0a5e5d;padding-bottom:4px}pre{white-space:pre-wrap;font-family:inherit;font-size:16px}.small{color:#5a6d76;font-size:13px}.banner{background:#063f3e;color:#fff;padding:18px 22px;border-radius:10px;margin-bottom:18px}.banner h1{margin:0;color:#fff}.banner p{margin:4px 0 0;color:#cfe8e4}.deadlines{border:2px solid #0a5e5d;border-radius:10px;padding:12px 18px;margin:0 0 18px}.deadlines h2{border:none;margin:0 0 6px}.referral{page-break-before:always;border:2px solid #0a5e5d;border-radius:10px;padding:22px;margin-top:30px}</style></head><body>"
    +"<div class='banner'><h1>Paquete de Acción DueEasy</h1><p>Revisiones, cartas y fechas límite gratuitas de dueeasy.com</p></div>"+dlBox+"<p class='small'>Creado el "+today+" en dueeasy.com. Información general solamente, no es asesoría legal, médica ni financiera. Su carta de negación y los documentos de su plan controlan sus derechos y fechas límite exactos. Guarde una copia de todo lo que envíe, y envíe las apelaciones de una forma que le dé prueba de entrega.</p>"
    +parts.join("")
    +"<h2>Antes de enviar cualquier cosa</h2><p>[ ] Guarde una copia de todo lo que envíe.<br>[ ] Envíe las apelaciones de una forma que le dé prueba de entrega.<br>[ ] Ponga cada fecha límite en su calendario, o descargue los archivos de recordatorio de las herramientas.<br>[ ] Anote cada llamada: fecha, nombre y lo que le prometieron.</p>"
    +"<div class='referral'><h2 style='border:none;margin-top:0'>¿Conoce a alguien más peleando una factura médica?</h2><p>DueEasy es gratis, no necesita cuenta y nunca ve la factura: cada revisión funciona en el navegador del visitante. Envíele la dirección de abajo, o entréguele esta página.</p><p style='font-size:24px;font-weight:bold;color:#0a5e5d'>dueeasy.com</p><img src='https://dueeasy.com/qr-packet.png' alt='Código QR que abre dueeasy.com' width='120' height='120'></div>"
    +"</body></html>";
  if(window.MED_ON){ doc=doc.replace(/\bEOB\b/g,"Medicare Summary Notice"); }
  var w=window.open("","_blank");
  if(!w){
    var blob=new Blob([doc],{type:"text/html"});
    saveBlob(blob,"dueeasy-action-packet.html"); announce("Your action packet is saved as one printable file.");
    box.className="result info show"; box.innerHTML="<b>Your browser blocked the print window,</b> so the packet was downloaded as a file instead. Open it and print, or save it as a PDF from the print screen.";
    return;
  }
  announce("Your action packet opened in a new tab. Print it, or save it as a PDF from the print dialog.");
  w.document.open(); w.document.write(doc); w.document.close();
  w.focus();
  setTimeout(function(){ try{ w.print(); }catch(e){} }, 350);
  box.className="result good show"; box.innerHTML="<b>Your packet opened in a new tab.</b> Print it, or choose Save as PDF in the print screen to keep a copy.";
}
function downloadICS(){
  var keys=Object.keys(PACKET_DEADLINES);
  var box=document.getElementById("packet-result");
  var billDls=[]; try{ billDls=loadBills().filter(function(b){ return b.deadline; }); }catch(e){}
  if(!keys.length && !billDls.length){
    box.className="result warn show";
    box.innerHTML="<b>No se encontró ninguna fecha límite.</b> Las fechas límite vienen del Paso 3 (apelación), el revisor de la Estimación de Buena Fe, el Paso 6 (revisión externa), o cualquier fecha límite guardada en el registro de Mis Facturas. Agregar o calcular una, y luego descargar el recordatorio.";
    return;
  }
  function dstr(iso, addDays){ var d=new Date(iso+"T12:00:00"); d.setDate(d.getDate()+(addDays||0)); return toISODate(d).replace(/-/g,""); }
  var evs=keys.map(function(k, i){
    var dl=PACKET_DEADLINES[k];
    return ["BEGIN:VEVENT","UID:dueeasy-"+dl.iso+"-"+i+"@dueeasy.com","DTSTAMP:"+dstr(toISODate(new Date())),"DTSTART;VALUE=DATE:"+dstr(dl.iso),"DTEND;VALUE=DATE:"+dstr(dl.iso,1),
      "SUMMARY:DueEasy fecha límite: "+k,
      "DESCRIPTION:Fecha límite calculada en dueeasy.com: "+dl.text+" ("+k+"). Su carta de denegación y los documentos de su plan controlan su fecha límite objetivo. Verificar antes de confiar en esta fecha.",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P7D","DESCRIPTION:Falta una semana para su fecha límite de DueEasy: "+k,"END:VALARM",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P1D","DESCRIPTION:Mañana es su fecha límite de DueEasy: "+k,"END:VALARM",
      "END:VEVENT"].join("\r\n");
  });
  billDls.forEach(function(b, j){
    var iso=b.deadline;
    evs.push(["BEGIN:VEVENT","UID:dueeasy-bill-"+iso+"-"+j+"@dueeasy.com","DTSTAMP:"+dstr(toISODate(new Date())),"DTSTART;VALUE=DATE:"+dstr(iso),"DTEND;VALUE=DATE:"+dstr(iso,1),
      "SUMMARY:DueEasy fecha límite de factura: "+(b.provider||"provider"),
      "DESCRIPTION:Fecha límite guardada en el registro de facturas de DueEasy para "+(b.provider||"un proveedor")+". Sus documentos controlan su fecha límite objetivo. Verificar antes de confiar en esta fecha.",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P7D","DESCRIPTION:Falta una semana para la fecha límite de su factura: "+(b.provider||"provider"),"END:VALARM",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P1D","DESCRIPTION:Mañana es la fecha límite de su factura: "+(b.provider||"provider"),"END:VALARM",
      "END:VEVENT"].join("\r\n"));
  });
  var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//DueEasy//Deadline Reminder//EN"].concat(evs).concat(["END:VCALENDAR"]).join("\r\n");
  var blob=new Blob([ics],{type:"text/calendar"});
  saveBlob(blob,"dueeasy-deadlines.ics");
  box.className="result good show"; box.innerHTML="<b>Recordatorio de fechas límite descargado.</b> Importar el archivo en su aplicación de calendario y cada fecha límite aparecerá como un evento de todo el día con recordatorios 7 días y 1 día antes.";
}

(function load(){
  var raw=null; try{ raw=localStorage.getItem("byp-appeal"); }catch(e){}
  if(!raw) return;
  var data=JSON.parse(raw);
  FIELDS.forEach(function(id){ if(data[id]) document.getElementById(id).value=data[id]; });
})();
function readRows(sel, fields){
  return Array.prototype.map.call(document.querySelectorAll(sel), function(row){
    var o={}; fields.forEach(function(f){ var el=row.querySelector("."+f); o[f.replace(/^[a-z]+-/,"")]=el?el.value:""; }); return o;
  }).filter(function(o){ return Object.keys(o).some(function(k){ return o[k]; }); });
}
function saveToolRows(){
  try{
    var m=readRows("#match-rows .mrow", ["m-code","m-desc","m-date","m-billed","m-eob","m-bill"]);
    if(m.length) localStorage.setItem("dueeasyMatchRows", JSON.stringify(m)); else localStorage.removeItem("dueeasyMatchRows");
    var g=readRows("#gfe-extra .gx-row", ["gx-provider","gx-est","gx-bill","gx-date"]);
    if(g.length) localStorage.setItem("dueeasyGfeRows", JSON.stringify(g)); else localStorage.removeItem("dueeasyGfeRows");
    var main={provider:val("g-provider"), est:val("g-estimate"), bill:val("g-bill"), date:val("g-billdate")};
    if(main.est||main.bill||main.date) localStorage.setItem("dueeasyGfeMain", JSON.stringify(main)); else localStorage.removeItem("dueeasyGfeMain");
  }catch(e){}
}
document.addEventListener("input", function(e){ if(e.target.closest&&e.target.closest("#match-rows, #gfe")) saveToolRows(); });
try{
  var __mr=JSON.parse(localStorage.getItem("dueeasyMatchRows")||"[]");
  if(__mr.length){ document.getElementById("match-rows").innerHTML=""; __mr.forEach(function(r){ addMatchRow({code:r.code,desc:r.desc,date:r.date,billed:r.billed,eob:r.eob,bill:r.bill}); }); }
}catch(e){}
if(document.querySelectorAll("#match-rows .mrow").length===0){ addMatchRow(); }
try{
  var __gm=JSON.parse(localStorage.getItem("dueeasyGfeMain")||"null");
  if(__gm){ var s1=document.getElementById("g-estimate"), s2=document.getElementById("g-bill"), s3=document.getElementById("g-billdate"); if(s1&&__gm.est) s1.value=__gm.est; if(s2&&__gm.bill) s2.value=__gm.bill; if(s3&&__gm.date) s3.value=__gm.date; }
  var __gr=JSON.parse(localStorage.getItem("dueeasyGfeRows")||"[]");
  if(__gr.length){ document.getElementById("gfe-extra").innerHTML=""; __gr.forEach(function(r){ addGFERow(); var rows=document.querySelectorAll("#gfe-extra .gx-row"); var row=rows[rows.length-1]; if(row){ var p=row.querySelector(".gx-provider"), es=row.querySelector(".gx-est"), bi=row.querySelector(".gx-bill"), da=row.querySelector(".gx-date"); if(p) p.value=r.provider||""; if(es) es.value=r.est||""; if(bi) bi.value=r.bill||""; if(da) da.value=r.date||""; } }); }
}catch(e){}

var MED_ON=false, medOriginals=[];
function medSwapIn(root){
  var walker=document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode:function(n){ if(!n.nodeValue||n.nodeValue.indexOf("EOB")===-1) return NodeFilter.FILTER_REJECT; var p=n.parentNode; if(!p||/SCRIPT|STYLE/.test(p.tagName)) return NodeFilter.FILTER_REJECT; return NodeFilter.FILTER_ACCEPT; }});
  var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function(n){ medOriginals.push({n:n,v:n.nodeValue}); n.nodeValue=n.nodeValue.replace(/\bEOB\b/g,"Medicare Summary Notice"); });
  if(root.querySelectorAll){ root.querySelectorAll("textarea").forEach(function(t){ if(t.value&&t.value.indexOf("EOB")>=0){ medOriginals.push({t:t,v:t.value}); t.value=t.value.replace(/\bEOB\b/g,"Medicare Summary Notice"); } }); root.querySelectorAll("input[placeholder]").forEach(function(el){ if(el.placeholder&&el.placeholder.indexOf("EOB")>=0){ medOriginals.push({p:el,v:el.placeholder}); el.placeholder=el.placeholder.replace(/\bEOB\b/g,"Medicare Summary Notice"); } }); }
}
function medApply(){
  if(MED_ON) return; MED_ON=true;
  medSwapIn(document.body);
  var b=document.getElementById("med-toggle"); if(b) b.textContent="El modo Medicare está activado: tocar para volver al texto de EOB";
}
function medRemove(){
  medOriginals.forEach(function(o){ if(o.n) o.n.nodeValue=o.v; if(o.t) o.t.value=o.v; if(o.p) o.p.placeholder=o.v; });
  medOriginals=[]; MED_ON=false;
  var b=document.getElementById("med-toggle"); if(b) b.textContent="Estas son facturas de Medicare: cambiar el texto a Medicare";
}
function toggleMedMode(){
  var b=document.getElementById("med-toggle");
  if(MED_ON){ medRemove(); try{ localStorage.removeItem("dueeasyMedMode"); }catch(e){} }
  else { medApply(); try{ localStorage.setItem("dueeasyMedMode","1"); }catch(e){} }
  if(b) b.setAttribute("aria-pressed", MED_ON?"true":"false");
}
var medObserver=new MutationObserver(function(muts){
  if(!MED_ON) return;
  muts.forEach(function(m){ m.addedNodes.forEach(function(node){
    if(node.nodeType===1){ medSwapIn(node); }
    else if(node.nodeType===3&&node.nodeValue&&node.nodeValue.indexOf("EOB")>=0){ medOriginals.push({n:node,v:node.nodeValue}); node.nodeValue=node.nodeValue.replace(/\bEOB\b/g,"Medicare Summary Notice"); }
  }); });
});
medObserver.observe(document.body,{childList:true,subtree:true});
try{ if(localStorage.getItem("dueeasyMedMode")==="1"){ medApply(); var mb=document.getElementById("med-toggle"); if(mb) mb.setAttribute("aria-pressed","true"); } }catch(e){}
try{ if(localStorage.getItem("dueeasy-nocount")==="1"){ var cb=document.getElementById("count-toggle"); if(cb){ cb.setAttribute("aria-pressed","true"); cb.textContent="El conteo está desactivado. Tocar para activarlo de nuevo"; } } }catch(e){}
try{ if(localStorage.getItem("dueeasy-nocount")==="1"){ var _ct=document.getElementById("count-toggle"); if(_ct) _ct.textContent="El conteo está desactivado. Tocar para activarlo de nuevo"; } }catch(e){}
renderResume();


var DENIAL_CODES={
"CO-4":["El código del procedimiento no coincide con la forma en que se facturó el servicio. Es un problema de codificación y le corresponde al proveedor, según su contrato.","No lo apele usted. Pida a la oficina de facturación del proveedor que corrija la codificación y vuelva a facturar. Si el proveedor le está cobrando este monto, dispute la factura con su oficina: un ajuste CO en un reclamo dentro de la red es una rebaja del proveedor, no un saldo suyo.",null,"#matcher"],
"CO-11":["El diagnóstico del reclamo no coincide con el procedimiento. Otro problema de codificación, y le corresponde al proveedor.","Pida al proveedor que corrija la codificación y vuelva a facturar. Si mientras tanto le cobran el monto, dispute la factura con la oficina de facturación del proveedor, no con una apelación al plan.",null,"#matcher"],
"CO-16":["Al reclamo le falta información, o tiene un error que la aseguradora quiere que se corrija antes de procesarlo. Este reclamo nunca se decidió en el fondo, así que todavía no hay nada que apelar.","El código de observación de la carta (un código N) nombra exactamente lo que falta. Por lo general el proveedor lo envía y el reclamo se vuelve a procesar. Si mientras tanto el proveedor le cobra, dispute la factura con su oficina y anote el seguimiento aquí.",null,"#bills"],
"CO-18":["Duplicado. La aseguradora cree que esta reclamación o servicio ya se facturó y se pagó una vez.","Si de verdad es un duplicado, la segunda factura debería eliminarse. Si los servicios fueron realmente separados, la herramienta de comparación y la revisión de errores ayudan a comprobarlo.",null,"#errorscan"],
"CO-29":["El reclamo llegó a la aseguradora después de la fecha límite de presentación.","Dos casos. Si el proveedor presentó tarde, muchos planes hacen responsable al proveedor, no a usted: llame al plan, pida que lo confirme por escrito y dispute cualquier factura que el proveedor le envíe por ese monto. Si usted presentó el reclamo por su cuenta, la apelación con su prueba de cuándo lo envió es el paso.",null,"#appeal"],
"CO-45":["El cargo está por encima de la tarifa que su plan acordó con el proveedor. Dentro de la red, este ajuste es una rebaja del proveedor, no dinero que usted debe. Fuera de la red pueden aplicar otras reglas.","Si el proveedor le cobra este monto de todos modos, es un problema de contrato. La revisión de errores marca exactamente esto.",null,"#errorscan"],
"CO-50":["La aseguradora dice que el servicio no era médicamente necesario, o que no se puede pagar por el diagnóstico indicado. Esta es la negación clásica que se puede apelar.","Apelar. Las apelaciones más fuertes responden a la pregunta de necesidad médica con registros y una carta del médico tratante.","No es médicamente necesario","#appeal"],
"CO-96":["Cargo no cubierto. Su plan no cubre este servicio.","Revisar las exclusiones del plan, luego apelar si el servicio tiene una versión cubierta, o negociar el saldo como pago propio.", "Servicio no cubierto por mi plan","#appeal"],
"CO-97":["Este servicio está incluido en otro servicio que ya se pagó. No debería facturarse por separado.","Pedir al proveedor que elimine el cargo separado. La revisión de errores marca los cargos incluidos en otros.",null,"#errorscan"],
"CO-109":["La reclamación fue a la aseguradora equivocada. Pertenece a un plan diferente.","Revisar qué cobertura estaba activa en esa fecha y pedir al proveedor que facture a ese plan.",null,"#quickcheck"],
"CO-119":["Alcanzó el máximo de beneficios para este tipo de servicio.","Confirmar el máximo en los documentos de su plan. Si el conteo está mal, apelar con el historial de visitas.",null,"#appeal"],
"CO-140":["El nombre del paciente o el número de miembro en la reclamación no coincidía con los registros de la aseguradora.","A menudo es un error de escritura. Pedir al proveedor que corrija la información y vuelva a facturar.",null,"#quickcheck"],
"CO-167":["El diagnóstico no está cubierto por su plan.","Apelar si la codificación del diagnóstico está mal o incompleta; de lo contrario, esto se convierte en una negociación.","Servicio no cubierto por mi plan","#appeal"],
"CO-197":["No hay autorización previa en el archivo. Para atención dentro de la red, obtener la autorización era trabajo del proveedor según su contrato, y muchos contratos prohíben que el proveedor le cobre a usted cuando no la obtuvo.","Empiece con el proveedor: pregunte por qué su falta de autorización está en su factura, y si pedirá una autorización retroactiva o cancelará el monto. Arme su propia apelación sobre todo cuando la atención fue fuera de la red, o cuando su plan le asigna la autorización a usted.","Sin autorización previa","#appeal"],
"CO-252":["La aseguradora necesita más documentación del proveedor antes de pagar este reclamo.","El proveedor le debe documentos a la aseguradora. Pregunte al proveedor qué se pidió y confirme que se envió, y anote el seguimiento en su registro. Si mientras tanto el proveedor le cobra el monto, dispute la factura con su oficina.",null,"#bills"],
"PR-1":["Este monto se aplicó a su deducible. Es su parte según su plan, no una negación.","Los montos del deducible por lo general se deben. La calculadora de pagos explica por qué los montos de contrato son diferentes de las facturas negociables.",null,"#paycalc"],
"PR-2":["Coseguro: su porcentaje del monto permitido. No es una negación.","Por lo general se debe, como aparece en el EOB. Compararlo con la factura en la herramienta de comparación para verificar que la factura coincida.",null,"#matcher"],
"PR-3":["Copago: su parte fija por esta visita o servicio. No es una negación.","Por lo general se debe. Si la factura pide más de lo que muestra el EOB, la herramienta de comparación encuentra la diferencia.",null,"#matcher"],
"CO-22":["Coordinación de beneficios. La aseguradora cree que otro pagador debe pagar primero: otro plan, el plan de su pareja, o la cobertura de un accidente.","Casi nunca es una negación real. Llame a la aseguradora y actualice su coordinación de beneficios: dígales cada cobertura que tiene y cuál es la principal. Al actualizarla, el reclamo suele volver a procesarse sin ninguna apelación.",null,"#quickcheck"],
"CO-27":["La aseguradora dice que la atención ocurrió después de que terminó su cobertura.","Compare las fechas con la fecha de fin de su cobertura. Si la cobertura sí terminó, pregunte enseguida por COBRA o por una inscripción retroactiva, porque esos plazos son cortos. Si la fecha simplemente está mal, un reclamo corregido lo arregla.",null,"#quickcheck"],
"CO-31":["La aseguradora no puede identificar al paciente como su asegurado. Un nombre, una fecha de nacimiento o un número de miembro del reclamo no coincide con sus registros.","Compare el reclamo con su tarjeta de seguro. El proveedor corrige la información y vuelve a facturar. Es una corrección de datos, no una apelación.",null,"#quickcheck"],
"CO-24":["El cargo está cubierto por un acuerdo de capitación o de atención administrada. Al proveedor ya se le paga un monto fijo por esta atención.","No deberían cobrarle por separado los servicios capitados. Si el proveedor le cobra, dispute la factura con su oficina de facturación.",null,"#errorscan"],
"OA-23":["Otro pagador ya decidió este reclamo, y esa decisión cambió lo que paga este plan. Es el ajuste normal en un reclamo secundario.","Por lo general no hay ningún error. Verifique que el pago del primer pagador se haya acreditado en la factura. Si los dos pagadores no se ponen de acuerdo sobre quién paga primero, eso es una actualización de coordinación de beneficios, no una apelación.",null,"#matcher"]
};
var REMARK_CODES={
"N386":"La decisión se basa en una Determinación Nacional de Cobertura, una regla de cobertura de Medicare. Una apelación la responde con los criterios de esa misma regla.",
"N522":"La aseguradora ya tiene en su historial un reclamo o servicio parecido a este. Si los servicios fueron realmente distintos, los registros que muestran ambos son la solución.",
"N657":"El reclamo debió facturarse con otro código para estos servicios. Eso es una corrección de codificación del proveedor, que debe volver a facturar; no es una apelación suya.",
"N29":"Falta documentación: el plan quiere las notas, órdenes, informes o el historial del proveedor antes de decidir. Ese papeleo le toca enviarlo al proveedor. Pregunte en la oficina de facturación qué pidieron y cuándo lo enviarán, y no pague el monto como final hasta que lo hagan.",
"N34":"El reclamo se envió en el formulario o formato equivocado para este servicio. Es una corrección de formato del proveedor, que debe volver a facturar; no es una apelación.",
"N30":"El plan dice que la persona no era elegible para este servicio en esa fecha. Revise primero las fechas de cobertura; acompaña a negaciones de elegibilidad como CO-27.",
"N54":"El reclamo no coincide con los servicios precertificados o autorizados. Compare el servicio facturado con la autorización en el expediente; una diferencia así suele corregirla el proveedor.",
"N130":"El plan está señalando sus propios documentos y guías de beneficios como la regla detrás de esta decisión. Pida al plan que nombre la disposición exacta en la que se basa.",
"N179":"El plan le ha pedido más información a la persona asegurada. Busque esa petición y respóndala antes de la fecha límite del plan; una petición sin respuesta puede detener todo el reclamo.",
"N210":"Usted puede apelar esta decisión. El plan le está diciendo que la puerta de la apelación está abierta.",
"N211":"El plan dice que no puede apelar esta decisión. Lea la carta completa para ver los derechos de revisión que sí nombra; algunas decisiones todavía se pueden cuestionar por medio del proveedor o de un regulador.",
"N290":"El identificador principal del proveedor que prestó el servicio falta, está incompleto o no es válido en el reclamo. Es una corrección de datos del proveedor, que debe volver a facturar; no es una apelación suya."
};
function codeLine(code){
  var c=DENIAL_CODES[code]; if(!c) return "";
  return "<p style='margin:8px 0'><b>"+code+":</b> "+c[0]+"<br><i>Su siguiente paso:</i> "+c[1]+" <a href='"+c[3]+"'>Ir allí</a></p>";
}
function runDecoder(){
  var t=(document.getElementById("deny-text").value||"");
  var box=document.getElementById("decoder-result");
  if(t.trim().length<20){ box.className="result warn show"; box.innerHTML="<b>Pegar un poco más de la carta.</b> Unas pocas líneas bastan, siempre que los códigos junto a los montos estén incluidos."; announceResult("decoder-result"); return; }
  var found=[], seen={};
  var re=/\b(CO|PR|OA|PI)[-\s]?(\d{1,3})\b/gi, m;
  while((m=re.exec(t))!==null){ var code=(m[1].toUpperCase()+"-"+m[2]); if(!seen[code]){ seen[code]=1; found.push(code); } }
  var known=found.filter(function(c){ return DENIAL_CODES[c]; });
  var unknown=found.filter(function(c){ return !DENIAL_CODES[c]; });
  if(unknown.length){ try{ countEvent("decoder-miss"); }catch(e){} }
  var dates=t.match(/\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4}\b/g)||[];
  var amounts=t.match(/\$\s?[\d,]+(?:\.\d{2})?/g)||[];
  var claim=(t.match(/claim\s*(number|no\.?|#|id)?\s*[:#]?\s*([A-Z0-9][A-Z0-9-]{5,})/i)||[])[2]||"";
  var html="<span class='result-tag'>Lo que dice esta carta</span>";
  if(found.length){ html+="<p style='margin:8px 0'><b>Las letras antes del número son lo más importante.</b> CO significa que el ajuste le corresponde al proveedor según su contrato con su plan. En un reclamo dentro de la red, un monto CO por lo general no es suyo y no hay nada que apelar. PR significa responsabilidad del paciente: ese monto sí es suyo. OA significa que la decisión de otro pagador causó el ajuste, así que la pregunta real es el orden en que pagan los planes.</p>"; }
  var nfound=[], nseen={};
  var nre=/\bN(\d{2,3})\b/g, nm;
  while((nm=nre.exec(t))!==null){ var nc="N"+nm[1]; if(!nseen[nc]){ nseen[nc]=1; nfound.push(nc); } }
  nfound.forEach(function(nc){ if(REMARK_CODES[nc]){ html+="<p style='margin:8px 0'><b>"+nc+":</b> "+REMARK_CODES[nc]+"</p>"; } else { html+="<p style='margin:8px 0'><b>"+nc+":</b> Un código de observación. Estos códigos nombran el documento, el dato o la regla exacta detrás de una negación, y son la frase más precisa de la carta. La leyenda de su propio EOB define este.</p>"; } });
  if(known.length){ html+=known.map(codeLine).join(""); }
  else if(found.length){ html+="<p style='margin:8px 0'>Se encontraron códigos en su carta ("+found.join(", ")+") pero todavía no están en nuestro decodificador. Lo que vale es el texto de la propia carta. El generador de apelaciones todavía se aplica a casi todas las negaciones.</p>"; }
  else {
    html+="<p style='margin:8px 0'>No se destacaron códigos de ajuste en ese texto. Buscar cerca de los montos en la carta códigos pequeños como CO-50 o PR-1, y pegar la parte de la carta que los tenga. Las palabras también importan:</p>";
    var low=t.toLowerCase();
    if(low.indexOf("not medically necessary")>=0||low.indexOf("medical necessity")>=0) html+=codeLine("CO-50");
    if(low.indexOf("prior authorization")>=0||low.indexOf("preauthorization")>=0||low.indexOf("pre-certification")>=0) html+=codeLine("CO-197");
    if(low.indexOf("duplicate")>=0) html+=codeLine("CO-18");
    if(low.indexOf("timely")>=0) html+=codeLine("CO-29");
  }
  if(unknown.length&&known.length) html+="<p class='small'>También en su carta: "+unknown.join(", ")+". Esos todavía no están en el decodificador; su plan puede definirlos, y lo que vale es la explicación de la propia carta.</p>";
  var checks=[];
  if(dates.length) checks.push("Fechas detectadas: "+dates.slice(0,3).join(", "));
  if(amounts.length) checks.push("Montos detectados: "+amounts.slice(0,3).join(", "));
  if(claim) checks.push("Número de reclamación detectado: "+claim);
  if(checks.length) html+="<p class='small' style='margin-top:10px'><b>Comparar estos datos con su carta:</b> "+checks.join(". ")+". Se copiaron de su texto, no se calcularon.</p>";
  var reason=null;
  for(var i=0;i<known.length;i++){ if(DENIAL_CODES[known[i]][2]){ reason=DENIAL_CODES[known[i]][2]; break; } }
  if(reason){ var sel=document.getElementById("f-reason"); if(sel){ for(var j=0;j<sel.options.length;j++){ if(sel.options[j].text===reason||sel.options[j].value===reason){ sel.value=sel.options[j].value; break; } } } html+="<p class='small'>El generador de apelaciones de abajo quedó ajustado a: "+reason+".</p>"; }
  if(!reason&&(html.indexOf("CO-50:")>=0||html.indexOf("CO-197:")>=0||html.indexOf("CO-18:")>=0||html.indexOf("CO-29:")>=0)) reason="keyword";
  if(reason){ html+="<br><a class='nextstep' href='#appeal'>Crear la apelación</a>"; }
  box.className="result info show"; box.innerHTML=html;
  announceResult("decoder-result");
}
function lookupCode(){
  var v=(document.getElementById("code-input").value||"").toUpperCase().replace(/\s+/g,"");
  var box=document.getElementById("code-result");
  if(/^N\d{2,3}$/.test(v)){ if(REMARK_CODES[v]){ box.className="result info show"; box.innerHTML="<p style='margin:8px 0'><b>"+v+":</b> "+REMARK_CODES[v]+"</p>"; } else { try{ countEvent("code-lookup-miss"); }catch(e){} box.className="result warn show"; box.innerHTML="<b>Ese código de observación aún no está en el decodificador.</b> La leyenda de su propio EOB lo define, y los códigos de observación son la frase más precisa de una carta de negación."; } announceResult("code-result"); return; }
  var m=v.match(/^(CO|PR|OA|PI)-?(\d{1,3})$/);
  var code=m?(m[1]+"-"+m[2]):"";
  if(code&&DENIAL_CODES[code]){ box.className="result info show"; box.innerHTML=codeLine(code); }
  else { try{ countEvent("code-lookup-miss"); }catch(e){} box.className="result warn show"; box.innerHTML="<b>Ese código todavía no está en el decodificador.</b> El decodificador cubre los códigos de negación y de responsabilidad del paciente más comunes. Lo que vale es la explicación de su propia carta, y su plan puede definir cualquier código que use."; }
  announceResult("code-result");
}
function loadSampleDenial(){
  document.getElementById("deny-text").value="Sample Health Plan\nExplanation of Benefits and Denial Notice\nClaim number: 26-88410-221\nDate of service: 10/04/2026\nProvider: St. Augustine Imaging\nBilled amount: $2,400.00  Amount paid: $0.00\nRemark: CO-50 These are non-covered services because this is not deemed a medical necessity by the payer.\nYou may appeal this decision within the time shown in your plan documents.";
  runDecoder();
}

function announceResult(boxId){
  var b=document.getElementById(boxId); if(!b) return;
  var t=(b.textContent||"").replace(/\s+/g," ").trim();
  if(t) announce(t.slice(0,140));
}
var runQuickCheckCore=runQuickCheck;
runQuickCheck=function(){ runQuickCheckCore(); var b=document.getElementById("q-result"); if(b&&!b.querySelector(".nextstep")){ if(b.textContent.indexOf("más de lo que su EOB dice que debe")>=0) b.innerHTML+="<br><a class='nextstep' href='#matcher'>Comparar las líneas detrás de la diferencia</a>"; else if(b.textContent.indexOf("Los montos coinciden")>=0) b.innerHTML+="<br><a class='nextstep' href='#assistance'>Ver si parte de la deuda puede condonarse</a>"; } var m=b?b.textContent.match(/\$([\d,]+(?:\.\d+)?)\s*de diferencia/):null; if(m&&parseFloat(m[1].replace(/,/g,""))>=2500) humanHelp(b,"gap"); announceResult("q-result"); };
var runMatcherCore=runMatcher;
runMatcher=function(){ runMatcherCore(); var s=document.getElementById("match-script"); var b=document.getElementById("match-result"); if(b&&s&&s.textContent.trim()&&!b.querySelector(".nextstep")) b.innerHTML+="<br><a class='nextstep' href='#match-script'>Leer el guion de la llamada</a>"; announceResult("match-result"); };
var showPathCore=showPath;
showPath=function(k){ showPathCore(k); var b=document.getElementById("path-result"); if(b){ var a=b.querySelector("a"); if(a) a.classList.add("nextstep"); } };
var runErrorScanCore=runErrorScan;
runErrorScan=function(){ runErrorScanCore(); announceResult("scan-result"); };
var runAssistanceBase=runAssistance;
runAssistance=function(){ runAssistanceBase(); var b=document.getElementById("assistance-result"); if(b&&b.textContent.length>220&&!b.querySelector(".nextstep")) b.innerHTML+="<br><a class='nextstep' href='#assist-letter'>Redactar la solicitud de ayuda</a>"; announceResult("assistance-result"); };
var runPayCalcCore=runPayCalc;
runPayCalc=function(){ runPayCalcCore(); var b=document.getElementById("pay-result"); var o=document.getElementById("pay-out"); if(b&&o&&o.textContent.indexOf("will appear here")<0&&!b.querySelector(".nextstep")) b.innerHTML+="<br><a class='nextstep' href='#pay-out'>Leer el guion de la llamada</a>"; announceResult("pay-result"); };
var runGFECore=runGFE;
runGFE=function(){ runGFECore(); if(Object.keys(PACKET_DEADLINES).some(function(k){ return k.indexOf("Fecha límite de la disputa de la Estimación de Buena Fe: ")===0; })) deadlineButtons(document.getElementById("gfe-result"),"gfe"); announceResult("gfe-result"); };
var buildNegotiationCore=buildNegotiation;
buildNegotiation=function(){ buildNegotiationCore(); var o=document.getElementById("negotiation-out"); if(o&&o.textContent) announce("Su guion de llamada está listo abajo."); };
var calcExternalCore=calcExternal;
calcExternal=function(){ calcExternalCore(); var days=nearestDeadlineDays(); if(days!==null&&days<=14) humanHelp(document.getElementById("x-result"),"deadline"); deadlineButtons(document.getElementById("x-result"),"external"); announceResult("x-result"); };
function saveDeadlineBillLatest(provider, status){
  var last=window.__lastDeadline; if(!last){ announce("Primero calcular una fecha límite."); return; }
  var b=loadBills();
  if(b.some(function(x){ return x.deadline===last.iso && x.note===last.label; })){ announce("Esa fecha límite ya está en Mis facturas."); return; }
  b.unshift({id:Date.now(), provider:provider||"Deadline", amount:0, status:status||"Revisando la factura", deadline:last.iso, note:last.label});
  storeBills(b); renderBills(); announce("Guardado en Mis facturas: "+last.label+", "+last.iso+".");
}
function saveAllGFEBills(){
  var b=loadBills(), added=0;
  Object.keys(PACKET_DEADLINES).forEach(function(k){
    if(k.indexOf("Fecha límite de la disputa de la Estimación de Buena Fe: ")!==0) return;
    var dl=PACKET_DEADLINES[k];
    if(b.some(function(x){ return x.deadline===dl.iso && x.note===k; })) return;
    b.unshift({id:Date.now()+added, provider:k.replace("Fecha límite de la disputa de la Estimación de Buena Fe: ",""), amount:0, status:"Revisando la factura", deadline:dl.iso, note:k}); added++;
  });
  if(added){ storeBills(b); renderBills(); }
  announce(added?("Guardado "+added+" fecha límite de disputa de la estimación"+(added>1?"s":"")+" en Mis facturas."):"Esas fechas límite ya están en Mis facturas.");
}
function downloadPlanICS(){
  var last=window.__lastDeadline;
  if(!last){ announce("Primero calcular una fecha límite; luego se puede crear el plan de recordatorios."); return; }
  function dstr(iso, add){ var d=new Date(iso+"T12:00:00"); d.setDate(d.getDate()+(add||0)); return toISODate(d); }
  function ev(iso, summary, desc){ return ["BEGIN:VEVENT","UID:dueeasy-plan-"+iso+"-"+summary.replace(/\W+/g,"").slice(0,18)+"@dueeasy.com","DTSTAMP:"+dstr(toISODate(new Date())).replace(/-/g,""),"DTSTART;VALUE=DATE:"+iso.replace(/-/g,""),"DTEND;VALUE=DATE:"+dstr(iso,1).replace(/-/g,""),"SUMMARY:"+summary,"DESCRIPTION:"+desc,"END:VEVENT"].join("\r\n"); }
  var today=toISODate(new Date()), evs=[];
  var gather=dstr(today,2); evs.push(ev(gather,"DueEasy: reunir sus documentos","Empezar a reunir lo que esta fecha límite necesita: su carta de negación o estimación, su EOB o Aviso de Resumen, y cualquier registro. Fecha límite próxima: "+last.label+" on "+last.iso+"."));
  var mailby=dstr(last.iso,-10); if(mailby>today) evs.push(ev(mailby,"DueEasy: enviar por correo hoy","Enviar su presentación por correo hoy para que llegue antes de la fecha límite: "+last.label+" on "+last.iso+". Guardar el comprobante de envío."));
  if(dstr(last.iso,-7)>today) evs.push(ev(dstr(last.iso,-7),"DueEasy: queda una semana","Una semana para su fecha límite: "+last.label+" on "+last.iso+"."));
  if(dstr(last.iso,-1)>=today) evs.push(ev(dstr(last.iso,-1),"DueEasy: la fecha límite es mañana","Mañana es la fecha límite: "+last.label+"."));
  evs.push(ev(last.iso,"Fecha límite de DueEasy: "+last.label,"Hoy es la fecha límite de dueeasy.com: "+last.label+". Sus documentos determinan su fecha límite objetivo; verificar antes de confiar en esta fecha."));
  var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//DueEasy//Reminder Plan//EN"].concat(evs).concat(["END:VCALENDAR"]).join("\r\n");
  saveBlob(new Blob([ics],{type:"text/calendar"}),"dueeasy-reminder-plan.ics");
  announce("Plan de recordatorios descargado: documentos, fecha de envío por correo y su fecha límite.");
}
function saveDeadlineFromResult(kind){
  var prov=kind==="external"?"Revisión externa":((document.getElementById("f-provider")||{}).value||"Appeal");
  saveDeadlineBillLatest(prov,"Revisando la factura");
}
function deadlineButtons(box, kind){
  if(!box||box.querySelector(".deadline-save")) return;
  var save=kind==="gfe"
    ? "<button type='button' class='secondary deadline-save' onclick='saveAllGFEBills()'>Guardar estas fechas límite en Mis facturas</button>"
    : "<button type='button' class='secondary deadline-save' onclick='saveDeadlineFromResult(\""+kind+"\")'>Guardar esta fecha límite en Mis facturas</button>";
  box.innerHTML+="<div class='btnrow'>"+save+"<button type='button' class='ghost' onclick='downloadPlanICS()'>Agregar mi plan de recordatorios</button></div>";
}
function renderHomeBase(){
  var el=document.getElementById("homebase"); if(!el) return;
  var cands=[];
  loadBills().forEach(function(x){ if(x.deadline && x.status.indexOf("Done:")!==0) cands.push({label:(x.provider||"Una factura")+(x.note?": "+x.note:""), iso:x.deadline}); });
  Object.keys(PACKET_DEADLINES).forEach(function(k){ cands.push({label:k, iso:PACKET_DEADLINES[k].iso}); });
  if(!cands.length){ el.innerHTML=""; return; }
  var now=new Date(); now.setHours(0,0,0,0);
  cands.forEach(function(c){ c.days=Math.round((new Date(c.iso+"T12:00:00")-now)/86400000); });
  cands.sort(function(a,b){ return a.days-b.days; });
  var c=cands[0];
  var when=c.days<0?("<b>Esa fecha ya pasó.</b> Abrir de todos modos: las opciones tardías y los siguientes pasos están en las herramientas de abajo."):c.days===0?"<b>Es hoy.</b>":c.days===1?"<b>Queda 1 día.</b>":("<b>"+c.days+" días restantes.</b>");
  el.innerHTML="<div class='result "+(c.days<=14?"warn":"info")+" show'><span class='result-tag'>Su fecha límite más cercana</span><strong class='result-figure'>"+c.label+"</strong>"+fmtDate(c.iso)+". "+when+" <a class='nextstep' href='#bills'>Abrir Mis facturas</a></div>";
}
function humanHelp(box,kind){
  if(!box||box.querySelector(".humanhelp")) return;
  var msg="";
  if(kind==="deadline") msg="<b>Esta fecha límite está cerca, y una persona gratuita puede ayudarle a avanzar más rápido.</b> Llamar a la Patient Advocate Foundation al <a href='tel:+18005325274'>1-800-532-5274</a>, o marcar <a href='tel:211'>211</a> para ayuda local gratuita cerca de usted.";
  else if(kind==="gap") msg="<b>Una diferencia de este tamaño merece tener a una persona de su lado.</b> Marcar <a href='tel:211'>211</a> para ayuda local gratuita, o dejar que la organización sin fines de lucro <a href='https://dollarfor.org/what-we-do/' target='_blank' rel='noopener'>Dollar For</a> revise si esta factura puede condonarse.";
  if(msg) box.innerHTML+="<div class='humanhelp'>"+msg+"</div>";
}
function nearestDeadlineDays(){
  var best=null, now=new Date(); now.setHours(0,0,0,0);
  Object.keys(PACKET_DEADLINES).forEach(function(k){ var iso=PACKET_DEADLINES[k].iso; if(!iso) return; var d=new Date(iso+"T12:00:00"); var days=Math.round((d-now)/86400000); if(best===null||days<best) best=days; });
  return best;
}
var calcDeadlineCore=calcDeadline;
calcDeadline=function(){ calcDeadlineCore(); var days=nearestDeadlineDays(); if(days!==null&&days<=14) humanHelp(document.getElementById("deadline-result"),"deadline"); deadlineButtons(document.getElementById("deadline-result"),"appeal"); announceResult("deadline-result"); };
var renderBillsCore=renderBills;
renderBills=function(){ renderBillsCore(); renderHomeBase(); var h=document.getElementById("bills-help"); if(!h) return; var hot=loadBills().some(function(x){ return x.status==="En cobros"||x.status==="Demanda / papeles de la corte"; }); h.innerHTML=hot?"<div class='humanhelp'><b>Una de sus facturas necesita a una persona.</b> Para cobros o documentos de la corte, existe ayuda gratuita: marcar <a href='tel:211'>211</a> para ayuda local, y <a href='https://www.lawhelp.org' target='_blank' rel='noopener'>LawHelp.org</a> encuentra ayuda legal gratuita por código postal. Si le entregaron documentos de la corte, presentar su respuesta antes de la fecha límite de la citación es lo primero.</div>":""; };
var runTriageCore=runTriage;
runTriage=function(){ runTriageCore(); announceResult("triage-result"); };

// v6.4.1: revision de cartas y base de inicio al cargar.
function lintPlaceholders(elId){
  var el=document.getElementById(elId); if(!el) return;
  var txt=el.value!==undefined&&el.value!==""?el.value:(el.textContent||"");
  var found=txt.match(/\[[A-Za-z][^\]]{1,60}\]/g)||[];
  var old=el.parentNode.querySelector(".lint-note"); if(old) old.remove();
  if(!found.length) return;
  var seen={}, list=[];
  found.forEach(function(f){ if(!seen[f]){ seen[f]=1; list.push(f); } });
  var d=document.createElement("div");
  d.className="result warn show lint-note";
  d.style.marginTop="10px";
  d.innerHTML="<b>Antes de enviarla:</b> la carta todavia tiene espacios sin completar: "+list.join(", ")+". Una carta con corchetes muestra que el formulario no se termino. Conviene completar esos datos en el formulario de arriba, generar la carta otra vez y revisar de nuevo.";
  el.parentNode.insertBefore(d, el.nextSibling);
  announce("Esa carta todavia tiene espacios sin completar: "+list.join(", "));
}
["buildLetter","buildAssistLetter","buildItemizedTop"].forEach(function(fn){
  if(typeof window[fn]==="function"){
    var orig=window[fn];
    window[fn]=function(){ var r=orig.apply(this,arguments);
      if(fn==="buildLetter") lintPlaceholders("letter");
      if(fn==="buildAssistLetter") lintPlaceholders("assist-out");
      if(fn==="buildItemizedTop") lintPlaceholders("iz-out");
      return r; };
  }
});
try{
  var __keys=Object.keys(PACKET_DEADLINES);
  if(__keys.length&&!window.__lastDeadline){
    var __best=null;
    __keys.forEach(function(k){ var d=PACKET_DEADLINES[k]; if(!__best||d.iso<__best.iso) __best=d; });
    if(__best) window.__lastDeadline=__best;
  }
  renderHomeBase();
}catch(e){}
// v6.5: AGB en cada resultado de ayuda, y anexos en la carta de apelación.
var runAssistanceCore65=runAssistance;
runAssistance=function(){ runAssistanceCore65(); var b=document.getElementById("assistance-result"); if(b&&b.classList.contains("show")&&!b.querySelector(".agb-note")){ var d=document.createElement("div"); d.className="humanhelp agb-note"; d.innerHTML="<b>Una protección más, sea cual sea su ingreso:</b> si el hospital determina que usted califica para ayuda en cualquier nivel, las reglas federales limitan lo que puede cobrarle a los Montos Generalmente Facturados (AGB), más o menos lo que Medicare y las aseguradoras pagan en realidad por la misma atención, a menudo la mitad del precio de lista o menos. Pida al hospital su porcentaje de AGB y que recalcule su cuenta a AGB."; b.appendChild(d); } };
var buildLetterCore2=buildLetter;
buildLetter=function(){ buildLetterCore2(); var el=document.getElementById("letter"); if(el&&el.textContent.indexOf("Enclosures:")<0&&el.textContent.indexOf("Dear")>=0){ el.textContent=el.textContent.replace(/\s+$/,"")+"\n\nEnclosures: denial letter, relevant records, provider letter of support, as applicable."; } };

// v6.6: compartir en el momento de valor, y un embudo contable.
function addShareRow(box, text, url, key){
  if(!box || box.querySelector(".sharerow")) return;
  var row=document.createElement("div"); row.className="sharerow"; row.style.cssText="margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap";
  var span=document.createElement("span"); span.className="small"; span.textContent="¿Conoce a alguien con una factura como esta?";
  var btn=document.createElement("button"); btn.type="button"; btn.className="ghost"; btn.textContent="Compartir esta herramienta gratuita";
  btn.addEventListener("click", function(){ countEvent("share-"+(key||"tool")); var data={title:"DueEasy", text:text, url:url}; if(navigator.share){ navigator.share(data).catch(function(){}); } else if(navigator.clipboard){ navigator.clipboard.writeText(text+" "+url); btn.textContent="Enlace copiado"; } });
  row.appendChild(span); row.appendChild(btn);
  var enc=encodeURIComponent(text+" "+url);
  var wa=document.createElement("a"); wa.href="https://wa.me/?text="+enc; wa.target="_blank"; wa.rel="noopener"; wa.textContent="WhatsApp"; wa.style.cssText="font-weight:700;color:#0a5e5d";
  wa.addEventListener("click", function(){ countEvent("share-"+(key||"tool")); });
  var sms=document.createElement("a"); sms.href="sms:?&body="+enc; sms.textContent="Por mensaje"; sms.style.cssText="font-weight:700;color:#0a5e5d";
  sms.addEventListener("click", function(){ countEvent("share-"+(key||"tool")); });
  row.appendChild(wa); row.appendChild(sms);
  box.appendChild(row);
}
var showPathCore66=showPath;
showPath=function(){ showPathCore66.apply(null, arguments); countEvent("path-selected"); };
var runDecoderCore66=runDecoder;
runDecoder=function(){ runDecoderCore66(); countEvent("decoder"); addShareRow(document.getElementById("decoder-result"), "Esta herramienta gratuita lee una carta de negación y explica cada código en lenguaje sencillo.", "https://dueeasy.com/es.html?src=share-decoder#decoder", "decoder"); };
var lookupCodeCore66=lookupCode;
lookupCode=function(){ lookupCodeCore66(); countEvent("code-lookup"); };
var runQuickCheckCore66=runQuickCheck;
runQuickCheck=function(){ runQuickCheckCore66(); addShareRow(document.getElementById("q-result"), "Esta herramienta gratuita compara una factura médica con su EOB antes de que la pague.", "https://dueeasy.com/es.html?src=share-quickcheck#quickcheck", "quickcheck"); };
var runAssistanceCore66b=runAssistance;
runAssistance=function(){ runAssistanceCore66b(); addShareRow(document.getElementById("assistance-result"), "Esta herramienta gratuita revisa si un hospital puede tener que descontar o perdonar una factura.", "https://dueeasy.com/es.html?src=share-assistance#assistance", "assistance"); };
var runMatcherCore66=runMatcher;
runMatcher=function(){ runMatcherCore66(); countEvent("matcher"); addShareRow(document.getElementById("match-result"), "Esta herramienta gratuita compara una factura médica con su EOB, línea por línea.", "https://dueeasy.com/es.html?src=share-matcher#matcher", "matcher"); };
var runGFECore66=runGFE;
runGFE=function(){ runGFECore66(); countEvent("gfe-check"); addShareRow(document.getElementById("gfe-result"), "Esta herramienta gratuita revisa si una factura superó su Estimación de Buena Fe por $400 o más.", "https://dueeasy.com/es.html?src=share-gfe#gfe", "gfe"); };
var calcExternalCore66=calcExternal;
calcExternal=function(){ calcExternalCore66(); countEvent("external-review"); };
var setDeadlineCore66=setDeadline;
setDeadline=function(){ setDeadlineCore66.apply(null, arguments); countEvent("deadline-saved"); };
var downloadPlanICSCore66=downloadPlanICS;
downloadPlanICS=function(){ downloadPlanICSCore66.apply(null, arguments); countEvent("reminder-plan"); };
var addBillCore66=addBill;
addBill=function(){ addBillCore66(); countEvent("bill-saved"); };
var buildPacketCore66=buildPacket;
buildPacket=function(){ buildPacketCore66(); addShareRow(document.getElementById("packet-result"), "Esta herramienta gratuita arma un solo paquete imprimible de una disputa de factura médica: cartas, fechas límite y una lista de verificación.", "https://dueeasy.com/es.html?src=share-packet#packet", "packet"); };

// v6.7: modo de ruta.
var PATH_LABELS={"#start":"Su situación","#assistance":"Pedir que le perdonen la deuda","#errorscan":"Revisión de errores","#paycalc":"Cuánto pagar","#quickcheck":"Revisión de 60 segundos","#appeal":"Creador de Apelaciones","#packet":"Paquete de acción","#gfe":"Verificador de la Estimación de Buena Fe","#bills":"Mi registro de facturas","#matcher":"Comparador factura y EOB","#decoder":"Decodificador de negaciones"};
function enterPathMode(k){
  var steps=PATH_STEPS[k]||[]; if(!steps.length) return;
  document.querySelectorAll("main section").forEach(function(s){ s.classList.remove("pathsec"); });
  steps.forEach(function(sel){ var el=document.querySelector(sel); var sec=el?(el.closest("section")||el):null; if(sec) sec.classList.add("pathsec"); });
  var chips=document.getElementById("pathbar-chips");
  if(chips){ chips.innerHTML=steps.map(function(sel,i){ return "<a href='"+sel+"'>"+(i+1)+". "+(PATH_LABELS[sel]||sel.slice(1))+"</a>"; }).join(" "); }
  document.body.classList.add("inpath");
}
function exitPathMode(){ document.body.classList.remove("inpath"); document.querySelectorAll("main section.pathsec").forEach(function(s){ s.classList.remove("pathsec"); }); announce("Mostrando la página completa de nuevo."); }
var showPathCore67=showPath;
showPath=function(k){ showPathCore67(k); enterPathMode(k); };
function printLetterOnly(){
  var t=letterText();
  if(!t || t.indexOf("will appear here")>=0){ announce("Primero genere su carta y luego imprímala."); return; }
  var w=window.open("","_blank"); if(!w){ announce("Su navegador bloqueó la ventana de impresión."); return; }
  var doc="<!DOCTYPE html><html lang='es'><head><meta charset='utf-8'><title>Carta de apelación</title><style>body{font-family:Georgia,serif;max-width:720px;margin:32px auto;padding:0 20px;color:#1c2b33;line-height:1.55}pre{white-space:pre-wrap;font-family:inherit;font-size:16px}</style></head><body><pre>"+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</pre></body></html>";
  w.document.open(); w.document.write(doc); w.document.close(); w.focus();
  setTimeout(function(){ try{ w.print(); }catch(e){} }, 350);
}
