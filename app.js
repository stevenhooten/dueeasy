var REASONS = {
  mednec: {
    para: "The denial states the service was not medically necessary. I am requesting a full and fair review. I have asked the treating provider to supply the clinical records that support this service, including office notes, prior treatment history, and the reasons alternatives were not sufficient. Please identify the specific clinical criteria you applied, the credentials of the reviewer who made this decision, and every record you relied on. Please also state whether the reviewer is a physician licensed in the same specialty as the treating provider, and offer a peer to peer review between the treating provider and your medical director.",
    list: ["A letter from your treating doctor explaining why this care is needed, with dates and prior treatments tried", "Office visit notes and test results that support the request", "A copy of the denial letter", "Your plan page or policy section that covers this type of care, if you have it"]
  },
  noauth: {
    para: "The denial states that prior authorization was not obtained. I am requesting a full and fair review, including whether authorization was requested by the provider, whether the service was urgent, and whether retroactive authorization is available under my plan. Please provide the authorization records you hold for this date of service, including any request submitted by the provider and your response to it.",
    list: ["Any authorization request or confirmation from the provider office, with dates", "Notes from your calls with the insurer: date, time, and the name of each person you spoke with", "Proof the care was urgent, if it was, such as ER records", "A copy of the denial letter"]
  },
  coding: {
    para: "The denial appears to rest on a coding or billing error. I am requesting a full and fair review and a corrected claim review once the provider resubmits with accurate codes and records. Please state the exact code, modifier, or documentation problem you found, so the provider can correct the specific issue rather than resubmit blindly.",
    list: ["The itemized bill with codes, from the provider billing office", "A corrected claim or a note from the provider billing office describing the fix", "Your EOB for this claim", "A copy of the denial letter"]
  },
  notcovered: {
    para: "The denial states the service is not covered. I am requesting a full and fair review. Please cite the exact plan provision you relied on, and provide a copy of that provision. If the plan treats this service differently depending on diagnosis or setting, please explain which facts in my claim drove the exclusion and what documentation would change the outcome.",
    list: ["The plan benefit booklet section the insurer cited, once they send it", "A letter from your doctor describing the diagnosis and why this service was ordered", "Any similar service your plan has covered for you before, with dates", "A copy of the denial letter"]
  },
  oon: {
    para: "The denial or reduced payment rests on out of network status. I am requesting a full and fair review, including whether the No Surprises Act applies. That law generally limits patient cost sharing to in network amounts for emergency care and for providers a patient did not choose at an in network facility. Please state whether you applied those protections, and if not, the specific reason they do not apply to this claim.",
    list: ["Your EOB and the provider bill, showing the amounts side by side", "Proof the facility was in network, such as a screenshot or plan directory page", "Any notice and consent form the insurer claims you signed, or a note that you never signed one", "A copy of the denial letter"]
  },
  other: {
    para: "I am requesting a full and fair review of this denial. Please provide the specific reason for the denial in writing, the plan provisions and criteria you applied, the records you relied on, and the name and credentials of the person who made this decision, so I can respond to the actual basis for the denial.",
    list: ["A copy of the denial letter", "Your EOB for this claim", "Records from your doctor that relate to this service", "Notes from every call with the insurer: date, time, and the name of each person you spoke with"]
  }
};

function val(id){return document.getElementById(id).value.trim();}
var SAMPLE_DEMO=false;
function countEvent(n){try{if(window.__nocount)return;if(window.goatcounter&&window.goatcounter.count){window.goatcounter.count({path:n,event:true});}}catch(e){}}
function fmtDate(iso){ if(!iso) return ""; var d=new Date(iso+"T12:00:00"); return d.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}); }

