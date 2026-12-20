const KYC="Aadhaar card and PAN card",ADR="Address proof (utility bill or rent agreement)",PH="2 passport-size photos";
const L=[
["🏠","Home Loan","Buy or build your dream home",[KYC,ADR,PH,"Last 6 months bank statement","Salaried: 3 months salary slips and Form 16","Self-employed: last 2–3 years ITR with financials","Property papers: sale agreement, title deed, approved plan","Existing loan statements, if any"]],
["💼","Business Loan","Grow and fund your business",[KYC+" of owner","Business proof (GST, Udyam or shop licence)","Last 12 months current account statement","Last 2–3 years ITR with financials","GST returns for last 12 months","Existing loan statements, if any"]],
["🏭","MSME Loan","Support for micro, small and medium enterprises",["Udyam registration certificate",KYC+" of proprietor or partners","GST registration and returns","Last 3 years ITR and balance sheet","Last 12 months bank statement","Business address proof","Project report (for new units)"]],
["👤","Personal Loan","Quick funds for personal needs",[KYC,ADR,PH,"Last 3 months salary slips","Last 6 months bank statement","Company ID or employment proof","Self-employed: last 2 years ITR"]],
["🏢","Loan Against Property","Unlock the value of your property",["Property documents: title deed, chain of papers, tax receipts",KYC,ADR,"Last 12 months bank statement","Last 2–3 years ITR or salary slips with Form 16","Business proof (if self-employed)","Existing loan statements, if any"]],
["🚗","New Car Loan","Drive home a new car",[KYC,ADR,PH,"Driving licence","Last 6 months bank statement","Income proof: salary slips or ITR","Car quotation or proforma invoice"]],
["🚙","Used Car Loan","Finance a pre-owned car",[KYC,ADR,PH,"Driving licence","Last 6 months bank statement","Income proof: salary slips or ITR","Car RC, insurance and seller details","Vehicle valuation (arranged by us)"]]];
const g=document.getElementById("grid"),sel=document.getElementById("t");let open=-1;
function render(){g.innerHTML="";L.forEach((l,i)=>{const b=document.createElement("button");b.className="loan";b.setAttribute("aria-expanded",open===i);
b.innerHTML=`<i>${l[0]}</i><h3>${l[1]}</h3><small>${l[2]}</small><em>${open===i?"Hide documents":"View documents"}</em>`;b.onclick=()=>{open=open===i?-1:i;render()};g.appendChild(b);
});if(open>=0){const l=L[open],d=document.createElement("div");d.className="docs";d.innerHTML=`<h3>${l[1]}: documents required</h3><ul>${l[3].map(x=>`<li>${x}</li>`).join("")}</ul><a class="btn" href="#apply" id="ap">Apply for ${l[1]}</a>`;
const cols=Math.max(1,Math.floor(g.clientWidth/251));const idx=Math.min(L.length,(Math.floor(open/cols)+1)*cols);g.insertBefore(d,g.children[idx]||null);
d.querySelector("#ap").onclick=()=>{sel.value=l[1]};}}
L.forEach(l=>sel.add(new Option(l[1],l[1])));render();addEventListener("resize",()=>{if(open>=0)render()});
const P1=document.querySelectorAll("header.hero,.partners,#loans,#apply"),P2=document.getElementById("upload"),$=id=>document.getElementById(id);let cur=null;
function show(two){P1.forEach(e=>e.hidden=two);P2.hidden=!two;scrollTo(0,0)}
function prog(){const ins=[...document.querySelectorAll("#slots input")],n=ins.filter(x=>x.files.length).length;$("pb").style.width=(n/ins.length*100)+"%";$("pt").textContent=n+" of "+ins.length+" documents added"}
function buildUp(){$("us").textContent=cur.t+" for "+cur.n+" ("+cur.p+")";const box=$("slots");box.innerHTML="";
cur.docs.forEach(d=>{const lb=document.createElement("label");lb.className="slot";lb.innerHTML='<span><b>'+d+'</b><small class="st">Tap to add photo or PDF</small></span><input type="file" multiple accept="image/*,.pdf" hidden><span class="ck">+</span>';
const inp=lb.querySelector("input");inp.onchange=()=>{const k=inp.files.length;lb.classList.toggle("done",k>0);lb.querySelector(".st").textContent=k?k+" file(s) added":"Tap to add photo or PDF";lb.querySelector(".ck").textContent=k?"✓":"+";prog()};box.appendChild(lb)});prog()}
$("f").onsubmit=e=>{e.preventDefault();const l=L.find(x=>x[1]===sel.value);cur={n:$("n").value.trim(),p:$("p").value.trim(),t:l[1],docs:l[3]};buildUp();show(true);location.hash="upload"};
addEventListener("hashchange",()=>{if(location.hash==="#upload"&&cur)show(true);else{if(location.hash==="#upload")location.hash="apply";show(false)}});
if(location.hash==="#upload")location.hash="apply";
$("send").onclick=async()=>{const files=[],got=[],miss=[];document.querySelectorAll("#slots input").forEach((x,i)=>{const d=cur.docs[i];if(x.files.length){got.push(d);[...x.files].forEach((f,k)=>{const ext=(f.name.match(/\.[^.]+$/)||[""])[0];files.push(new File([f],cur.n.replace(/[^\w ]/g,"")+" - "+d.replace(/[^\w ]/g,"").slice(0,28)+" "+(k+1)+ext,{type:f.type}))})}else miss.push(d)});
if(!files.length){$("m2").textContent="Please add at least one document before sending.";return}
const txt="Hello AuraCred, I want to apply for a "+cur.t+".\nName: "+cur.n+"\nMobile: "+cur.p+"\nDocuments sent: "+got.join("; ")+(miss.length?"\nStill to send: "+miss.join("; "):"");
if(navigator.canShare&&navigator.canShare({files})){try{await navigator.share({files,text:txt});$("m2").textContent="Thank you! Our team will contact you on WhatsApp soon.";return}catch(x){if(x.name==="AbortError")return}}
window.open("https://wa.me/918690519956?text="+encodeURIComponent(txt),"_blank");$("m2").textContent="WhatsApp opened with your details. Please attach your documents in that chat."};