var QUICK_VERDICT="";
var PACKET_DEADLINES={};
function toISODate(d){ var m=("0"+(d.getMonth()+1)).slice(-2); var day=("0"+d.getDate()).slice(-2); return d.getFullYear()+"-"+m+"-"+day; }
function setDeadline(d,label){ try{ PACKET_DEADLINES[label]={iso:toISODate(d), text:d.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})}; window.__lastDeadline={label:label, iso:toISODate(d)}; localStorage.setItem("dueeasyDeadlinesV1", JSON.stringify(PACKET_DEADLINES)); }catch(e){} }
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
   afford:"<b>Your path: I cannot afford this bill.</b><br>1. <a href='#assistance'>Get It Written Off check (Step 2)</a>: see if the hospital may have to help under its financial assistance policy, and get the request letter.<br>2. <a href='#errorscan'>Bill Error Scan</a>: knock out any charges that should not be there.<br>3. <a href='#paycalc'>What Should I Pay?</a>: on what is left, get a starting ask and the exact call script.<br>Run them in that order. Each one takes a few minutes. One clock matters: a bill can be sent to collections while you work, so during step 1, ask the billing office to note your account and hold collection activity while your assistance application is decided, and get that answer in writing.",
   denied:"<b>Your path: my claim was denied.</b><br>1. <a href='#quickcheck'>60 second check</a>: confirm the bill and the EOB actually disagree. Or <a href='#decoder'>paste the denial letter</a> and get its codes explained first.<br>2. <a href='#appeal'>Appeal Builder (Step 3)</a>: get your deadline estimate and a ready to send appeal letter.<br>3. <a href='#packet'>Action packet</a>: print everything and download deadline reminders.",
   estimate:"<b>Your path: no insurance, and the bill beat the estimate.</b><br>1. <a href='#gfe'>Good Faith Estimate checker</a>: enter each provider bill with its own estimate, bill, and first bill date. Each clearing bill gets its own deadline and its own letter.<br>2. <a href='#packet'>Action packet</a>: keep the numbers, the letters, the filing checklist, and the deadlines together.",
   collections:"<b>Your path: a bill is in collections.</b><br>1. <a href='medical-bill-in-collections.html'>The collections playbook</a>: debt validation first, in writing, before you pay anyone anything.<br>2. <a href='#bills'>My Bills tracker</a>: mark the bill In collections and save its deadline so it lands in your calendar reminders.",
   sued:"<b>Your path: you got court papers. This one is urgent, and it is not the same as a collections letter.</b> Free legal aid can review your exact papers today: LawHelp.org, or dial 211. What follows is general information about how these deadlines usually work, not instructions for your case. The full walkthrough is on its own page: <a href='sued-for-a-medical-bill.html'>sued over a medical bill</a>.<br>1. Find the answer deadline on the summons. Most courts give about 20 to 30 days from the day you were served to file a written answer with the court. That date controls everything.<br>2. Do not spend that window on a debt validation letter. Validation is the right move for a collector's letter; a lawsuit needs an answer filed with the court. If nobody answers, the other side can win by default and garnish wages or a bank account.<br>3. Get a free legal aid screening today: <a href='https://www.lawhelp.org' target='_blank' rel='noopener'>LawHelp.org</a> finds free legal help by zip code, and medical debt defense is a standard legal aid case. Or dial <a href='tel:211'>211</a> for free local help.<br>4. Many courts offer plain language answer forms at the clerk's office or on the court website. Filing an answer keeps every defense open, including a wrong amount or a hospital that never screened you for financial assistance.<br>5. <a href='#bills'>Put the answer deadline in My Bills</a> with the status Lawsuit / court papers, so it lands in your calendar reminders.",
   mismatch:"<b>Your path: the bill and the statement do not match.</b><br>1. <a href='#quickcheck'>60 second check</a>: size the gap with two numbers.<br>2. <a href='#matcher'>Bill vs EOB matcher (Step 4)</a>: find the exact lines behind the gap and get the call script.",
   medicare:"<b>Your path: these are Medicare bills.</b><br>Your EOB is called a <b>Medicare Summary Notice</b>. Everywhere this page says EOB, use that document.<br>1. If the provider accepted Medicare assignment, the Medicare approved amount on the Summary Notice is the ceiling, not a starting point for negotiation. If the bill asks for more than the Notice says you owe, the move is correcting the bill: start with the <a href='#matcher'>matcher in Step 4</a>.<br>2. If money is the problem, ask about <b>Medicare Savings Programs</b>, which can help pay Part B premiums and sometimes more, and your <b>State Health Insurance Assistance Program (SHIP)</b>, which gives free in person Medicare counseling. Medicare Savings Programs are explained at <a href='https://www.medicare.gov' target='_blank' rel='noopener'>medicare.gov</a>, and SHIP counselors are listed at <a href='https://www.shiphelp.org' target='_blank' rel='noopener'>shiphelp.org</a>.<br>3. Denied service? The <a href='#appeal'>Appeal Builder</a> knows the Medicare and Medicare Advantage deadlines.",
   summary:"<b>Your path: you only have the summary bill.</b><br>Nothing else works well until you have the itemized bill, the long one with line items and codes. Fill in these boxes and copy the request letter. Send it to the billing office listed on your summary bill.<br><br><label for='iz-name'>Your full name</label><input id='iz-name' autocomplete='name' placeholder='Your name'><label for='iz-provider'>Hospital or provider billing office</label><input id='iz-provider' placeholder='Example: St. Augustine Imaging'><label for='iz-account'>Account or statement number (if you have it)</label><input id='iz-account' placeholder='From the summary bill'><div class='btnrow'><button type='button' onclick='buildItemizedTop()'>Generate the request letter</button> <button type='button' class='ghost' onclick=\"copyPre('iz-out')\">Copy letter</button></div><pre id='iz-out' tabindex='0'>Your request letter will appear here.</pre>"
  };
  box.className="result info show"; box.innerHTML=P[k]||"";
  document.querySelectorAll("[data-path]").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-path")===k ? "true" : "false"); });
  announce("Your path: "+(PATH_NAMES[k]||"chosen")+". The steps are listed below.");
  var steps=PATH_STEPS[k]||[];
  if(steps.length){
    var cur=getPath(); var done=(cur&&cur.key===k)?cur.done:[];
    setPath({key:k,done:done});
    renderPathControls(k);
  }
  renderResume();
}
var PATH_STEPS={afford:["#assistance","#errorscan","#paycalc"],denied:["#decoder","#quickcheck","#appeal","#packet"],estimate:["#gfe","#packet"],collections:["#bills","#packet"],sued:["#bills","#packet"],mismatch:["#quickcheck","#matcher"],medicare:["#matcher","#appeal"],summary:["#start","#packet"]};
var PATH_NAMES={afford:"I cannot afford this bill",denied:"My claim was denied",estimate:"No insurance, bill over estimate",collections:"My bill is in collections",sued:"I got court papers or was sued",mismatch:"My bill does not match my statement",medicare:"Medicare bills"};
function getPath(){ try{ return JSON.parse(localStorage.getItem("dueeasyPath")||"null"); }catch(e){ return null; } }
function setPath(p){ try{ localStorage.setItem("dueeasyPath", JSON.stringify(p)); }catch(e){} }
function renderPathControls(k){
  var box=document.getElementById("path-result"); if(!box) return;
  var p=getPath(); if(!p||p.key!==k) return;
  var steps=PATH_STEPS[k]||[]; if(!steps.length) return;
  var old=document.getElementById("path-controls"); if(old) old.remove();
  var d=document.createElement("div"); d.id="path-controls"; d.style.marginTop="10px";
  var h="<b>Your progress</b> (saved on this device):<br>";
  steps.forEach(function(s,i){ var dn=p.done.indexOf(i)>=0; h+="<button type='button' class='ghost' onclick='pathToggle(\""+k+"\","+i+")'>"+(dn?"&#9746;":"&#9744;")+" Step "+(i+1)+" done</button> "; });
  var next=-1; for(var i=0;i<steps.length;i++){ if(p.done.indexOf(i)<0){ next=i; break; } }
  if(next>=0){ h+="<br><a class='nextstep' href='"+steps[next]+"'>Continue: go to step "+(next+1)+"</a>"; }
  else { h+="<br><b>Path complete.</b> <a href='#packet'>Open your action packet</a> to print everything together."; }
  d.innerHTML=h;
  var dnList=(getPath()||{done:[]}).done||[];
  d.querySelectorAll("button").forEach(function(btn,idx){
    var isDone=dnList.indexOf(idx)>=0;
    btn.setAttribute("aria-pressed", isDone?"true":"false");
    btn.setAttribute("aria-label","Mark step "+(idx+1)+(isDone?", currently done":"")+" as "+(isDone?"not done":"done"));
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
  var steps=PATH_STEPS[p.key]; var name=PATH_NAMES[p.key]||"Your path";
  var next=-1; for(var i=0;i<steps.length;i++){ if(p.done.indexOf(i)<0){ next=i; break; } }
  if(next<0){ el.innerHTML="<div class='result good show'>You finished your path: <b>"+name+"</b>. <a href='#packet'>Open your action packet</a> <button type='button' class='ghost' onclick='clearPath()'>Start a new path</button></div>"; }
  else { el.innerHTML="<div class='result info show'>Welcome back. Your path: <b>"+name+"</b>, "+p.done.length+" of "+steps.length+" steps marked done. <a href='"+steps[next]+"'>Continue at step "+(next+1)+"</a> <button type='button' class='ghost' onclick='clearPath()'>Start over</button></div>"; }
}
function clearPath(){ try{ localStorage.removeItem("dueeasyPath"); }catch(e){} renderResume(); var c=document.getElementById("path-controls"); if(c) c.remove(); }
function buildItemizedTop(){
  countEvent("itemized-letter");
  var name=val("iz-name")||"[Your name]"; var prov=val("iz-provider")||"[Provider billing office]"; var acct=val("iz-account");
  var today=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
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
  if(isNaN(bill)){ flagError("q-bill","Quick check not run. Enter the amount the bill says you owe."); box.className="result warn show"; box.innerHTML="<b>Enter the amount the bill says you owe.</b> It is the balance or amount due printed on the bill."; return; }
  countEvent("quick-check");
  if(noeob || eobRaw===""){
    box.className="result warn show";
    box.innerHTML="<span class='result-tag'>Do not pay yet</span><b>Do not pay this bill yet.</b> Without the EOB you cannot tell whether "+money(bill)+" is right, and paying first makes errors much harder to undo. Two moves first: 1. Get your EOB from your insurer app or portal, or call the number on your insurance card and ask for it. 2. If the bill is only a summary, generate the itemized bill request in Step 6 below. Then come back and run this check with both numbers.";
    QUICK_VERDICT=box.innerText; return;
  }
  var gap=bill-eob;
  var billedTxt = isNaN(billed) ? "" : " The provider billed "+money(billed)+" in total.";
  if(gap>0.009){
    box.className="result warn show";
    box.innerHTML="<span class='result-tag'>Do not pay yet</span><strong class='result-figure'>"+money(gap)+" gap</strong><b>The bill asks for "+money(gap)+" more than your EOB says you owe.</b> The bill says "+money(bill)+". Your EOB puts your responsibility at "+money(eob)+"."+billedTxt+" For an in network claim, the EOB amount is what you should owe. <b>Do not pay the gap yet.</b> Next move: run Step 4, the bill vs EOB matcher, line by line. It finds which lines make up the gap and writes the call script for the billing office.";
  } else if(gap<-0.009){
    box.className="result info show";
    box.innerHTML="<b>The bill asks for less than your EOB, by "+money(-gap)+".</b> That is unusual and usually in your favor. Before paying, call the billing office and confirm this bill closes the account, and that no second bill for the same date of service is coming. Get that confirmation with a name and a reference number.";
  } else {
    box.className="result good show";
    box.innerHTML="<span class='result-tag'>Amounts line up</span><b>The amounts line up.</b> The bill and the EOB both say you owe "+money(bill)+"."+billedTxt+" That is a good sign, not a guarantee. Two checks still pay off: Step 4 flags duplicate lines the totals can hide, and Step 2 shows whether the hospital may write some of this off before you pay.";
  }
  QUICK_VERDICT=box.innerText;
}

function runErrorScan(){
  var items=[
    ["e-dup","The same service, test, or item appears more than once","Ask billing to remove the duplicate line and reissue the bill. Duplicates are the easiest dollars on any bill to recover."],
    ["e-never","A service, test, or supply I never received is on the bill","Dispute that line in writing and ask for the medical record note that supports it. If they cannot produce a record that supports the charge, dispute the line in writing and keep disputing it."],
    ["e-qty","A quantity looks wrong","Ask for the quantity to be corrected against the chart. Ten billed and one given is a billing error, not a negotiation."],
    ["e-visit","The visit is billed as long or complex, but it was short and simple","Ask which visit level was billed and what in the visit note supports it. This is called upcoding when the note does not support the level."],
    ["e-facility","A facility fee or ER charge is out of line with the care received","Ask for the facility fee in writing and what it covers. The sentence to use on the phone: 'Please break out the facility fee and tell me what ER level was billed, and why.' Facility fees are negotiable far more often than hospitals admit."],
    ["e-oon","A provider I did not choose treated me and is out of network","For emergency care, and for providers you did not choose at an in network facility, the federal No Surprises Act generally caps you at in network cost sharing. Ask the insurer to reprocess, and call the No Surprises Help Desk at 1-800-985-3059 if they refuse. Ground ambulances are the federal gap; some states cover them. One exception: for scheduled, non emergency care, a valid signed federal notice and consent form can waive this protection, so if you signed a stack of forms, ask the insurer whether a valid consent is on file before you concede. And consent never applies at all to emergency services or ancillary services, including assistant surgeons, anesthesia, radiology, pathology, and lab work."],
    ["e-eob","The bill says I owe more than my EOB says I owe","For an in network claim, the EOB amount is what you should owe. Run the Bill vs EOB matcher in Step 4 to find the exact lines behind the gap."],
    ["e-gfe","The bill is $400 or more over my written Good Faith Estimate","If you were uninsured or self pay, you can open a federal patient provider dispute, generally within 120 days of the first bill. Keep the estimate; the dispute is decided against it."]
  ];
  var hit=items.filter(function(it){ return document.getElementById(it[0]).checked; });
  var box=document.getElementById("scan-result");
  var out=document.getElementById("scan-out");
  var copyrow=document.getElementById("scan-copyrow");
  if(!hit.length){
    box.className="result good show";
    box.innerHTML="<b>No red flags from this list. That is a good sign, not a guarantee.</b> Two checks still pay off before you pay: the Bill vs EOB matcher in Step 4 catches line errors totals can hide, and the assistance check in Step 2 below shows whether the hospital may write some of this off.";
    out.style.display="none"; copyrow.style.display="none"; return;
  }
  var lis=hit.map(function(it){ return "<li><b>"+it[1]+".</b> "+it[2]+"</li>"; }).join("");
  box.className="result warn show";
  box.innerHTML="<div class='flagcount'><strong>"+hit.length+"</strong><span><b>possible problems flagged</b><br>of 8 checks. Do not pay this bill yet.</span></div><div class='scorebar'><i style='width:"+(hit.length/8*100)+"%;background:#d99a26'></i></div>Your moves, in order:<ul>"+lis+"</ul>Then use the dispute summary below on your call or in your letter. Ask billing to put a hold on collections while the bill is under dispute, and write down the name of everyone you talk to. One distinction: some holds are your legal right and some are only requests. If you submitted a complete financial assistance application to a nonprofit hospital, it must suspend extraordinary collection actions while it decides. If you have initiated a federal Good Faith Estimate dispute, the provider cannot collect the disputed amount or charge late fees on it while the dispute is open. A No Surprises Act dispute between your plan and a provider carries no automatic collections hold for you; your protection there is the in network cost sharing cap, so ask billing for a hold in writing anyway. For a billing error dispute a hold is a request, so get the answer in writing.";
  var lines=["MEDICAL BILL DISPUTE SUMMARY","","I am disputing the following on my bill. Please place a hold on collections while this dispute is reviewed:",""];
  hit.forEach(function(it,i){ lines.push((i+1)+". "+it[1]+"."); });
  lines.push("","Please send me a corrected, fully itemized bill, and confirm this dispute and the collections hold in writing.","Name: ______________________   Account: ______________________   Date: ____________");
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
  var lines=["Date: "+new Date().toLocaleDateString("en-US"),"","To: Financial Assistance Department, "+hosp,"From: "+name,"Account: "+acct,"","I am writing to apply for financial assistance for "+amtTxt+".","",mid,"","If your office offers hardship review or a partial discount outside the standard policy, I am asking to be considered for that as well. Please confirm in writing that you received this request.","","Thank you,",name];
  document.getElementById("assist-out").textContent=lines.join(String.fromCharCode(10));
  countEvent("assist-letter");
}

function runPayCalc(){
  var amt=parseFloat(val("p-amount")); var mo=parseFloat(val("p-monthly"));
  var box=document.getElementById("pay-result"); var out=document.getElementById("pay-out");
  if(!val("p-kind")){ flagError("p-kind","Pay calculator not run. First pick what kind of amount this is."); box.className="result warn show"; box.innerHTML="<b>First pick what kind of amount this is</b>, above the amount box. The right move depends on it: contract amounts and Medicare amounts follow different rules than negotiable balances."; return; }
  if(isNaN(amt)||amt<=0){ flagError("p-amount","Pay calculator not run. Enter the amount left on the bill."); box.className="result warn show"; box.innerHTML="<b>Enter the amount left on the bill</b> so the calculator can run."; return; }
  if(val("p-kind")==="medicare-nonassign"){ box.className="result warn show"; box.innerHTML="<b>Check this bill against the federal cap first.</b> A provider who does not accept Medicare assignment still cannot bill unlimited amounts. Federal law caps the charge at the limiting charge: 115 percent of the nonparticipating amount, which is itself 95 percent of the participating approved amount, so the ceiling works out to about 109 percent of the approved amount printed on your Medicare Summary Notice. If the bill is above the cap, dispute the excess in writing. If it is under the cap, the lines can still be wrong, so run the Bill vs EOB matcher in Step 4 with the Summary Notice numbers. Negotiation is the last resort here, not the first move."; out.textContent="No negotiation script generated: check the limiting charge cap first, using the Medicare Summary Notice."; return; }
  if(val("p-kind")==="contract"){ box.className="result warn show"; box.innerHTML="<b>Stop here: this amount is set by your insurance contract.</b> An in network deductible or coinsurance from your EOB is not the hospital's number to discount, and offering a percentage as payment in full can leave you owing the rest. Your real moves are accuracy moves: run the Bill Error Scan above and the Bill vs EOB matcher in Step 4 to make sure the amount itself is right, and run the assistance check, because assistance can apply even when a contract amount is correct."; out.textContent="No negotiation script generated: this is a contract amount. Check it for errors instead, using the Error Scan and the Bill vs EOB matcher."; return; }
  if(val("p-kind")==="medicare"){ box.className="result warn show"; box.innerHTML="<b>Do not negotiate this one.</b> If the provider accepted Medicare assignment, the Medicare approved amount on your Medicare Summary Notice is the ceiling. If the bill asks for more than the Summary Notice says you owe, that is a billing error, not a negotiation. Run the Bill vs EOB matcher in Step 4 using the Summary Notice numbers, and if money is still the problem, ask about Medicare Savings Programs at medicare.gov and free counseling from your State Health Insurance Assistance Program (SHIP) at shiphelp.org."; out.textContent="No negotiation script generated: with Medicare assignment, the Summary Notice amount controls. Correct the bill instead, using the matcher in Step 4."; return; }
  wantAwake();
  var low=Math.round(amt*0.60/5)*5, high=Math.round(amt*0.70/5)*5;
  var months=isNaN(mo)||mo<=0?0:Math.ceil(amt/mo);
  var planTxt=months?(" At "+money(mo)+" a month, the full amount takes about "+months+" months to clear, which is exactly why the lump sum discount matters."):"";
  box.className="result info show";
  box.innerHTML="<span class='result-tag'>Your starting ask</span><strong class='result-figure'>"+money(low)+" to "+money(high)+"</strong><b>A starting ask: "+money(low)+" to "+money(high)+" as a lump sum.</b> That is 30 to 40 percent off "+money(amt)+", a common opening range advocates aim for on negotiable balances. Not every bill can move, and contract amounts usually cannot. The ask costs nothing."+planTxt+" If they will not move on price, take the hospital's own zero interest payment plan at your monthly number, not a medical credit card. Get any agreement in writing before you pay.";
  var lines=["CALL SCRIPT: NEGOTIATING "+money(amt),"","OPENING:","Hi, my name is [your name], account [account number]. Before I pay anything, I have run my bill against my EOB and checked your financial assistance policy. I am calling to settle this account today if we can agree on a fair number.","","YOUR OFFER:","I can pay "+money(low)+" today, in full, if you can accept that as payment in full and send me that agreement in writing before I pay. That closes this account for both of us today.","","IF THEY SAY NO:","What is the best your office can do for a payment in full today? [Listen. Do not bid against yourself.] If that number does not work, what can a supervisor approve? I am asking you to take this to a supervisor and call me back.","","IF THEY OFFER A PAYMENT PLAN INSTEAD:","I will consider a plan only at 0 percent interest, run by the hospital, at "+(isNaN(mo)||mo<=0?"an amount I can actually afford":money(mo)+" a month")+", with no fee and no credit card. Send me the terms in writing first.","","IF THEY PRESSURE YOU:","I am not refusing to pay. I am asking for a fair amount and the agreement in writing. Please note this account as in active negotiation, and note that I asked for a hold on collections while we work this out.","","BEFORE YOU HANG UP:","Please confirm: your name, a reference number for this call, and that a written agreement or a supervisor callback is coming. Thank you."];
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
  if(document.getElementById("t-denied").checked){ out.push("<li><b>Appeal the denial.</b> Most people never appeal, and appealed denials are overturned often enough that filing is always worth it. Go to Step 3 and build your packet now, and note your deadline.</li>"); }
  if(document.getElementById("t-er").checked){ out.push("<li><b>Check No Surprises Act protection.</b> For emergency care, and for providers you did not choose at an in network facility, federal law generally caps what you owe at your in network cost sharing. Ask the insurer to reprocess the claim under those protections, and call the No Surprises Help Desk at 1-800-985-3059 if they refuse. One gap to know: federal law does not cover ground ambulance bills, though some states do, and air ambulance is covered.</li>"); }
  if(document.getElementById("t-gfe").checked){ out.push("<li><b>Compare the bill to your Good Faith Estimate.</b> If the final bill is at least $400 higher than the estimate for that provider, you can use the federal patient provider dispute process. You generally have 120 days from the first bill. Keep the estimate, it is your key document.</li>"); }
  if(document.getElementById("t-mismatch").checked){ out.push("<li><b>Do not pay the difference yet.</b> The amount your EOB lists as patient responsibility is what you should owe. Ask the provider billing office to match the bill to the EOB, in writing, before you pay.</li>"); }
  if(document.getElementById("t-hardship").checked){ out.push("<li><b>Run the assistance check in Step 2 before you pay.</b> A financial assistance write off or discount beats any payment plan.</li>"); }
  var box=document.getElementById("triage-result");
  if(out.length===0){ box.className="result warn show"; box.innerHTML="<b>Nothing checked.</b> If none of these fit, your next step is to request an itemized bill and your EOB, then compare them line by line before paying."; return; }
  box.className="result good show"; box.innerHTML="<b>Your first moves, in order:</b><ul>"+out.join("")+"</ul>";
}

function runAssistance(){
  var size=parseInt(val("hh-size"),10)||1;
  var income=parseFloat(val("hh-income"));
  var box=document.getElementById("assistance-result");
  if(isNaN(income)){ flagError("hh-income","Write-off check not run. Enter your household income."); box.className="result warn show"; box.innerHTML="<b>Enter your household income</b> so the check can run."; return; }
  saveIdentity("a-name",null);
  var base=15960+(size-1)*5680;
  var pct=Math.round(income/base*100);
  var msg="";
  if(pct<=200){ msg="<b>Strong signal: your income is about "+pct+" percent of the 2026 federal poverty level.</b> Many nonprofit hospitals give full financial assistance at or below 200 percent. Federal law requires nonprofit hospitals to have a written assistance policy and to let you apply, but each hospital sets its own income limits, so read its policy for the exact cutoffs. Ask the hospital billing office for its financial assistance policy and application today. You generally have 240 days from your first bill after discharge to apply, and the hospital must pause aggressive collection while it decides a complete application. If the paperwork looks like a lot, the free nonprofit Dollar For (dollarfor.org) will complete and submit the application for you after a short screening."; }
  else if(pct<=300){ msg="<b>Real chance: your income is about "+pct+" percent of the 2026 federal poverty level.</b> Many nonprofit hospitals give partial discounts between 200 and 300 percent. Federal law requires nonprofit hospitals to have a written assistance policy and to let you apply, but each hospital sets its own income limits, so read its policy for the exact cutoffs. Ask for the financial assistance policy and application, and apply even if you are insured. Underinsured patients qualify at many hospitals. You generally have 240 days from your first bill after discharge to apply, and the hospital must pause aggressive collection while it decides a complete application. If the paperwork looks like a lot, the free nonprofit Dollar For (dollarfor.org) will complete and submit the application for you after a short screening."; }
  else { msg="<b>Your income is about "+pct+" percent of the 2026 federal poverty level.</b> That is above the range most hospitals use for income based assistance. Still ask for two things: an itemized bill review, and a prompt pay or hardship discount. Hospitals grant exceptions that never appear on a website."; }
  var orgNote=""; var org=val("hh-org");
  if(org==="forprofit"){ orgNote="<br><b>Important:</b> you marked this bill as a for profit hospital or doctor group. Federal law does not require them to have a financial assistance policy, so treat this as a discount request, not a policy right. Ask anyway. Many give discounts that never appear on a website."; }
  else if(org==="unsure"){ orgNote="<br><b>One check first:</b> this math assumes a nonprofit hospital, because federal law requires nonprofit hospitals to have assistance policies. If your bill is from a for profit hospital or a separate doctor group, no federal policy stands behind it and the ask becomes a discount request. The hospital name on the bill plus a quick search for its financial assistance policy will tell you which you have."; }
  if(org==="forprofit"){
    msg=msg.replace("Federal law requires nonprofit hospitals to have a written assistance policy and to let you apply, but each hospital sets its own income limits, so read its policy for the exact cutoffs. ","")
             .replace("You generally have 240 days from your first bill after discharge to apply, and the hospital must pause aggressive collection while it decides a complete application. ","Ask for any assistance or discount policy in writing anyway, and get the answer in writing. ");
  }
  var medLine="<br>On Medicare? Also ask about Medicare Savings Programs at medicare.gov and free counseling from your State Health Insurance Assistance Program (SHIP) at shiphelp.org.";
  box.className="result good show"; box.innerHTML=msg+orgNote+medLine+"<br><span class='small'>Math shown: poverty level for a household of "+size+" is $"+base.toLocaleString()+" under the 2026 HHS guidelines for the 48 contiguous states and DC. Alaska and Hawaii use higher amounts.</span>";
}

function calcDeadline(){
  var letterDate=val("f-deadline");
  var denialDate=val("f-denial-date");
  var box=document.getElementById("deadline-result");
  var target=null;
  var plan=document.getElementById("f-plan").value;
  var win=180, winNote=" This date uses the common 180 day internal appeal window for private and Marketplace plans. Your denial letter controls if it gives a different date.";
  var dlLabel="Insurance appeal deadline";
  if(plan==="medicareadv"){ win=60; winNote=" This date uses the standard 60 day window to ask a Medicare Advantage plan for reconsideration. Your denial letter controls if it gives a different date."; }
  else if(plan==="medicaidffs"){ win=90; winNote=" That is the federal ceiling for fee for service Medicaid: the state must give you a reasonable time to request a fair hearing, not more than 90 days from the date the notice of action was mailed (42 CFR 431.221(d)). The deadline estimate printed on your notice controls. There is no plan appeal first with fee for service."; dlLabel="State fair hearing request deadline"; }
  else if(plan==="medicare"){ win=120; winNote=" This date uses the standard 120 day window to ask Original Medicare for a redetermination. Your denial notice controls if it gives a different date."; }
  else if(plan==="medicaid"){ win=60; winNote=" This date uses the federal standard 60 calendar day window to appeal to your Medicaid managed care plan (42 CFR 438.402(c)(2)(ii)). If the plan upholds its decision, your state must allow no less than 90 and no more than 120 calendar days from the plan's notice of resolution to request a state fair hearing (42 CFR 438.408(f)(2)), and that notice states your exact date. Your denial letter controls if it gives a different date."; }
  if(letterDate){ target=new Date(letterDate+"T12:00:00"); }
  else if(denialDate){ target=new Date(denialDate+"T12:00:00"); target.setDate(target.getDate()+win); }
  if(!target){ box.className="result warn"; box.innerHTML=""; return; }
  setDeadline(target,dlLabel);
  var today=new Date(); today.setHours(12,0,0,0);
  var days=Math.ceil((target-today)/86400000);
  box.className="result warn show";
  if(days<0){
    if(plan==="medicaidffs"){ box.innerHTML="<b>That deadline has passed on paper.</b> Contact your state Medicaid agency's fair hearings office today anyway. States set their own rules for late requests, and the hearings office can tell you whether yours can still be heard."; }
    else if(plan==="medicare"||plan==="medicareadv"){ box.innerHTML="<b>That deadline has passed on paper.</b> Call 1-800-MEDICARE (1-800-633-4227) today anyway. Late appeals can be accepted for good cause under Medicare's rules, and further appeal levels may still be open."; }
    else { box.innerHTML="<b>That deadline has passed on paper.</b> Call the insurer and your state department of insurance today anyway. Late appeals are occasionally accepted, and external review rights may still be open."; }
  }
  else { box.innerHTML="<b>Your appeal deadline target: "+target.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})+"</b>, about "+days+" days from today. File well before this date and keep proof of delivery."+(letterDate?"":winNote); }
}

function buildLetter(){
  countEvent(SAMPLE_DEMO ? "sample-letter" : "appeal-letter");
  var r=REASONS[val("f-reason")||"other"];
  var today=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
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
  if(val("f-plan")==="medicaidffs"){ lines.push(""); lines.push("My Medicaid is fee for service, so there is no plan appeal first. I am requesting a state fair hearing on this denial. Federal rules require the state to give me a reasonable time, not more than 90 days from the date the notice of action was mailed, to make this request (42 CFR 431.221(d)). The deadline estimate printed on my notice controls."); }
  if(val("f-facts")){ lines.push(""); lines.push("Facts I want considered in this review: "+val("f-facts")); }
  lines.push("");
  lines.push(val("f-plan")==="medicaidffs" ? "Please send me, free of charge, a copy of the documents and criteria relied on in this denial, and written notice of the hearing decision and of my further appeal rights (42 CFR 431.245 and 431.246)." : "Please send me, free of charge, a copy of the documents and criteria relied on in this denial, and written notice of your decision and of my external review rights if the denial stands.");
  if(val("f-plan")!=="medicaidffs"){ lines.push(""); lines.push("Please also tell me the name and credentials of the reviewer who made this decision, and whether that reviewer is a physician in the same specialty as the treating provider. If the denial stands, I ask that you offer the treating provider a peer to peer review with your medical director. Please answer within the response time my plan and applicable law give you, and state that deadline in your reply."); }
  lines.push("");
  lines.push("Thank you for your time. Please contact me if anything further is needed to process this appeal before my deadline.");
  lines.push("");
  lines.push("Sincerely,");
  lines.push(val("f-name")||"[Your name]");
  document.getElementById("letter").textContent=lines.join("\n");
  saveIdentity("f-name","f-provider"); announce("Appeal letter built. The letter, your deadline, and a records checklist are in Step 3.");
  var list=r.list.map(function(i){return "<li>"+i+"</li>";}).join("");
  if(val("f-plan")==="medicaidffs"){ setTimeout(function(){ var c=document.getElementById("checklist"); if(c) c.innerHTML+="<p class='small'>This letter is a request you make on your own behalf. A legal aid office can review it free before you file: LawHelp.org.</p>"; },0); }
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
  if(navigator.clipboard){ navigator.clipboard.writeText(t).then(function(){ announce("Copied to your clipboard."); }); }
  else { announce("Copy is not available in this browser. Select the text and copy it manually."); }
}
function calcExternal(){
  var fd=val("x-final-date"); var box=document.getElementById("x-result");
  if(!fd){ box.className="result info show"; box.innerHTML="Enter the date on your final denial letter first."; return; }
  var d=new Date(fd+"T12:00:00"); d.setMonth(d.getMonth()+4);
  var today=new Date(); today.setHours(12,0,0,0);
  setDeadline(d,"External review request deadline");
  var days=Math.ceil((d-today)/86400000);
  box.className="result warn show";
  if(days<0){ box.innerHTML="<b>That 4 month target has passed on paper.</b> The federal external review window has no general good cause extension. Some state run processes set their own rules, so check yours with your state department of insurance today. Your remaining options are any internal appeal that is still open, a complaint to your state insurance department, and negotiating the bill directly."; }
  else { box.innerHTML="<span class='result-tag'>Your deadline</span><strong class='result-figure'>"+d.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})+"</strong><b>Your external review request target: "+d.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})+"</b>, about "+days+" days from today. That uses the federal 4 month standard from your final denial date. Some states set shorter windows, so check the deadline printed in your final denial letter and use the earlier date if they differ."; }
}
function buildItemized(){
  countEvent("itemized-letter");
  var name=val("w-name")||"[Your name]"; var prov=val("w-provider")||"[Provider billing office]"; var acct=val("w-account");
  var today=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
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
var BILL_STATUSES=["Just got it","Checking the bill","Appeal sent","Waiting on a decision","Asked for financial assistance","Negotiating with billing","In collections","Lawsuit / court papers","Done: paid","Done: not owed"];
function loadBills(){ try{ return JSON.parse(localStorage.getItem("dueeasyBillsV1")||"[]"); }catch(e){ return []; } }
function storeBills(b){ try{ localStorage.setItem("dueeasyBillsV1", JSON.stringify(b)); }catch(e){} }
function addBill(){
  var provEl=document.getElementById("b-provider"), amtEl=document.getElementById("b-amount");
  if(provEl&&amtEl&&!provEl.value.trim()&&!amtEl.value.trim()){
    amtEl.setAttribute("aria-invalid","true");
    announce("Add at least the provider or the amount first.");
    provEl.focus(); return;
  }
  var prov=val("b-provider"); var amt=parseFloat(val("b-amount"))||0;
  if(!prov && !amt){ announce("Add at least the provider or the amount first."); return; }
  var b=loadBills();
  b.unshift({id:Date.now(), provider:prov||"[Provider]", amount:amt, status:val("b-status")||"Just got it", deadline:val("b-deadline"), note:val("b-note")});
  storeBills(b); renderBills();
  announce("Bill saved. "+(prov||"A bill")+" is now tracked.");
  document.getElementById("b-provider").value=""; document.getElementById("b-amount").value=""; document.getElementById("b-deadline").value=""; document.getElementById("b-note").value="";
}
function setBillStatus(id, st){ var b=loadBills(); for(var i=0;i<b.length;i++){ if(b[i].id===id){ b[i].status=st; announce('Status updated for '+b[i].provider+' to '+st+'.'); } } storeBills(b); renderBills(); }
function deleteBill(id){ var b=loadBills(); var gone=b.filter(function(x){ return x.id===id; })[0]; b=b.filter(function(x){ return x.id!==id; }); storeBills(b); renderBills(); if(gone) announce('Removed '+gone.provider+', '+money(gone.amount)+', from your tracker.'); }
function exportBills(){
  saveBlob(new Blob([JSON.stringify(loadBills(),null,2)],{type:"application/json"}),"dueeasy-bills-backup.json");
}
function importBills(input){
  var f=input.files&&input.files[0]; if(!f) return;
  var r=new FileReader();
  r.onload=function(){ try{ var arr=JSON.parse(r.result); if(!Array.isArray(arr)) throw new Error("bad"); storeBills(arr); renderBills(); announce("Backup restored. Your bills list now matches the file."); }catch(e){ announce("That file could not be read as a DueEasy bills backup."); } input.value=""; };
  r.readAsText(f);
}
function eraseBills(){
  if(confirm("Erase your saved bills from this browser? This cannot be undone. Download a backup first if you might want them back.")){ storeBills([]); renderBills(); }
}
function shareSite(btn){
  countEvent("share-site");
  var data={title:'DueEasy',text:'Free tools to check a medical bill before you pay it. Runs on your device, nothing is uploaded.',url:'https://dueeasy.com/?src=share-site'};
  if(navigator.share){navigator.share(data).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(data.text+' '+data.url).then(function(){var o=btn.textContent;btn.textContent='Link copied';setTimeout(function(){btn.textContent=o;},1800);});}
}
var __outcomeRange='';
var OUTCOME_SHARE={none:'I am working through a medical bill with a free tool that runs on my device. Nothing I type is uploaded.',
under100:'My medical bill dropped by under $100 after I checked it with a free tool. Runs on your device, nothing uploaded.',
'100-500':'My medical bill dropped by $100 to $500 after I checked it with a free tool. Runs on your device, nothing uploaded.',
'500-2000':'My medical bill dropped by $500 to $2,000 after I checked it with a free tool. Runs on your device, nothing uploaded.',
over2000:'My medical bill dropped by over $2,000 after I checked it with a free tool. Runs on your device, nothing uploaded.'};
function shareOutcome(){
  countEvent("share-outcome");
  var t=OUTCOME_SHARE[__outcomeRange]||OUTCOME_SHARE.none;
  if(navigator.share){navigator.share({title:'DueEasy',text:t,url:'https://dueeasy.com/?src=share-outcome'}).catch(function(){});}
  else if(navigator.clipboard){navigator.clipboard.writeText(t+' https://dueeasy.com/?src=share-outcome');var b=document.getElementById('outcome-share');b.textContent='Result text copied';setTimeout(function(){b.textContent='Share your result (no details, just the range)';},1800);}
}
function reportOutcome(kind,btn){
  announce("Thank you. Your answer was counted anonymously.");
  countEvent("outcome-"+kind);
  var row=document.getElementById("outcome-row");
  if(row){ row.querySelectorAll("button").forEach(function(b){ b.disabled=true; }); }
  var t=document.getElementById("outcome-thanks");
  if(t) t.textContent="Thank you. Counted anonymously. Nothing about your bill was sent.";
  __outcomeRange=kind;
  var sb=document.getElementById("outcome-share"); if(sb) sb.style.display="inline-block";
}
function renderBills(){
  var b=loadBills(); var list=document.getElementById("bills-list"); var sum=document.getElementById("bills-summary");
  var activeId=null, activeKind=null;
  var ae=document.activeElement;
  if(ae&&list.contains(ae)){ var card=ae.closest("[data-bill-id]"); if(card){ activeId=card.getAttribute("data-bill-id"); activeKind=(ae.tagName==="SELECT")?"select":"button"; } }
  if(!b.length){ list.innerHTML='<div class="emptybox"><b>No bills saved yet</b><br><span class="small">Bills you add will show up here with their deadlines. Add the first one above.</span></div>'; sum.style.display="none"; return; }
  b=b.slice().sort(function(x,y){ var xd=x.status.indexOf("Done:")===0, yd=y.status.indexOf("Done:")===0; if(xd!==yd) return xd?1:-1; if(x.deadline&&y.deadline) return x.deadline<y.deadline?-1:1; if(x.deadline) return -1; if(y.deadline) return 1; return 0; });
  var open=0, openCount=0;
  var html="";
  b.forEach(function(x){
    var done=x.status.indexOf("Done:")===0;
    if(!done){ open+=Number(x.amount||0); openCount++; }
    var opts=BILL_STATUSES.map(function(st){ return '<option'+(st===x.status?' selected':'')+'>'+st+'</option>'; }).join("");
    html+='<div class="card" data-bill-id="'+x.id+'" style="box-shadow:none;margin:10px 0;padding:14px 16px">'
      +'<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:baseline"><b style="font-size:17px">'+x.provider+'</b><span style="font-size:20px;font-weight:800">'+money(x.amount)+'</span></div>'
      +(x.deadline?(function(){ var days=Math.round((new Date(x.deadline+"T12:00:00")-new Date(new Date().setHours(0,0,0,0)))/86400000); var chip=days<0?"background:#f6c9c0;color:#7a1f14":days<=14?"background:#ffe1a8;color:#5e3d05":"background:#fff6e6;color:#5e3d05"; var left=days<0?Math.abs(days)+" day"+(days===-1?"":"s")+" ago":days===0?"today":days===1?"1 day left":days+" days left"; return '<div class="small" style="margin-top:4px">Deadline to watch: <span style="'+chip+';padding:2px 8px;border-radius:6px;font-weight:700">'+fmtDate(x.deadline)+' ('+left+')</span></div>'; })():'')
      +(x.note?'<div class="small">'+x.note+'</div>':'')
      +'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center"><label class="sr-only" for="bill-status-'+x.id+'">Status for '+x.provider+'</label><select id="bill-status-'+x.id+'" onchange="setBillStatus('+x.id+', this.value)">'+opts+'</select>'
      +'<button type="button" class="ghost" aria-label="Remove '+x.provider+', '+money(x.amount)+'" onclick="deleteBill('+x.id+')">Remove</button></div></div>';
  });
  list.innerHTML=html;
  if(activeId){
    var repl=list.querySelector('[data-bill-id="'+activeId+'"] '+(activeKind==="select"?"select":"button"));
    if(repl) repl.focus();
    else if(activeKind==="button"){ sum.setAttribute("tabindex","-1"); sum.focus(); }
  }
  sum.style.display="block";
  sum.innerHTML="<b>"+b.length+" bill"+(b.length===1?"":"s")+" tracked.</b> Still open: "+openCount+" totaling "+money(open)+".";
}
if(document.getElementById('bills-list')){ renderBills(); }
prefillIdentity();
function saveLocal(){
  var data={}; FIELDS.forEach(function(id){ data[id]=val(id); });
  try{ localStorage.setItem("byp-appeal",JSON.stringify(data)); announce("Saved in this browser, on this device only."); }catch(e){ announce("Saving is not available in this browser."); }
}
function clearLocal(){
  try{ ["byp-appeal","dueeasyIdentity","dueeasyBillsV1","dueeasyDeadlinesV1","dueeasyMatchRows","dueeasyGfeRows","dueeasyGfeMain","dueeasyPath","dueeasyMedMode"].forEach(function(k){ localStorage.removeItem(k); }); PACKET_DEADLINES={}; window.__lastDeadline=null; }catch(e){}
  try{ renderBills(); }catch(e){}
  try{ renderHomeBase(); }catch(e){}
  FIELDS.forEach(function(id){ document.getElementById(id).value=""; });
  document.getElementById("letter").textContent="Your letter will appear here.";
  document.getElementById("checklist").textContent="Your checklist will appear here after you build your packet.";
  announce("Erased.");
}
function loadSample(){
  SAMPLE_DEMO=true;
  document.getElementById("f-name").value="Jordan Smith";
  document.getElementById("f-insurer").value="Blue Cross";
  document.getElementById("f-member").value="TEST123";
  document.getElementById("f-claim").value="CLM998877";
  document.getElementById("f-provider").value="St. Augustine Imaging";
  document.getElementById("f-service").value="MRI of the lower back";
  document.getElementById("f-dos").value="2026-09-20";
  document.getElementById("f-denial-date").value="2026-10-01";
  document.getElementById("f-plan").value="private";
  document.getElementById("f-reason").value="mednec";
  document.getElementById("f-facts").value="I did 8 weeks of physical therapy first and my pain got worse. My doctor documented this in my chart.";
  document.getElementById("f-deadline").value="";
  buildLetter();
  SAMPLE_DEMO=false;
  document.getElementById("appeal").scrollIntoView({behavior:"smooth"});
}

function money(n){ return "$"+Number(n||0).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}); }

function addMatchRow(data){
  data=data||{};
  var wrap=document.getElementById("match-rows");
  var row=document.createElement("div"); row.className="mrow";
  var rn=(window.__mrowSeq=(window.__mrowSeq||0)+1);
  row.setAttribute("role","group"); row.setAttribute("aria-label","Bill line "+rn);
  row.innerHTML=
    "<div><label for='match-"+rn+"-code'>Code</label><input id='match-"+rn+"-code' class='m-code' inputmode='numeric' enterkeyhint='next' placeholder='70551' value='"+(data.code||"")+"'></div>"+
    "<div><label for='match-"+rn+"-desc'>What the line says</label><input id='match-"+rn+"-desc' class='m-desc' enterkeyhint='next' placeholder='MRI brain' value='"+(data.desc||"")+"'></div>"+
    "<div><label for='match-"+rn+"-date'>Date</label><input id='match-"+rn+"-date' class='m-date' type='date' enterkeyhint='next' value='"+(data.date||"")+"'></div>"+
    "<div><label for='match-"+rn+"-billed'>Billed ($)</label><input id='match-"+rn+"-billed' class='m-billed' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01' value='"+(data.billed||"")+"'></div>"+
    "<div><label for='match-"+rn+"-eob'>EOB: you owe ($)</label><input id='match-"+rn+"-eob' class='m-eob' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01' value='"+(data.eob||"")+"'></div>"+
    "<div><label for='match-"+rn+"-bill'>Bill: you owe ($)</label><input id='match-"+rn+"-bill' class='m-bill' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01' value='"+(data.bill||"")+"'></div>"+
    "<button type='button' class='rm' aria-label='Remove bill line "+rn+"' onclick='this.parentElement.remove()'>Remove</button>";
  wrap.appendChild(row);
}

function loadMatchSample(){
  document.getElementById("match-rows").innerHTML="";
  addMatchRow({code:"70551",desc:"MRI brain without contrast",date:"2026-09-20",billed:"2400",eob:"450",bill:"450"});
  addMatchRow({code:"70551",desc:"MRI brain without contrast",date:"2026-09-20",billed:"2400",eob:"0",bill:"2400"});
  addMatchRow({code:"80053",desc:"Blood panel",date:"2026-09-20",billed:"310",eob:"42",bill:"95"});
}

function runMatcher(){
  var rows=document.querySelectorAll("#match-rows .mrow");
  var box=document.getElementById("match-result");
  var script=document.getElementById("match-script");
  if(rows.length===0){ box.className="result warn show"; box.innerHTML="<b>No lines yet.</b> Add at least one bill line, or load the sample lines."; return; }
  var seen={}, flags=[], totBilled=0, totEOB=0, totBill=0, problems=0, skipped=0;
  rows.forEach(function(r,i){
    var code=r.querySelector(".m-code").value.trim();
    var desc=r.querySelector(".m-desc").value.trim()||"line "+(i+1);
    var date=r.querySelector(".m-date").value;
    var billed=parseFloat(r.querySelector(".m-billed").value)||0;
    var eob=parseFloat(r.querySelector(".m-eob").value)||0;
    var bill=parseFloat(r.querySelector(".m-bill").value)||0;
    if(!r.querySelector(".m-billed").value && !r.querySelector(".m-eob").value && !r.querySelector(".m-bill").value){ skipped++; return; }
    totBilled+=billed; totEOB+=eob; totBill+=bill;
    var key=(code+"|"+date+"|"+billed).toLowerCase();
    if(code && seen[key]){ flags.push("<li><b>Possible duplicate on line "+(i+1)+":</b> code "+code+" on "+(date||"the same date")+" billed at "+money(billed)+" matches line "+seen[key]+". Ask the billing office to prove both lines were performed, or remove one.</li>"); problems++; }
    else if(code){ seen[key]=i+1; }
    if(bill>eob){ flags.push("<li><b>Line "+(i+1)+" ("+desc+") asks for more than the EOB:</b> bill says you owe "+money(bill)+", EOB says "+money(eob)+". Difference: "+money(bill-eob)+". The EOB amount is what you should owe for an in network claim.</li>"); problems++; }
    if(billed>0 && eob===0 && bill===0){ flags.push("<li><b>Line "+(i+1)+" ("+desc+") is fully covered on the EOB.</b> Good, nothing owed. Keep the EOB in case a later bill asks for it.</li>"); }
  });
  var diff=totBill-totEOB;
  var html=(totBill>totEOB?"<span class='result-tag'>Do not pay the difference yet</span><strong class='result-figure'>"+money(totBill-totEOB)+" gap</strong>":"<span class='result-tag'>Totals</span>")+"<b>Totals:</b> billed "+money(totBilled)+". Your EOB says you owe "+money(totEOB)+" in total. The bill asks you for "+money(totBill)+".";
  if(skipped>0){ html+="<br><b>"+skipped+" blank line"+(skipped===1?" was":"s were")+" left out.</b> Add the amounts for those lines and run it again to include them."; }
  announce("Matcher finished. The bill asks for "+money(totBill)+" against "+money(totEOB)+" on the EOB.");
  if(diff>0){ html+="<br><b>Gap to dispute before paying: "+money(diff)+".</b>"; }
  if(flags.length){ html+="<ul>"+flags.join("")+"</ul>"; }
  else { html+="<br>No duplicate lines and no bill vs EOB gaps found in what you entered. That is a good sign, not a guarantee. Check the lines against what care you actually received."; }
  box.className="result "+(problems>0?"warn":"good")+" show"; box.innerHTML=html;
  var nm=val("f-name")||"a patient";
  var lines=[];
  lines.push("Phone script, provider billing office:");
  lines.push("");
  lines.push("\"Hi, my name is "+nm+". I am calling about my bill before I pay it. I compared it line by line with my Explanation of Benefits.");
  if(diff>0){ lines.push("Your bill says I owe "+money(totBill)+", but my EOB says my patient responsibility is "+money(totEOB)+". That is a difference of "+money(diff)+"."); }
  if(problems>0){ lines.push("I also found "+problems+" line problem"+(problems===1?"":"s")+", including possible duplicate or mismatched lines. I can read you the exact lines."); }
  lines.push("Please correct the bill to match the EOB and send me an updated itemized bill. Please also note the account so it does not go to collections while this is being fixed, and give me a reference number for this call. Thank you.\"");
  lines.push("");
  lines.push("Write down: the name of the person you spoke with, the date and time, the reference number, and what they promised, with a date.");
  script.textContent=lines.join("\n");
}

function copyScript(){
  var t=document.getElementById("match-script").textContent;
  if(navigator.clipboard){ navigator.clipboard.writeText(t).then(function(){ announce("Script copied to your clipboard."); }); }
  else { announce("Copy is not available in this browser. Select the script text and copy it manually."); }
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
  d.setAttribute("role","group"); d.setAttribute("aria-label","Provider "+n);
  d.innerHTML="<div><label for='gx-"+seq+"-provider'>Provider "+n+"</label><input id='gx-"+seq+"-provider' class='gx-provider' enterkeyhint='next' placeholder='Example: Anesthesia group'></div><div><label for='gx-"+seq+"-est'>Their estimate ($)</label><input id='gx-"+seq+"-est' class='gx-est' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01'></div><div><label for='gx-"+seq+"-bill'>Their final bill ($)</label><input id='gx-"+seq+"-bill' class='gx-bill' type='number' enterkeyhint='next' inputmode='decimal' min='0' step='0.01'></div><div><label for='gx-"+seq+"-date'>Date of their first bill</label><input id='gx-"+seq+"-date' class='gx-date' type='date' enterkeyhint='next'></div>";
  d.innerHTML+="<div><label>&nbsp;</label><button type='button' class='ghost' aria-label='Remove provider "+n+" bill' onclick='this.parentNode.parentNode.remove()'>Remove this bill</button></div>";
  wrap.appendChild(d);
}
function runGFE(){
  saveIdentity("g-name","g-provider");
  var est=parseFloat(val("g-estimate")), bill=parseFloat(val("g-bill")), bd=val("g-billdate"), prov=val("g-provider")||"the provider";
  var box=document.getElementById("gfe-result");
  var outEl=document.getElementById("gfe-out"); outEl.value="";
  if(isNaN(est)||isNaN(bill)){
    if(isNaN(est)) flagError("g-estimate","Estimate check not run. Enter the estimate amount first.");
    else flagError("g-bill","Estimate check not run. Enter the final bill amount.");
    box.className="result warn show"; box.innerHTML="<b>Enter both amounts</b> so the gap can be checked."; return; }
  var rows=[{prov:prov, est:est, bill:bill, date:bd}];
  var incomplete=false;
  document.querySelectorAll(".gx-row").forEach(function(r){
    var e=parseFloat(r.querySelector(".gx-est").value), b=parseFloat(r.querySelector(".gx-bill").value), pv=r.querySelector(".gx-provider").value||"another provider", dt=r.querySelector(".gx-date").value;
    if(!isNaN(e)&&!isNaN(b)) rows.push({prov:pv, est:e, bill:b, date:dt});
    else if(!isNaN(e)||!isNaN(b)) incomplete=true;
  });
  var today=new Date(); today.setHours(12,0,0,0);
  rows.forEach(function(r){
    r.gap=r.bill-r.est; r.deadline=""; r.expired=false;
    if(r.date){ var d=new Date(r.date+"T12:00:00"); d.setDate(d.getDate()+120); r.deadline=d.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}); r.expired=d<today; if(r.gap>=400 && !r.expired) setDeadline(d,"GFE dispute deadline: "+r.prov); }
  });
  var lines=rows.map(function(r){
    var t="<b>"+r.prov+": gap "+money(r.gap)+"</b>, "+(r.gap>=400?"clears the $400 threshold.":"under the $400 threshold, so the federal dispute generally does not apply to this bill.");
    if(r.gap>=400 && r.deadline) t+= r.expired? " Its 120 day deadline was <b>"+r.deadline+"</b>, which has passed. The federal window is closed for this bill, so the remaining moves are negotiating directly with the provider and a complaint to your state consumer protection office." : " Its 120 day deadline: <b>"+r.deadline+"</b>.";
    return t;
  });
  if(incomplete) lines.push("<b>One added provider row was incomplete and was not tested.</b> Fill in both amounts for that provider, or leave the whole row blank.");
  var winners=rows.filter(function(r){ return r.gap>=400; });
  if(!winners.length){
    box.className="result info show";
    box.innerHTML="<span class='result-tag'>Under the dispute threshold</span>"+lines.join("<br>")+"<br>You can still ask each provider to explain every line above the estimate and request a hardship or prompt pay discount. If you believe a bill was tested wrong, the No Surprises Help Desk, 1-800-985-3059, can walk through the rules (45 CFR 149.610 and 149.620) with you.";
    return;
  }
  var letters=winners.map(function(r){ return gfeLetter(r.prov, r.est, r.bill, r.date, r.deadline, r.expired); });
  outEl.value=letters.join(String.fromCharCode(10)+String.fromCharCode(10)+"----- NEXT PROVIDER -----"+String.fromCharCode(10)+String.fromCharCode(10));
  box.className="result good show";
  winners.forEach(function(r){ if(!r.date){ lines.push("<b>No deadline calculated for "+r.prov+":</b> no first bill date was entered. The 120 day clock runs from that bill's date, so enter it above and run the check again to get the deadline."); } });
  box.innerHTML="<span class='result-tag'>Over the $400 dispute threshold</span>"+lines.join("<br>")+"<br><br>Next steps: 1. Call the billing office and ask them to honor the estimate or explain the gap in writing. 2. If they will not fix it, file the federal patient provider dispute through HHS: <a class='nextstep' href='https://www.cms.gov/nosurprises/consumers' target='_blank' rel='noopener'>Go to the HHS dispute page<span class='sr-only'> (opens in a new tab)</span></a>. Filing opens a case with HHS, not with the provider. On that page, choose the dispute option for uninsured or self pay patients. Prefer the phone? The No Surprises Help Desk, 1-800-985-3059, can open it with you. Mailing the letter below does not file anything and does not stop the clock. 3. One letter per clearing provider is built below, each with its own date and deadline, ready to copy. Keep the Good Faith Estimate, the itemized bill, and the first bill date together. Filing costs a $25 federal fee. CMS calls it non refundable, but if the decision lowers your bill, the $25 comes off what you owe, so you get it back as a credit. Collections and late fees on the disputed amount must pause while the dispute is open. The rules: Good Faith Estimates at 45 CFR 149.610, the dispute process at 45 CFR 149.620.";
}

function packetPart(title, text){
  if(!text) return "";
  var t=String(text).trim();
  if(!t) return "";
  var placeholders=["Your letter will appear here.","Your call script will appear here after you check the bill.","Your request letter will appear here.","Your call script will appear here.","Your dispute summary will appear here after you run the scan.","Your numbers and call script will appear here."];
  for(var i=0;i<placeholders.length;i++){ if(t===placeholders[i]) return ""; }
  return "<h2>"+title+"</h2><pre>"+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</pre>";
}
function buildPacket(){
  var parts=[];
  if(QUICK_VERDICT){ parts.push(packetPart("Quick check verdict", QUICK_VERDICT)); }
  var dl=document.getElementById("deadline-result");
  if(dl && dl.className.indexOf("show")>=0){ parts.push(packetPart("Appeal deadline", dl.innerText)); }
  parts.push(packetPart("Appeal letter", letterText()));
  var cl=document.getElementById("checklist");
  if(cl && cl.innerText && cl.innerText.indexOf("will appear here")<0){ parts.push(packetPart("Records checklist: send these with your appeal", cl.innerText)); }
  var mr=document.getElementById("match-result");
  if(mr && mr.className.indexOf("show")>=0){ parts.push(packetPart("Bill vs EOB matcher results", mr.innerText)); }
  parts.push(packetPart("Provider call script (bill matching)", document.getElementById("match-script").textContent));
  parts.push(packetPart("Bill Error Scan dispute summary", document.getElementById("scan-out").textContent));
  parts.push(packetPart("What should I pay: numbers and call script", document.getElementById("pay-out").textContent));
  var gf=document.getElementById("gfe-result");
  if(gf && gf.className.indexOf("show")>=0){ parts.push(packetPart("Good Faith Estimate check", gf.innerText)); }
  var go=document.getElementById("gfe-out"); if(go && go.value){ parts.push(packetPart("Good Faith Estimate dispute letter", go.value)); }
  var gfcItems=[]; ["gfc-1","gfc-2","gfc-3","gfc-4"].forEach(function(id){ var c=document.getElementById(id); if(c&&c.checked) gfcItems.push("[x] "+c.parentNode.textContent.trim()); });
  if(gfcItems.length){ parts.push(packetPart("Good Faith Estimate filing checklist: what you confirmed you have", gfcItems.join("\n"))); }
  var xr=document.getElementById("x-result");
  if(xr && xr.className.indexOf("show")>=0){ parts.push(packetPart("External review deadline", xr.innerText)); }
  parts.push(packetPart("Itemized bill request letter", document.getElementById("itemized-out").textContent));
  parts.push(packetPart("Negotiation call script", document.getElementById("negotiation-out").textContent));
  var bills=loadBills();
  if(bills.length){
    var bl=bills.map(function(x){ return (x.provider||"[Provider]")+" - "+money(x.amount)+" - "+x.status+(x.deadline?(" - deadline "+fmtDate(x.deadline)):"")+(x.note?(" - "+x.note):""); });
    parts.push(packetPart("My tracked bills", bl.join("\n")));
  }
  parts=parts.filter(function(p){ return p!==""; });
  var box=document.getElementById("packet-result");
  if(!parts.length){
    box.className="result warn show";
    box.innerHTML="<b>Nothing to pack yet.</b> Run at least one check first: the 60 second check at the top is the fastest. The sample case counts too, tap Load the sample case in Step 3 and then build the packet.";
    return;
  }
  countEvent("action-packet");
  var today=new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});
  var dlEntries=Object.keys(PACKET_DEADLINES).map(function(k){ return {label:k, iso:PACKET_DEADLINES[k].iso, text:PACKET_DEADLINES[k].text}; }).filter(function(e){ return e.iso; }).sort(function(a,b){ return a.iso<b.iso?-1:1; });
  var dlBox=dlEntries.length?("<div class='deadlines'><h2>Your deadlines</h2>"+dlEntries.map(function(e){ return "<p style='margin:4px 0'><b>"+e.label+":</b> "+e.text+"</p>"; }).join("")+"<p class='small'>Estimates from the dates you entered. Your letters and plan documents control.</p></div>"):"";
  var doc="<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><title>DueEasy Action Packet</title><style>body{font-family:Georgia,serif;max-width:720px;margin:32px auto;padding:0 20px;color:#1c2b33;line-height:1.55}h1{font-size:26px}h2{font-size:18px;margin-top:28px;border-bottom:1.5px solid #0a5e5d;padding-bottom:4px}pre{white-space:pre-wrap;font-family:inherit;font-size:16px}.small{color:#5a6d76;font-size:13px}.banner{background:#063f3e;color:#fff;padding:18px 22px;border-radius:10px;margin-bottom:18px}.banner h1{margin:0;color:#fff}.banner p{margin:4px 0 0;color:#cfe8e4}.deadlines{border:2px solid #0a5e5d;border-radius:10px;padding:12px 18px;margin:0 0 18px}.deadlines h2{border:none;margin:0 0 6px}.referral{page-break-before:always;border:2px solid #0a5e5d;border-radius:10px;padding:22px;margin-top:30px}</style></head><body>"
    +"<div class='banner'><h1>DueEasy Action Packet</h1><p>Free bill checks, letters, and deadlines from dueeasy.com</p></div>"+dlBox+"<p class='small'>Built "+today+" at dueeasy.com. General information only, not legal, medical, or financial advice. Your denial letter and plan documents control your exact rights and deadlines. Keep a copy of everything you send, and send appeals in a way that gives you proof of delivery.</p>"
    +parts.join("")
    +"<h2>Before you mail anything</h2><p>[ ] Keep a copy of everything you send.<br>[ ] Send appeals in a way that gives you proof of delivery.<br>[ ] Put every deadline in your calendar, or download the reminder files from the tools.<br>[ ] Note each call: date, name, and what was promised.</p>"
    +"<div class='referral'><h2 style='border:none;margin-top:0'>Know someone else fighting a medical bill?</h2><p>DueEasy is free, needs no account, and never sees the bill: every check runs in the visitor's own browser. Send them the address below, or hand them this page.</p><p style='font-size:24px;font-weight:bold;color:#0a5e5d'>dueeasy.com</p><img src='https://dueeasy.com/qr-packet.png' alt='QR code that opens dueeasy.com' width='120' height='120'></div>"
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
    box.innerHTML="<b>No deadline found.</b> Deadlines come from Step 3 (appeal), the Good Faith Estimate checker, Step 6 (external review), or any deadline you saved in the My Bills tracker. Add or calculate one, then download the reminder.";
    return;
  }
  function dstr(iso, addDays){ var d=new Date(iso+"T12:00:00"); d.setDate(d.getDate()+(addDays||0)); return toISODate(d).replace(/-/g,""); }
  var evs=keys.map(function(k, i){
    var dl=PACKET_DEADLINES[k];
    return ["BEGIN:VEVENT","UID:dueeasy-"+dl.iso+"-"+i+"@dueeasy.com","DTSTAMP:"+dstr(toISODate(new Date())),"DTSTART;VALUE=DATE:"+dstr(dl.iso),"DTEND;VALUE=DATE:"+dstr(dl.iso,1),
      "SUMMARY:DueEasy deadline: "+k,
      "DESCRIPTION:Deadline calculated at dueeasy.com: "+dl.text+" ("+k+"). Your denial letter and plan documents control your deadline estimate. Verify before relying on this date.",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P7D","DESCRIPTION:One week to your DueEasy deadline: "+k,"END:VALARM",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P1D","DESCRIPTION:Tomorrow is your DueEasy deadline: "+k,"END:VALARM",
      "END:VEVENT"].join("\r\n");
  });
  billDls.forEach(function(b, j){
    var iso=b.deadline;
    evs.push(["BEGIN:VEVENT","UID:dueeasy-bill-"+iso+"-"+j+"@dueeasy.com","DTSTAMP:"+dstr(toISODate(new Date())),"DTSTART;VALUE=DATE:"+dstr(iso),"DTEND;VALUE=DATE:"+dstr(iso,1),
      "SUMMARY:DueEasy bill deadline: "+(b.provider||"provider"),
      "DESCRIPTION:Deadline you saved in the DueEasy bills tracker for "+(b.provider||"a provider")+". Your documents control your deadline estimate. Verify before relying on this date.",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P7D","DESCRIPTION:One week to your bill deadline: "+(b.provider||"provider"),"END:VALARM",
      "BEGIN:VALARM","ACTION:DISPLAY","TRIGGER:-P1D","DESCRIPTION:Tomorrow is your bill deadline: "+(b.provider||"provider"),"END:VALARM",
      "END:VEVENT"].join("\r\n"));
  });
  var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//DueEasy//Deadline Reminder//EN"].concat(evs).concat(["END:VCALENDAR"]).join("\r\n");
  var blob=new Blob([ics],{type:"text/calendar"});
  saveBlob(blob,"dueeasy-deadlines.ics");
  box.className="result good show"; box.innerHTML="<b>Deadline reminder downloaded.</b> Import the file into your calendar app and each deadline lands as an all day event with reminders 7 days and 1 day before.";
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
  var b=document.getElementById("med-toggle"); if(b) b.textContent="Medicare mode is on: tap to switch back to EOB wording";
}
function medRemove(){
  medOriginals.forEach(function(o){ if(o.n) o.n.nodeValue=o.v; if(o.t) o.t.value=o.v; if(o.p) o.p.placeholder=o.v; });
  medOriginals=[]; MED_ON=false;
  var b=document.getElementById("med-toggle"); if(b) b.textContent="These are Medicare bills: switch the wording to Medicare";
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
try{ if(localStorage.getItem("dueeasy-nocount")==="1"){ var cb=document.getElementById("count-toggle"); if(cb){ cb.setAttribute("aria-pressed","true"); cb.textContent="Counting is off. Tap to turn it back on"; } } }catch(e){}
try{ if(localStorage.getItem("dueeasy-nocount")==="1"){ var _ct=document.getElementById("count-toggle"); if(_ct) _ct.textContent="Counting is off. Tap to turn it back on"; } }catch(e){}
renderResume();


var DENIAL_CODES={
"CO-4":["The procedure code does not match how the service was billed. This is a coding problem, and it sits with the provider under its contract.","Do not appeal this yourself. Ask the provider's billing office to correct the coding and rebill. If the provider is billing you for this amount, dispute the bill with their office: a CO adjustment on an in-network claim is the provider's write-off, not your balance.",null,"#matcher"],
"CO-11":["The diagnosis on the claim does not match the procedure. Another coding mismatch, and it sits with the provider.","Ask the provider to correct the coding and rebill. If they bill you for it meanwhile, dispute the bill with their billing office, not with an appeal to the plan.",null,"#matcher"],
"CO-16":["The claim is missing information, or has an error the insurer wants fixed before it will process it. This claim was never decided on the merits, so there is nothing to appeal yet.","The remark code on the letter (an N code) names exactly what is missing. The provider normally supplies it and the claim is reprocessed. If the provider bills you in the meantime, dispute the bill with their office, and track the follow up here.",null,"#bills"],
"CO-18":["Duplicate. The insurer believes this claim or service was already billed and paid once.","If it truly is a duplicate, the second bill should be removed. If the services were genuinely separate, the matcher and the error scan help you prove it.",null,"#errorscan"],
"CO-29":["The claim reached the insurer after the filing deadline.","Two cases. If the provider filed late, many plans hold the provider responsible, not you: call the plan, ask it to confirm that in writing, and dispute any bill the provider sends you for the amount. If you filed the claim yourself, an appeal with your proof of when you sent it is the move.",null,"#appeal"],
"CO-45":["The charge is above the rate your plan contracted with the provider. In network, this adjustment is the provider's write-off, not money you owe. Out of network, different rules can apply.","If the provider bills you for this amount anyway, that is a contract problem. The error scan flags exactly this.",null,"#errorscan"],
"CO-50":["The insurer says the service was not medically necessary, or not payable for the diagnosis listed. This is the classic appealable denial.","Appeal. The strongest appeals answer the medical necessity question with records and a letter from the treating doctor.","Not medically necessary","#appeal"],
"CO-96":["Non-covered charge. Your plan does not cover this service.","Check the plan's exclusions, then appeal if the service has a covered twin, or negotiate the balance as self pay.", "Service not covered by my plan","#appeal"],
"CO-97":["This service is bundled into another service that was already paid. It should not be billed to you separately.","Ask the provider to remove the separate charge. The error scan flags bundled charges.",null,"#errorscan"],
"CO-109":["The claim went to the wrong insurer. It belongs with a different plan.","Check which coverage was active on that date, and have the provider bill that plan.",null,"#quickcheck"],
"CO-119":["You have reached the benefit maximum for this kind of service.","Confirm the maximum in your plan documents. If the count is wrong, appeal with the visit history.",null,"#appeal"],
"CO-140":["The patient name or member ID on the claim did not match the insurer's records.","This is often a typo. Have the provider correct the information and rebill.",null,"#quickcheck"],
"CO-167":["The diagnosis is not covered under your plan.","Appeal if the diagnosis coding is wrong or incomplete; otherwise this becomes a negotiation.","Service not covered by my plan","#appeal"],
"CO-197":["No prior authorization on file. For in-network care, getting authorization was the provider's job under its contract, and many contracts bar the provider from billing you when it failed to get one.","Start with the provider: ask why their authorization failure is on your bill, and whether they will request a retroactive authorization or write the amount off. Build your own appeal mainly when the care was out of network, or your plan puts authorization on you.","No prior authorization","#appeal"],
"CO-252":["The insurer needs more documentation from the provider before it will pay this claim.","The provider owes the insurer paperwork. Ask the provider what was requested and confirm it was sent, and put the follow up in your tracker. If the provider bills you for the amount meanwhile, dispute it with their billing office.",null,"#bills"],
"PR-1":["This amount was applied to your deductible. That is your share under your plan, not a denial.","Deductible amounts are usually owed. The pay calculator explains why contract amounts are different from negotiable bills.",null,"#paycalc"],
"PR-2":["Coinsurance: your percentage share of the allowed amount. Not a denial.","Usually owed as listed on the EOB. Compare it against the bill in the matcher to be sure the bill agrees.",null,"#matcher"],
"PR-3":["Copay: your fixed share for this visit or service. Not a denial.","Usually owed. If the bill asks for more than the EOB shows, the matcher finds the difference.",null,"#matcher"],
"CO-22":["Coordination of benefits. The insurer thinks another payer should pay first: another plan, a spouse's plan, or coverage from an accident.","This is rarely a real denial. Call the insurer and update your coordination of benefits: tell them every coverage you have and which one is primary. Once updated, the claim is usually reprocessed with no appeal at all.",null,"#quickcheck"],
"CO-27":["The insurer says the care happened after your coverage ended.","Check the dates against your coverage end date. If coverage really ended, ask about COBRA or retroactive enrollment right away, because those windows are short. If the date is simply wrong, a corrected claim fixes it.",null,"#quickcheck"],
"CO-31":["The insurer cannot identify the patient as its insured. A name, birth date, or member ID on the claim does not match its records.","Compare the claim against your insurance card. The provider corrects the information and rebills. This is a data fix, not an appeal.",null,"#quickcheck"],
"CO-24":["The charge is covered under a capitation agreement or managed care arrangement. The provider is already paid a fixed amount for this care.","You should not be billed separately for capitated services. If the provider bills you, dispute it with their billing office.",null,"#errorscan"],
"OA-23":["Another payer already decided this claim, and that decision changed what this plan pays. This is the standard adjustment on a secondary claim.","Usually nothing is wrong. Check that the first payer's payment was credited on the bill. If the two payers disagree about who pays first, that is a coordination of benefits update, not an appeal.",null,"#matcher"]
};
var REMARK_CODES={
"N386":"The decision rests on a National Coverage Determination, a Medicare coverage rule. An appeal answers it with that rule's own criteria.",
"N522":"The insurer already has a claim or service like this one in its history. If the services were genuinely separate, records showing both are the fix.",
"N657":"The claim should have been billed with a different code for these services. That is the provider's coding fix and rebill, not your appeal.",
"N29":"Missing documentation: the plan wants the provider's notes, orders, reports, or chart before it will decide. That paperwork is the provider's to send. Ask the billing office what was requested and when they will send it, and do not pay the amount as final until they do.",
"N34":"The claim was sent on the wrong form or in the wrong format for this service. A provider formatting fix and rebill, not an appeal.",
"N30":"The plan says the patient was not eligible for this service on that date. Check the coverage dates first; this pairs with eligibility denials like CO-27.",
"N54":"The claim does not match the services that were pre-certified or authorized. Compare the billed service against the authorization on file; a mismatch is usually the provider's to correct.",
"N130":"The plan is pointing at its own benefit documents and guidelines for the rule behind this decision. Ask the plan to name the exact provision it is relying on.",
"N179":"The plan has asked the member for more information. Find that request and answer it before the plan's deadline; an unanswered information request can hold the whole claim.",
"N210":"You may appeal this decision. The plan is telling you the appeal door is open.",
"N211":"You may not appeal this decision, the plan says. Read the full letter for the review rights it names instead; some decisions can still be questioned through the provider or a regulator.",
"N290":"The rendering provider's primary identifier is missing, incomplete, or invalid on the claim. A provider data fix and rebill, not your appeal."
};
function codeLine(code){
  var c=DENIAL_CODES[code]; if(!c) return "";
  return "<p style='margin:8px 0'><b>"+code+":</b> "+c[0]+"<br><i>Your move:</i> "+c[1]+" <a href='"+c[3]+"'>Go there</a></p>";
}
function runDecoder(){
  var t=(document.getElementById("deny-text").value||"");
  var box=document.getElementById("decoder-result");
  if(t.trim().length<20){ box.className="result warn show"; box.innerHTML="<b>Paste a bit more of the letter.</b> A few lines is enough, as long as the codes near the amounts are in there."; announceResult("decoder-result"); return; }
  var found=[], seen={};
  var re=/\b(CO|PR|OA|PI)[-\s]?(\d{1,3})\b/gi, m;
  while((m=re.exec(t))!==null){ var code=(m[1].toUpperCase()+"-"+m[2]); if(!seen[code]){ seen[code]=1; found.push(code); } }
  var known=found.filter(function(c){ return DENIAL_CODES[c]; });
  var unknown=found.filter(function(c){ return !DENIAL_CODES[c]; });
  if(unknown.length){ try{ countEvent("decoder-miss"); }catch(e){} }
  var dates=t.match(/\b\d{1,2}\/\d{1,2}\/\d{4}\b|\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4}\b/g)||[];
  var amounts=t.match(/\$\s?[\d,]+(?:\.\d{2})?/g)||[];
  var claim=(t.match(/claim\s*(number|no\.?|#|id)?\s*[:#]?\s*([A-Z0-9][A-Z0-9-]{5,})/i)||[])[2]||"";
  var html="<span class='result-tag'>What this letter is saying</span>";
  if(found.length){ html+="<p style='margin:8px 0'><b>The letters before the number matter most.</b> CO means the adjustment sits with the provider under its contract with your plan. On an in-network claim, a CO amount is generally not yours to pay, and there is usually nothing for you to appeal. PR means patient responsibility: that amount is genuinely yours. OA means another payer's decision drove the adjustment, so the order the plans pay in is the real question.</p>"; }
  var nfound=[], nseen={};
  var nre=/\bN(\d{2,3})\b/g, nm;
  while((nm=nre.exec(t))!==null){ var nc="N"+nm[1]; if(!nseen[nc]){ nseen[nc]=1; nfound.push(nc); } }
  nfound.forEach(function(nc){ if(REMARK_CODES[nc]){ html+="<p style='margin:8px 0'><b>"+nc+":</b> "+REMARK_CODES[nc]+"</p>"; } else { html+="<p style='margin:8px 0'><b>"+nc+":</b> A remark code. Remark codes name the specific document, field, or rule behind a denial, and they are the most precise sentence in the letter. Your EOB's own legend defines this one.</p>"; } });
  if(known.length){ html+=known.map(codeLine).join(""); }
  else if(found.length){ html+="<p style='margin:8px 0'>We found codes in your letter ("+found.join(", ")+") but they are not in our decoder yet. The letter's own words control. The Appeal Builder still applies to almost every denial.</p>"; }
  else {
    html+="<p style='margin:8px 0'>No adjustment codes stood out in that text. Look near the amounts on the letter for small codes like CO-50 or PR-1, and paste the part of the letter that has them. The words matter too:</p>";
    var low=t.toLowerCase();
    if(low.indexOf("not medically necessary")>=0||low.indexOf("medical necessity")>=0) html+=codeLine("CO-50");
    if(low.indexOf("prior authorization")>=0||low.indexOf("preauthorization")>=0||low.indexOf("pre-certification")>=0) html+=codeLine("CO-197");
    if(low.indexOf("duplicate")>=0) html+=codeLine("CO-18");
    if(low.indexOf("timely")>=0) html+=codeLine("CO-29");
  }
  if(unknown.length&&known.length) html+="<p class='small'>Also in your letter: "+unknown.join(", ")+". Those are not in the decoder yet; your plan can define them, and the letter's own explanation controls.</p>";
  var checks=[];
  if(dates.length) checks.push("Dates we spotted: "+dates.slice(0,3).join(", "));
  if(amounts.length) checks.push("Amounts we spotted: "+amounts.slice(0,3).join(", "));
  if(claim) checks.push("Claim number we spotted: "+claim);
  if(checks.length) html+="<p class='small' style='margin-top:10px'><b>Check these against your letter:</b> "+checks.join(". ")+". They were copied from your text, not calculated.</p>";
  var reason=null;
  for(var i=0;i<known.length;i++){ if(DENIAL_CODES[known[i]][2]){ reason=DENIAL_CODES[known[i]][2]; break; } }
  if(reason){ var sel=document.getElementById("f-reason"); if(sel){ for(var j=0;j<sel.options.length;j++){ if(sel.options[j].text===reason||sel.options[j].value===reason){ sel.value=sel.options[j].value; break; } } } html+="<p class='small'>The Appeal Builder below has been set to: "+reason+".</p>"; }
  if(!reason&&(html.indexOf("CO-50:")>=0||html.indexOf("CO-197:")>=0||html.indexOf("CO-18:")>=0||html.indexOf("CO-29:")>=0)) reason="keyword";
  if(reason){ html+="<br><a class='nextstep' href='#appeal'>Build the appeal</a>"; }
  box.className="result info show"; box.innerHTML=html;
  announceResult("decoder-result");
}
function lookupCode(){
  var v=(document.getElementById("code-input").value||"").toUpperCase().replace(/\s+/g,"");
  var box=document.getElementById("code-result");
  if(/^N\d{2,3}$/.test(v)){ if(REMARK_CODES[v]){ box.className="result info show"; box.innerHTML="<p style='margin:8px 0'><b>"+v+":</b> "+REMARK_CODES[v]+"</p>"; } else { try{ countEvent("code-lookup-miss"); }catch(e){} box.className="result warn show"; box.innerHTML="<b>That remark code is not in the decoder yet.</b> Your EOB's own legend defines it, and remark codes are the most precise sentence in a denial letter."; } announceResult("code-result"); return; }
  var m=v.match(/^(CO|PR|OA|PI)-?(\d{1,3})$/);
  var code=m?(m[1]+"-"+m[2]):"";
  if(code&&DENIAL_CODES[code]){ box.className="result info show"; box.innerHTML=codeLine(code); }
  else { try{ countEvent("code-lookup-miss"); }catch(e){} box.className="result warn show"; box.innerHTML="<b>That code is not in the decoder yet.</b> The decoder covers the most common denial and patient responsibility codes. Your letter's own explanation controls, and your plan can define any code it uses."; }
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
runQuickCheck=function(){ runQuickCheckCore(); var b=document.getElementById("q-result"); if(b&&!b.querySelector(".nextstep")){ if(b.textContent.indexOf("more than your EOB says you owe")>=0) b.innerHTML+="<br><a class='nextstep' href='#matcher'>Match the lines behind the gap</a>"; else if(b.textContent.indexOf("The amounts line up")>=0) b.innerHTML+="<br><a class='nextstep' href='#assistance'>Check whether some can be written off</a>"; } var m=b?b.textContent.match(/\$([\d,]+(?:\.\d+)?)\s*gap/):null; if(m&&parseFloat(m[1].replace(/,/g,""))>=2500) humanHelp(b,"gap"); announceResult("q-result"); };
var runMatcherCore=runMatcher;
runMatcher=function(){ runMatcherCore(); var s=document.getElementById("match-script"); var b=document.getElementById("match-result"); if(b&&s&&s.textContent.trim()&&!b.querySelector(".nextstep")) b.innerHTML+="<br><a class='nextstep' href='#match-script'>Read the call script</a>"; announceResult("match-result"); };
var showPathCore=showPath;
showPath=function(k){ showPathCore(k); var b=document.getElementById("path-result"); if(b){ var a=b.querySelector("a"); if(a) a.classList.add("nextstep"); } };
var runErrorScanCore=runErrorScan;
runErrorScan=function(){ runErrorScanCore(); announceResult("scan-result"); };
var runAssistanceBase=runAssistance;
runAssistance=function(){ runAssistanceBase(); var b=document.getElementById("assistance-result"); if(b&&b.textContent.length>220&&!b.querySelector(".nextstep")) b.innerHTML+="<br><a class='nextstep' href='#assist-letter'>Draft the assistance request</a>"; announceResult("assistance-result"); };
var runPayCalcCore=runPayCalc;
runPayCalc=function(){ runPayCalcCore(); var b=document.getElementById("pay-result"); var o=document.getElementById("pay-out"); if(b&&o&&o.textContent.indexOf("will appear here")<0&&!b.querySelector(".nextstep")) b.innerHTML+="<br><a class='nextstep' href='#pay-out'>Read the call script</a>"; announceResult("pay-result"); };
var runGFECore=runGFE;
runGFE=function(){ runGFECore(); if(Object.keys(PACKET_DEADLINES).some(function(k){ return k.indexOf("GFE dispute deadline: ")===0; })) deadlineButtons(document.getElementById("gfe-result"),"gfe"); announceResult("gfe-result"); };
var buildNegotiationCore=buildNegotiation;
buildNegotiation=function(){ buildNegotiationCore(); var o=document.getElementById("negotiation-out"); if(o&&o.textContent) announce("Your call script is ready below."); };
var calcExternalCore=calcExternal;
calcExternal=function(){ calcExternalCore(); var days=nearestDeadlineDays(); if(days!==null&&days<=14) humanHelp(document.getElementById("x-result"),"deadline"); deadlineButtons(document.getElementById("x-result"),"external"); announceResult("x-result"); };
function saveDeadlineBillLatest(provider, status){
  var last=window.__lastDeadline; if(!last){ announce("Calculate a deadline first."); return; }
  var b=loadBills();
  if(b.some(function(x){ return x.deadline===last.iso && x.note===last.label; })){ announce("That deadline is already in My Bills."); return; }
  b.unshift({id:Date.now(), provider:provider||"Deadline", amount:0, status:status||"Checking the bill", deadline:last.iso, note:last.label});
  storeBills(b); renderBills(); announce("Saved to My Bills: "+last.label+", "+last.iso+".");
}
function saveAllGFEBills(){
  var b=loadBills(), added=0;
  Object.keys(PACKET_DEADLINES).forEach(function(k){
    if(k.indexOf("GFE dispute deadline: ")!==0) return;
    var dl=PACKET_DEADLINES[k];
    if(b.some(function(x){ return x.deadline===dl.iso && x.note===k; })) return;
    b.unshift({id:Date.now()+added, provider:k.replace("GFE dispute deadline: ",""), amount:0, status:"Checking the bill", deadline:dl.iso, note:k}); added++;
  });
  if(added){ storeBills(b); renderBills(); }
  announce(added?("Saved "+added+" estimate dispute deadline"+(added>1?"s":"")+" to My Bills."):"Those deadlines are already in My Bills.");
}
function downloadPlanICS(){
  var last=window.__lastDeadline;
  if(!last){ announce("Calculate a deadline first, then the reminder plan can be built."); return; }
  function dstr(iso, add){ var d=new Date(iso+"T12:00:00"); d.setDate(d.getDate()+(add||0)); return toISODate(d); }
  function ev(iso, summary, desc){ return ["BEGIN:VEVENT","UID:dueeasy-plan-"+iso+"-"+summary.replace(/\W+/g,"").slice(0,18)+"@dueeasy.com","DTSTAMP:"+dstr(toISODate(new Date())).replace(/-/g,""),"DTSTART;VALUE=DATE:"+iso.replace(/-/g,""),"DTEND;VALUE=DATE:"+dstr(iso,1).replace(/-/g,""),"SUMMARY:"+summary,"DESCRIPTION:"+desc,"END:VEVENT"].join("\r\n"); }
  var today=toISODate(new Date()), evs=[];
  var gather=dstr(today,2); evs.push(ev(gather,"DueEasy: gather your records","Start gathering what this deadline needs: your denial letter or estimate, your EOB or Summary Notice, and any records. Deadline ahead: "+last.label+" on "+last.iso+"."));
  var mailby=dstr(last.iso,-10); if(mailby>today) evs.push(ev(mailby,"DueEasy: mail by today","Mail or send your filing by today so it arrives ahead of the deadline: "+last.label+" on "+last.iso+". Keep proof of sending."));
  if(dstr(last.iso,-7)>today) evs.push(ev(dstr(last.iso,-7),"DueEasy: one week left","One week to your deadline: "+last.label+" on "+last.iso+"."));
  if(dstr(last.iso,-1)>=today) evs.push(ev(dstr(last.iso,-1),"DueEasy: deadline tomorrow","Tomorrow is the deadline: "+last.label+"."));
  evs.push(ev(last.iso,"DueEasy deadline: "+last.label,"Today is the deadline from dueeasy.com: "+last.label+". Your documents control your deadline estimate; verify before relying on this date."));
  var ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//DueEasy//Reminder Plan//EN"].concat(evs).concat(["END:VCALENDAR"]).join("\r\n");
  saveBlob(new Blob([ics],{type:"text/calendar"}),"dueeasy-reminder-plan.ics");
  announce("Reminder plan downloaded: records, mail by date, and your deadline.");
}
function saveDeadlineFromResult(kind){
  var prov=kind==="external"?"External review":((document.getElementById("f-provider")||{}).value||"Appeal");
  saveDeadlineBillLatest(prov,"Checking the bill");
}
function deadlineButtons(box, kind){
  if(!box||box.querySelector(".deadline-save")) return;
  var save=kind==="gfe"
    ? "<button type='button' class='secondary deadline-save' onclick='saveAllGFEBills()'>Save these deadlines to My Bills</button>"
    : "<button type='button' class='secondary deadline-save' onclick='saveDeadlineFromResult(\""+kind+"\")'>Save this deadline to My Bills</button>";
  box.innerHTML+="<div class='btnrow'>"+save+"<button type='button' class='ghost' onclick='downloadPlanICS()'>Add my reminder plan</button></div>";
}
function renderHomeBase(){
  var el=document.getElementById("homebase"); if(!el) return;
  var cands=[];
  loadBills().forEach(function(x){ if(x.deadline && x.status.indexOf("Done:")!==0) cands.push({label:(x.provider||"A bill")+(x.note?": "+x.note:""), iso:x.deadline}); });
  Object.keys(PACKET_DEADLINES).forEach(function(k){ cands.push({label:k, iso:PACKET_DEADLINES[k].iso}); });
  if(!cands.length){ el.innerHTML=""; return; }
  var now=new Date(); now.setHours(0,0,0,0);
  cands.forEach(function(c){ c.days=Math.round((new Date(c.iso+"T12:00:00")-now)/86400000); });
  cands.sort(function(a,b){ return a.days-b.days; });
  var c=cands[0];
  var when=c.days<0?("<b>That date has passed.</b> Open it anyway: late options and next doors are in the tools below."):c.days===0?"<b>It is today.</b>":c.days===1?"<b>1 day left.</b>":("<b>"+c.days+" days left.</b>");
  el.innerHTML="<div class='result "+(c.days<=14?"warn":"info")+" show'><span class='result-tag'>Your nearest deadline</span><strong class='result-figure'>"+c.label+"</strong>"+fmtDate(c.iso)+". "+when+" <a class='nextstep' href='#bills'>Open My Bills</a></div>";
}
function humanHelp(box,kind){
  if(!box||box.querySelector(".humanhelp")) return;
  var msg="";
  if(kind==="deadline") msg="<b>This deadline is close, and a free human can help you move faster.</b> Call the Patient Advocate Foundation at <a href='tel:+18005325274'>1-800-532-5274</a>, or dial <a href='tel:211'>211</a> for free local help near you.";
  else if(kind==="gap") msg="<b>A gap this size deserves a human on your side.</b> Dial <a href='tel:211'>211</a> for free local help, or let the nonprofit <a href='https://dollarfor.org/what-we-do/' target='_blank' rel='noopener'>Dollar For</a> check whether this bill can be written off.";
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
renderBills=function(){ renderBillsCore(); renderHomeBase(); var h=document.getElementById("bills-help"); if(!h) return; var hot=loadBills().some(function(x){ return x.status==="In collections"||x.status==="Lawsuit / court papers"; }); h.innerHTML=hot?"<div class='humanhelp'><b>One of your bills needs a human.</b> For collections or court papers, free help exists: dial <a href='tel:211'>211</a> for local help, and <a href='https://www.lawhelp.org' target='_blank' rel='noopener'>LawHelp.org</a> finds free legal aid by zip code. If you were served with court papers, filing your answer by the deadline on the summons comes first.</div>":""; };
var runTriageCore=runTriage;
runTriage=function(){ runTriageCore(); announceResult("triage-result"); };

// v6.4.1: letter lint. A generated letter that still contains a bracketed
// placeholder gets a plain warning before it is copied or sent.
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
  d.innerHTML="<b>Before this goes out:</b> the letter still has blanks to fill in: "+list.join(", ")+". A letter with brackets in it tells the reader the form was never finished. Fill those spots in the form above, rebuild the letter, and check again.";
  el.parentNode.insertBefore(d, el.nextSibling);
  announce("That letter still has blanks to fill in: "+list.join(", "));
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
// v6.4.1: on a return visit, paint the home base right away and restore the
// nearest saved deadline as the working one for the reminder plan.
try{
  var __keys=Object.keys(PACKET_DEADLINES);
  if(__keys.length&&!window.__lastDeadline){
    var __best=null;
    __keys.forEach(function(k){ var d=PACKET_DEADLINES[k]; if(!__best||d.iso<__best.iso) __best=d; });
    if(__best) window.__lastDeadline=__best;
  }
  renderHomeBase();
}catch(e){}
// v6.5: the AGB protection belongs in every assistance result.
var runAssistanceCore65=runAssistance;
runAssistance=function(){ runAssistanceCore65(); var b=document.getElementById("assistance-result"); if(b&&b.classList.contains("show")&&!b.querySelector(".agb-note")){ var d=document.createElement("div"); d.className="humanhelp agb-note"; d.innerHTML="<b>One more protection, whatever your income:</b> if the hospital finds you eligible for assistance at any level, federal rules cap what it can charge you at Amounts Generally Billed, roughly what Medicare and insurers actually pay for the same care, often half the sticker price or less. Ask the hospital for its AGB percentage and to reprice your account to AGB."; b.appendChild(d); } };
// v6.5: enclosures line on the appeal letter.
var buildLetterCore2=buildLetter;
buildLetter=function(){ buildLetterCore2(); var el=document.getElementById("letter"); if(el&&el.textContent.indexOf("Enclosures:")<0&&el.textContent.indexOf("Dear")>=0){ el.textContent=el.textContent.replace(/\s+$/,"")+"\n\nEnclosures: denial letter, relevant records, provider letter of support, as applicable."; } };

// v6.6: share at the moment of value, and a countable funnel.
function addShareRow(box, text, url, key){
  if(!box || box.querySelector(".sharerow")) return;
  var row=document.createElement("div"); row.className="sharerow"; row.style.cssText="margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap";
  var span=document.createElement("span"); span.className="small"; span.textContent="Know someone stuck with a bill like this?";
  var btn=document.createElement("button"); btn.type="button"; btn.className="ghost"; btn.textContent="Share this free tool";
  btn.addEventListener("click", function(){ countEvent("share-"+(key||"tool")); var data={title:"DueEasy", text:text, url:url}; if(navigator.share){ navigator.share(data).catch(function(){}); } else if(navigator.clipboard){ navigator.clipboard.writeText(text+" "+url); btn.textContent="Link copied"; } });
  row.appendChild(span); row.appendChild(btn);
  var enc=encodeURIComponent(text+" "+url);
  var wa=document.createElement("a"); wa.href="https://wa.me/?text="+enc; wa.target="_blank"; wa.rel="noopener"; wa.textContent="WhatsApp"; wa.style.cssText="font-weight:700;color:#0a5e5d";
  wa.addEventListener("click", function(){ countEvent("share-"+(key||"tool")); });
  var sms=document.createElement("a"); sms.href="sms:?&body="+enc; sms.textContent="Text it"; sms.style.cssText="font-weight:700;color:#0a5e5d";
  sms.addEventListener("click", function(){ countEvent("share-"+(key||"tool")); });
  row.appendChild(wa); row.appendChild(sms);
  box.appendChild(row);
}
var showPathCore66=showPath;
showPath=function(){ showPathCore66.apply(null, arguments); countEvent("path-selected"); };
var runDecoderCore66=runDecoder;
runDecoder=function(){ runDecoderCore66(); countEvent("decoder"); addShareRow(document.getElementById("decoder-result"), "This free tool reads a denial letter and explains every code in plain language.", "https://dueeasy.com/denial-code-decoder.html?src=share-decoder", "decoder"); };
var lookupCodeCore66=lookupCode;
lookupCode=function(){ lookupCodeCore66(); countEvent("code-lookup"); };
var runQuickCheckCore66=runQuickCheck;
runQuickCheck=function(){ runQuickCheckCore66(); addShareRow(document.getElementById("q-result"), "This free tool checks a medical bill against your EOB before you pay it.", "https://dueeasy.com/?src=share-quickcheck#quickcheck", "quickcheck"); };
var runAssistanceCore66b=runAssistance;
runAssistance=function(){ runAssistanceCore66b(); addShareRow(document.getElementById("assistance-result"), "This free tool checks whether a hospital may have to lower or forgive a bill under its financial assistance policy.", "https://dueeasy.com/hospital-financial-assistance.html?src=share-assistance", "assistance"); };
var runMatcherCore66=runMatcher;
runMatcher=function(){ runMatcherCore66(); countEvent("matcher"); addShareRow(document.getElementById("match-result"), "This free tool lines a medical bill up against the EOB, line by line.", "https://dueeasy.com/bill-vs-eob.html?src=share-matcher", "matcher"); };
var runGFECore66=runGFE;
runGFE=function(){ runGFECore66(); countEvent("gfe-check"); addShareRow(document.getElementById("gfe-result"), "This free tool checks whether a bill beat its Good Faith Estimate by $400 or more.", "https://dueeasy.com/good-faith-estimate-dispute.html?src=share-gfe", "gfe"); };
var calcExternalCore66=calcExternal;
calcExternal=function(){ calcExternalCore66(); countEvent("external-review"); };
var setDeadlineCore66=setDeadline;
setDeadline=function(){ setDeadlineCore66.apply(null, arguments); countEvent("deadline-saved"); };
var downloadPlanICSCore66=downloadPlanICS;
downloadPlanICS=function(){ downloadPlanICSCore66.apply(null, arguments); countEvent("reminder-plan"); };
var addBillCore66=addBill;
addBill=function(){ addBillCore66(); countEvent("bill-saved"); };
var buildPacketCore66=buildPacket;
buildPacket=function(){ buildPacketCore66(); addShareRow(document.getElementById("packet-result"), "This free tool builds one printable packet from a medical bill fight: letters, deadlines, and a checklist.", "https://dueeasy.com/?src=share-packet#packet", "packet"); };

// v6.7: path mode. The chosen path becomes the page: its steps pinned in a
// bar under the nav, everything else one tap away behind Show everything.
var PATH_LABELS={"#start":"Your situation","#assistance":"Get it written off","#errorscan":"Error scan","#paycalc":"What to pay","#quickcheck":"60 second check","#appeal":"Appeal builder","#packet":"Action packet","#gfe":"Estimate checker","#bills":"My Bills tracker","#matcher":"Bill vs EOB matcher","#decoder":"Denial decoder"};
function enterPathMode(k){
  var steps=PATH_STEPS[k]||[]; if(!steps.length) return;
  document.querySelectorAll("main section").forEach(function(s){ s.classList.remove("pathsec"); });
  steps.forEach(function(sel){ var el=document.querySelector(sel); var sec=el?(el.closest("section")||el):null; if(sec) sec.classList.add("pathsec"); });
  var chips=document.getElementById("pathbar-chips");
  if(chips){ chips.innerHTML=steps.map(function(sel,i){ return "<a href='"+sel+"'>"+(i+1)+". "+(PATH_LABELS[sel]||sel.slice(1))+"</a>"; }).join(" "); }
  document.body.classList.add("inpath");
}
function exitPathMode(){ document.body.classList.remove("inpath"); document.querySelectorAll("main section.pathsec").forEach(function(s){ s.classList.remove("pathsec"); }); announce("Showing the whole page again."); }
var showPathCore67=showPath;
showPath=function(k){ showPathCore67(k); enterPathMode(k); };
function printLetterOnly(){
  var t=letterText();
  if(!t || t.indexOf("will appear here")>=0){ announce("Build your letter first, then print it."); return; }
  var w=window.open("","_blank"); if(!w){ announce("Your browser blocked the print window."); return; }
  var doc="<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><title>Appeal letter</title><style>body{font-family:Georgia,serif;max-width:720px;margin:32px auto;padding:0 20px;color:#1c2b33;line-height:1.55}pre{white-space:pre-wrap;font-family:inherit;font-size:16px}</style></head><body><pre>"+t.replace(/&/g,"&amp;").replace(/</g,"&lt;")+"</pre></body></html>";
  w.document.open(); w.document.write(doc); w.document.close(); w.focus();
  setTimeout(function(){ try{ w.print(); }catch(e){} }, 350);
}
