// ⚜️ Conforme — interface
{
const $=id=>document.getElementById(id);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang="fr";const FRT={};document.querySelectorAll("[data-i]").forEach(e=>FRT[e.dataset.i]=e.textContent);
const EN={h1:"Do your labels pass Quebec’s Bill 96?",lede:"Snap a photo of a package or a storefront, paste some text, or drop your online store export. Conforme spots every English word that has no French equivalent, in seconds. Your photos stay on your computer: only the words read are sent to the Conforme server for analysis.",f1:"fine per offence for a business",f2:"for repeat offences",f3b:"June 1, 2025",f3:"new rules for products and signs",t1:"Label or sign photo",t2:"Text",t3:"Catalogue (CSV)",k1:"Product",k2:"Sign or storefront",s1:"Sample: package",s2:"Sample: storefront",drop:"Drop a photo here, or tap to choose one",drop2:"JPG or PNG, straight on, well lit",wait:"Waiting for an image",waitp:"Try one of the samples to see the report.",mix:"Languages in the image",lfr:"French",len:"English",lmk:"Trademark",enw:"English words found",enh:"Tap a word if it is part of a trademark: it will be set aside.",tal:"Paste a description, a web page, a menu…",tah:"Analysis runs as you type.",cdrop:"Drop your store’s CSV export",cdrop2:"Shopify, WooCommerce, Lightspeed or Excel",cs:"Try a sample catalogue",colsl:"Columns checked",c1:"Row",c2:"Product",c3:"French",c4:"English words",copy:"Copy the report",print:"Print to PDF",ph:"Cheaper than a single fine",p1:"Trial",p1p:"Free",p1a:"Unlimited photos and text",p1b:"Catalogue up to 50 products",p2:"Small business",p2p:"$49 / month",p2a:"Unlimited catalogue",p2b:"PDF report for your records",p2c:"List of your registered trademarks",p3:"Retailers and agencies",p3p:"$199 / month",p3a:"Several stores and clients",p3b:"Weekly catalogue check",p3c:"Shared translation glossary",pnote:"Launch prices. For a company trial:",hh:"How it works",h1t:"Read",h1p:"Text recognition (Tesseract) reads the image in French and English, word by word, with each word’s position and size.",h2t:"Classify",h2p:"Each word is checked against 53,000 common words ranked by how often they appear in French and English. Numbers, units and words shared by both languages don’t count.",h3t:"Judge",h3p:"On a product, French must be present and at least equivalent. On a sign with a trademark in another language, French must take at least twice the space.",h4t:"Keep it private",h4p:"Everything runs in your browser. Your photos and catalogue are sent nowhere, which also keeps you clear of Quebec’s privacy law (Law 25).",disc:"Conforme is a helper, not legal advice. It does not replace a lawyer or the Office québécois de la langue française. Full rules: Charter of the French Language and the Regulation respecting the language of commerce and business."};
const MSG={fr:{noText:["Aucun texte lisible","Essayez une photo plus nette, de face."],labelNoFrench:["Non conforme","Aucun mot français : l’inscription doit être en français."],labelLessFrench:["À corriger","Il y a plus d’anglais que de français. Le français doit être au moins équivalent."],labelOk:["Conforme en apparence","Le français est présent et au moins équivalent. Vérifiez que chaque mot anglais a sa traduction."],signNoFrench:["Non conforme","Aucun français sur l’affiche."],signLess:["Non conforme","Le français occupe moins d’espace que l’autre langue."],signEqual:["À corriger","Le français doit occuper au moins deux fois plus d’espace que la marque ou l’autre langue."],signOk:["Conforme en apparence","Le français occupe au moins deux fois plus d’espace."],pass:"Conformes",warn:"À corriger",fail:"Non conformes",ocr:"Lecture de l’image",ready:"Lecture terminée",noEN:"Aucun mot anglais.",space:"Espace français : ",xother:" × l’autre langue",copied:"Rapport copié.",cfail:"Sélectionnez le tableau pour le copier.",rep:"Rapport Conforme – Loi 96"},
en:{noText:["No readable text","Try a sharper photo, taken straight on."],labelNoFrench:["Not compliant","No French words: the inscription must be in French."],labelLessFrench:["Needs fixing","There is more English than French. French must be at least equivalent."],labelOk:["Looks compliant","French is present and at least equivalent. Check that every English word has its translation."],signNoFrench:["Not compliant","No French on the sign."],signLess:["Not compliant","French takes less space than the other language."],signEqual:["Needs fixing","French must take at least twice the space of the trademark or the other language."],signOk:["Looks compliant","French takes at least twice the space."],pass:"Compliant",warn:"To fix",fail:"Not compliant",ocr:"Reading the image",ready:"Done reading",noEN:"No English words.",space:"French space: ",xother:" × the other language",copied:"Report copied.",cfail:"Select the table to copy it.",rep:"Conforme report – Bill 96"}};
Object.assign(EN,{surl:"Website address",smaxl:"Pages at most",sgo:"Check the site",sfree:"Free trial: 10 pages a day. Small business: 200 pages. Retailers and agencies: 1,000 pages.",outilh:"Check my inscriptions",hact:"Actions",delh:"Delete my data",delp:"Removes every company, trademark, check and the licence key from this browser. Export a backup first if you want to keep them.",wipe:"Delete all my data",wipeyes:"Yes, delete everything",wipeno:"Cancel",pnote:"Prices before tax. No commitment: cancel any time in two clicks. First month money-back within 14 days.",cgv:"Terms",conf:"Privacy",cgv2:"Terms of use and sale",portal:"Manage my subscription (card, invoices, cancel)",t4:"Website",t5:"My space",merci1:"Thanks for subscribing!",merci2:"Your licence key arrives by email within 24 h. Paste it in My space.",sh:"Check a whole website",sp:"Enter your website address. The Conforme server walks through it, compares English and French pages and finds forgotten English. Nothing to install.",sx1:"Download the extension",sx1b:" and unzip it.",sx2:"In Chrome, open chrome://extensions and turn on developer mode.",sx3:"Click “Load unpacked” and pick the folder.",sx4:"Open your site, click the Conforme icon, then “Check this site”.",sdemo:"See a sample report",simp:"Import a results file",swait:"No site checked yet",swaitp:"Enter an address or open the sample.",smiss:"Pages with no French version",sun:"English sentences on French pages",pdf:"PDF report",eco:"Your company",coadd:"+ Add a company",codel:"Delete",coname:"Name shown on reports",cologo:"Logo (PDF reports)",logobtn:"Choose a logo",logodel:"Remove",marks:"Your trademarks",marksh:"These words may stay in another language: they never count as English.",markadd:"Add",lic:"Licence",licbtn:"Activate",bk:"Backup",bkh:"Everything is kept in this browser. Export a backup to move to another computer.",bkout:"Export",bkin:"Import",prog:"Progress",hist:"History",hd:"Date",ht:"Check",hr:"Result",tsave:"Save",p1c:"Websites up to 10 pages",p2c:"Websites up to 200 pages",p3b:"Weekly check, email alert",p3c:"Websites up to 1,000 pages, up to 25 companies",buy:"Subscribe"});
Object.assign(MSG.fr,{quota:n=>`Limite gratuite du jour atteinte${n?" ("+n+")":""}. Revenez demain ou passez à un forfait.`,quotaH:"Limite de l’essai atteinte",offline:"Le serveur Conforme ne répond pas. Vérifiez votre connexion et réessayez.",apiErr:"Le serveur n’a pas pu faire l’analyse. Réessayez.",apiErrH:"Analyse impossible",sprog:(n,t)=>`${n} pages lues sur ${t} au maximum…`,rCert:"Rapport certifié n°",rCertHow:"Pour vérifier qu’il est authentique, ouvrez :",siteEmpty:["Aucune page lue","Le site n’a pas pu être parcouru."],siteNoFrench:["Non conforme","Aucune page française trouvée sur le site."],siteLowCoverage:["Non conforme","Moins de la moitié des pages anglaises ont une version française."],siteGaps:["À corriger","Il manque des pages françaises ou il reste de l’anglais sur des pages françaises."],siteOk:["Conforme en apparence","Chaque page anglaise a sa version française."],kp1:"pages lues",kp2:"pages françaises",kp3:"couverture française",kp4:"phrases anglaises",none:"Aucune.",photo:"Photo",text:"Texte",catalog:"Catalogue",site:"Site web",del:"Supprimer",saved:"Enregistré dans Mon espace.",trialCat:(d,n)=>`Version d’essai : ${d} produits sur ${n} vérifiés aujourd’hui (50 par jour).`,trialSite:n=>`Version d’essai : seules les 10 premières pages sur ${n} sont comptées.`,trialMore:"Voir les forfaits",licOk:(p,c,e)=>`Licence ${p} active pour ${c}, jusqu’au ${e}.`,licBad:{format:"Cette clé n’est pas valide.",signature:"Cette clé n’est pas valide.",expired:"Cette licence est expirée. Renouvelez votre abonnement.",plan:"Forfait inconnu."},free:"Essai",bkDone:"Sauvegarde importée.",bkErr:"Ce fichier n’est pas une sauvegarde Conforme.",coNew:"Nouvelle entreprise",coLimit:"Votre forfait permet une seule entreprise.",noHist:"Aucune analyse encore. Elles s’ajoutent ici automatiquement.",rTitle:"Rapport de conformité linguistique",rLaw:"Charte de la langue française (Loi 96)",rDate:"Date",rBy:"Préparé avec Conforme",rDisc:"Ce rapport est une aide à la vérification produite automatiquement. Il ne constitue pas un avis juridique et ne remplace pas l’avis d’un avocat ou de l’Office québécois de la langue française.",rTrial:"Version d’essai de Conforme — le logo de l’entreprise apparaît avec un forfait PME.",rWords:"Mots anglais à traduire",rItems:"Produits à corriger",rFr:"Part du français",rPages:"Pages",rSent:"Phrases",contact:"Nous joindre"});
Object.assign(MSG.en,{quota:n=>`Today’s free limit is reached${n?" ("+n+")":""}. Come back tomorrow or choose a plan.`,quotaH:"Trial limit reached",offline:"The Conforme server is not answering. Check your connection and try again.",apiErr:"The server could not run the check. Try again.",apiErrH:"Check failed",sprog:(n,t)=>`${n} pages read out of ${t} at most…`,rCert:"Certified report no.",rCertHow:"To check it is genuine, open:",siteEmpty:["No page read","The site could not be crawled."],siteNoFrench:["Not compliant","No French page found on the site."],siteLowCoverage:["Not compliant","Fewer than half of the English pages have a French version."],siteGaps:["Needs fixing","Some French pages are missing, or English remains on French pages."],siteOk:["Looks compliant","Every English page has its French version."],kp1:"pages read",kp2:"French pages",kp3:"French coverage",kp4:"English sentences",none:"None.",photo:"Photo",text:"Text",catalog:"Catalogue",site:"Website",del:"Delete",saved:"Saved in My space.",trialCat:(d,n)=>`Trial version: ${d} of ${n} products checked today (50 a day).`,trialSite:n=>`Trial version: only the first 10 of ${n} pages count.`,trialMore:"See plans",licOk:(p,c,e)=>`${p} licence active for ${c}, until ${e}.`,licBad:{format:"This key is not valid.",signature:"This key is not valid.",expired:"This licence has expired. Renew your subscription.",plan:"Unknown plan."},free:"Trial",bkDone:"Backup imported.",bkErr:"This file is not a Conforme backup.",coNew:"New company",coLimit:"Your plan allows one company.",noHist:"No checks yet. They are added here automatically.",rTitle:"Language compliance report",rLaw:"Charter of the French Language (Bill 96)",rDate:"Date",rBy:"Prepared with Conforme",rDisc:"This report is an automatically produced checking aid. It is not legal advice and does not replace the advice of a lawyer or the Office québécois de la langue française.",rTrial:"Conforme trial version — the company logo appears with a Small business plan.",rWords:"English words to translate",rItems:"Products to fix",rFr:"French share",rPages:"Pages",rSent:"Sentences",contact:"Contact us"});
const m=k=>MSG[lang][k];
const tx=k=>MSG[lang][k]??(lang==="en"?EN[k]:FRT[k])??k;
const COL={fr:"#1f6feb",en:"#d7192d",mark:"#7d8597"};
const LVL={pass:"#08703c",warn:"#9a5b00",fail:"#d7192d",unknown:"#5b6478"};
const S=ConformeStore,L=ConformeLicence,CFG=ConformeConfig,U=ConformeUtil;
const safeUrl=u=>typeof u==="string"&&/^https?:\/\//i.test(u)?u:"#";
const vtext=a=>{const k=a.key&&MSG[lang][a.key];return Array.isArray(k)?k:[m(a.level)||m("fail"),""]};

// 💾 ---------- state ----------
let state=null,lic={valid:false,plan:"free"};
let marks=new Set();
const co=()=>state.companies.find(c=>c.id===state.settings.current)||state.companies[0];
const lim=()=>L.limits(lic.valid?lic.plan:"free");
const persist=()=>S.save(state);
function loadMarks(){marks=new Set((co().marks||[]).map(U.norm))}
function reclassify(){if(ocr)classifyPhoto();if(tres)classifyText()}
function toggleMark(w){const c=co();c.marks=c.marks||[];const i=c.marks.map(U.norm).indexOf(w);if(i>=0)c.marks.splice(i,1);else c.marks.push(w);loadMarks();persist();reclassify();renderSpace()}
function record(a){const item=S.addAnalysis(state,a,lim().history);persist();renderSpace();return item}

function verdictHTML(v,extra){const [h,p]=m(v.key);return `<h3>${esc(h)}</h3><p>${esc(p)}${extra?" "+esc(extra):""}</p>`}
function setV(el,v,extra){el.className="verdict v-"+v.level;el.innerHTML=verdictHTML(v,extra)}
function barHTML(c){const t=c.fr+c.en+c.mark||1;return ["fr","en","mark"].map(k=>`<i style="width:${c[k]/t*100}%;background:${COL[k]}"></i>`).join("")}
function chipsHTML(words){const seen=new Map();words.filter(w=>w.lang==="en"||w.lang==="mark").forEach(w=>seen.set(U.norm(w.text),w.lang));
 if(!seen.size)return `<span class="hint">${esc(m("noEN"))}</span>`;
 return [...seen].map(([w,l])=>`<button class="chip${l==="mark"?" mark":""}" data-w="${esc(w)}" aria-pressed="${l==="mark"}">${esc(w)}</button>`).join("")}
const enWords=words=>[...new Set(words.filter(w=>w.lang==="en").map(w=>U.norm(w.text)))];
function trial(msg){$("trialNote").hidden=!msg;if(msg)$("trialText").innerHTML=esc(msg)+` <a href="#prix">${esc(m("trialMore"))}</a>`}

// 🔌 ---------- Conforme server ----------
const API=/^(localhost|127\.0\.0\.1)$/.test(location.hostname)?"http://localhost:8787":CFG.api;
async function api(path,data){const h={"content-type":"application/json"};if(state&&state.settings.licence)h.authorization="Licence "+state.settings.licence;
 let r;try{r=await fetch(API+path,{method:data?"POST":"GET",headers:h,body:data?JSON.stringify(data):undefined})}catch(e){throw Object.assign(new Error("offline"),{status:0})}
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.error||"error"),{status:r.status,data:j});return j}
const apiMsg=e=>e.status===429?m("quota")(e.data&&e.data.limit):e.status===0?m("offline"):m("apiErr");
function showErr(el,e){el.className="verdict v-unknown";el.innerHTML=`<h3>${esc(e.status===429?m("quotaH"):m("apiErrH"))}</h3><p>${esc(apiMsg(e))}</p>`;if(e.status===429)trial(apiMsg(e))}
const markList=()=>(co().marks||[]).slice(0,500);
const last={};// newest saved analysis per tab, to attach its certificate

// 📷 ---------- photo ----------
let kind="label",ocr=null,img=null,worker=null,photoName="",pres=null;
async function getWorker(){if(worker)return worker;
 worker=await Tesseract.createWorker("fra+eng",1,{workerPath:"vendor/worker.min.js",corePath:"vendor/",langPath:"vendor/lang",gzip:true,
  logger:x=>{if(x.status&&x.progress!=null){$("prog").hidden=false;$("prog").firstElementChild.style.width=Math.round(x.progress*100)+"%";$("ocrMsg").textContent=m("ocr")+"… "+Math.round(x.progress*100)+" %"}}});
 return worker}
async function runOCR(source,name){
 img=source;photoName=name||"";pres=null;const cv=$("cv"),W=Math.min(1200,source.width),H=Math.round(source.height*W/source.width);cv.width=W;cv.height=H;cv.hidden=false;$("drop").hidden=true;
 cv.getContext("2d").drawImage(source,0,0,W,H);ocr=null;drawPhoto();
 try{const w=await getWorker();const {data}=await w.recognize(cv);
  ocr=(data.words||[]).filter(x=>x.confidence>45&&x.text.trim()).flatMap(x=>U.tokenize(x.text).map(t=>({text:t,x:x.bbox.x0,y:x.bbox.y0,w:x.bbox.x1-x.bbox.x0,h:x.bbox.y1-x.bbox.y0}))).slice(0,5000);
  $("ocrMsg").textContent=m("ready")+" · "+ocr.length+" mots";$("prog").hidden=true}
 catch(e){$("ocrMsg").textContent="OCR: "+e.message;return}
 if(await classifyPhoto())last.photo=record(photoAnalysis())}
async function classifyPhoto(){if(!ocr)return false;if(!ocr.length){setV($("pv"),{level:"unknown",key:"noText"});return false}
 try{const r=await api("/v1/classify",{words:ocr.map(b=>b.text),marks:markList(),mode:kind,boxes:ocr.map(b=>({w:b.w,h:b.h}))});pres={...r,words:ocr.map(b=>b.text)};refreshPhoto();return true}
 catch(e){pres=null;drawPhoto();showErr($("pv"),e);return false}}
function drawPhoto(){const cv=$("cv"),x=cv.getContext("2d");if(!img)return;x.drawImage(img,0,0,cv.width,cv.height);if(!ocr||!pres)return;
 ocr.forEach((b,i)=>{const l=pres.langs[i];if(!l||l==="neutral")return;x.lineWidth=Math.max(2,cv.width/300);x.strokeStyle=COL[l];x.fillStyle=COL[l]+"33";x.fillRect(b.x,b.y,b.w,b.h);x.strokeRect(b.x,b.y,b.w,b.h)})}
const photoWords=()=>ocr.map((b,i)=>({...b,lang:pres.langs[i]||"neutral"}));
function refreshPhoto(){if(!ocr||!pres)return;drawPhoto();const words=photoWords(),v=pres.verdict;
 if(kind==="sign"){setV($("pv"),v,v.ratio!=null&&v.other?m("space")+v.ratio.toFixed(1)+m("xother")+".":"");
  const t=words.reduce((a,b)=>(a[b.lang]+=b.w*b.h,a),{fr:0,en:0,mark:0,neutral:0});$("pbar").innerHTML=barHTML(t)}
 else{setV($("pv"),v);$("pbar").innerHTML=barHTML(pres.count)}
 $("pchips").innerHTML=chipsHTML(words)}
function photoAnalysis(){const words=photoWords(),v=pres.verdict;let thumb="";try{const t=document.createElement("canvas"),cv=$("cv"),k=Math.min(1,520/cv.width);t.width=cv.width*k;t.height=cv.height*k;t.getContext("2d").drawImage(cv,0,0,t.width,t.height);thumb=t.toDataURL("image/jpeg",.7)}catch(e){}
 return {type:"photo",name:photoName||(kind==="sign"?m("photo")+" · affiche":m("photo")),level:v.level,key:v.key,summary:{kind,...pres.count,ratio:v.ratio??null},details:{english:enWords(words),thumb}}}
$("pchips").addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(b)toggleMark(b.dataset.w)});
$("kind").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;kind=b.dataset.v;$("kind").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));classifyPhoto()});
function loadFile(f){if(!f||!f.type.startsWith("image/"))return;const im=new Image();im.onload=()=>runOCR(im,f.name);im.src=URL.createObjectURL(f)}
$("file").addEventListener("change",e=>loadFile(e.target.files[0]));
function dropZone(z,onFile,input){["dragover","dragenter"].forEach(t=>z.addEventListener(t,e=>{e.preventDefault();z.classList.add("over")}));["dragleave","drop"].forEach(t=>z.addEventListener(t,()=>z.classList.remove("over")));
 z.addEventListener("drop",e=>{e.preventDefault();onFile(e.dataTransfer.files[0])});z.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();input.click()}})}
dropZone($("drop"),loadFile,$("file"));
$("cv").addEventListener("click",()=>$("file").click());
function sample(which){const c=document.createElement("canvas");c.width=900;c.height=600;const x=c.getContext("2d");
 if(which==="label"){x.fillStyle="#f4ead2";x.fillRect(0,0,900,600);x.fillStyle="#2e4a2a";x.fillRect(0,0,900,120);x.fillStyle="#fff";x.font="bold 54px Arial";x.fillText("Maple Ridge",40,82);
  x.fillStyle="#2e4a2a";x.font="bold 78px Arial";x.fillText("CRUNCHY GRANOLA",40,230);x.font="bold 46px Arial";x.fillText("with roasted almonds",40,300);
  x.font="30px Arial";x.fillText("Granola croquant",40,370);x.font="26px Arial";x.fillText("Keep in a cool dry place",40,450);x.fillText("Net weight 500 g",40,500);x.fillText("Product of Canada",40,550)}
 else{x.fillStyle="#1d1d1d";x.fillRect(0,0,900,600);x.fillStyle="#e8c27a";x.font="bold 110px Georgia";x.fillText("NORTHSIDE",60,200);x.font="bold 80px Georgia";x.fillText("COFFEE",60,300);
  x.fillStyle="#fff";x.font="40px Arial";x.fillText("Café et pâtisseries",60,400);x.font="28px Arial";x.fillText("Ouvert tous les jours",60,460)}
 const im=new Image();im.onload=()=>runOCR(im,which==="label"?"Exemple : Crunchy Granola":"Exemple : Northside Coffee");im.src=c.toDataURL()}
function setKind(k){kind=k;$("kind").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.v===k)))}
$("s1").addEventListener("click",()=>{setKind("label");sample("label")});
$("s2").addEventListener("click",()=>{setKind("sign");if(!marks.has("northside")){const c=co();c.marks=[...(c.marks||[]),"Northside"];loadMarks();persist();renderSpace()}sample("sign")});

// 📝 ---------- text ----------
let tres=null,tTimer=0,tSeq=0;
async function classifyText(){const t=$("ta").value,words=U.tokenize(t).slice(0,5000),seq=++tSeq;
 if(!words.length){tres=null;setV($("tv"),{level:"unknown",key:"noText"});$("tmark").textContent="";$("tchips").innerHTML="";$("tbar").innerHTML="";return}
 try{const r=await api("/v1/classify",{words,marks:markList()});if(seq!==tSeq)return;tres={...r,words};refreshText()}catch(e){if(seq===tSeq){tres=null;showErr($("tv"),e)}}}
function refreshText(){if(!tres)return;setV($("tv"),tres.verdict);$("tbar").innerHTML=barHTML(tres.count);
 const lang=new Map(tres.words.map((w,i)=>[U.norm(w),tres.langs[i]]));
 $("tmark").innerHTML=esc($("ta").value).replace(/[A-Za-zÀ-ÖØ-öø-ÿŒœÆæ][A-Za-zÀ-ÖØ-öø-ÿŒœÆæ-]*/g,w=>{const l=lang.get(U.norm(w));return !l||l==="neutral"?w:`<span class="${l}">${w}</span>`});
 $("tchips").innerHTML=chipsHTML(tres.words.map((w,i)=>({text:w,lang:tres.langs[i]})))}
function textAnalysis(){const t=$("ta").value.trim();return {type:"text",name:t.slice(0,60)+(t.length>60?"…":""),level:tres.verdict.level,key:tres.verdict.key,summary:{...tres.count},details:{english:enWords(tres.words.map((w,i)=>({text:w,lang:tres.langs[i]}))),excerpt:t.slice(0,1500)}}}
$("ta").addEventListener("input",()=>{$("tsaved").textContent="";clearTimeout(tTimer);tTimer=setTimeout(classifyText,600)});
$("tchips").addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(b)toggleMark(b.dataset.w)});
$("tsave").addEventListener("click",()=>{if(!tres)return;last.text=record(textAnalysis());$("tsaved").textContent=m("saved")});

// 🛒 ---------- catalogue ----------
let csv="",csvName="",cols=null,cat=null,catRun=0;
const SAMPLE=`Handle,Title,Body (HTML),Vendor,Variant Price
sirop-erable,Sirop d'érable biologique,<p>Sirop pur de catégorie A. Goût riche et doré.</p>,Érablière Lavoie,14.99
granola,Crunchy Maple Granola,<p>Oats roasted with pure maple syrup and almonds. Perfect for breakfast.</p>,Maple Ridge,8.49
the-vert,Thé vert / Green tea,<p>Thé vert biologique en feuilles. Organic loose leaf green tea.</p>,Zen Leaf,11.00
savon,Savon artisanal à l'avoine,<p>Fabriqué à la main au Québec. Doux pour la peau.</p>,Savonnerie du Fleuve,7.50
bougie,Soy Candle Vanilla,<p>Hand poured soy wax candle with a cotton wick. Burn time 40 hours.</p>,Northside,22.00
chocolat,Chocolat noir 70 %,<p>Dark chocolate bar, rich and smooth. Chocolat noir intense.</p>,Cacao Nord,5.25
tuque,Tuque en laine mérinos,<p>Chaude et légère, tricotée au Québec.</p>,Laine Boréale,34.00
mug,Coffee Mug Ceramic,<p>Dishwasher safe. Holds 350 ml.</p>,Northside,18.00`;
function loadCSV(t,name){csvName=name||"";csv=t;cols=null;runCatalog()}
async function runCatalog(){if(!csv)return;const run=++catRun;const {header,cols:use,items}=U.catalogItems(csv,cols);cols=use;
 cat={header,cols:use,results:[],parts:[],total:items.length,stopped:""};trial("");renderCat();
 for(const ch of U.chunks(items)){try{const r=await api("/v1/catalog",{items:ch,marks:markList()});if(run!==catRun)return;cat.results.push(...r.results);cat.parts.push({results:r.results,tag:r.tag});renderCat();if(r.quota&&r.quota.partial){trial(m("trialCat")(cat.results.length,cat.total));break}}
  catch(e){if(run!==catRun)return;cat.stopped=apiMsg(e);trial(e.status===429?m("trialCat")(cat.results.length,cat.total):cat.stopped);break}}
 renderCat();if(cat.results.length)last.cat=record(catAnalysis())}
function catSummary(){const s={pass:0,warn:0,fail:0,unknown:0};cat.results.forEach(i=>s[i.verdict.level]++);return s}
function renderCat(){if(!cat){$("csum").innerHTML="";$("ctab").innerHTML="";$("cols").innerHTML="";return}
 $("cols").innerHTML=cat.header.map((h,i)=>`<label><input type="checkbox" data-c="${i}"${cat.cols.includes(i)?" checked":""}>${esc(h||"col "+(i+1))}</label>`).join("");
 const s=catSummary();$("csum").innerHTML=[["pass","var(--green)"],["warn","var(--amber)"],["fail","var(--red)"]].map(([k,c])=>`<div style="background:${c}"><b>${s[k]}</b>${esc(m(k))}</div>`).join("");
 const order={fail:0,warn:1,unknown:2,pass:3};
 $("ctab").innerHTML=cat.results.slice().sort((a,b)=>order[a.verdict.level]-order[b.verdict.level]).map(i=>`<tr><td>${+i.row||""}</td><td><span class="dot" style="background:${LVL[i.verdict.level]||LVL.unknown}"></span>${esc(i.name)}</td><td>${i.frShare==null?"–":Math.round(i.frShare*100)+" %"}</td><td>${(i.english||[]).map(w=>`<button class="chip" style="min-height:30px;font-size:13px" data-w="${esc(w)}">${esc(w)}</button>`).join(" ")}</td></tr>`).join("")}
function catAnalysis(){const s=catSummary(),lvl=s.fail?"fail":s.warn?"warn":"pass";
 return {type:"catalog",name:csvName||"Catalogue",level:lvl,key:null,summary:{...s,total:cat.results.length,of:cat.total},details:{items:cat.results.filter(i=>i.verdict.level!=="pass").map(i=>({row:i.row,name:i.name,level:i.verdict.level,fr:i.frShare,english:i.english}))}}}
$("cols").addEventListener("change",e=>{const i=+e.target.dataset.c;cols=e.target.checked?[...cols,i].sort((a,b)=>a-b):cols.filter(c=>c!==i);runCatalog()});
$("ctab").addEventListener("click",e=>{const b=e.target.closest("[data-w]");if(b)toggleMark(b.dataset.w)});
$("csample").addEventListener("click",()=>loadCSV(SAMPLE,"Exemple : boutique"));
const csvFile=f=>{if(f)f.text().then(t=>loadCSV(t,f.name))};
$("cfile").addEventListener("change",e=>csvFile(e.target.files[0]));dropZone($("cdrop"),csvFile,$("cfile"));
$("copy").addEventListener("click",async()=>{if(!cat)return;const s=catSummary();const lines=[m("rep")+" · "+new Date().toLocaleDateString(lang==="fr"?"fr-CA":"en-CA"),`${m("pass")}: ${s.pass} · ${m("warn")}: ${s.warn} · ${m("fail")}: ${s.fail}`,"",...cat.results.filter(i=>i.verdict.level!=="pass").map(i=>`#${i.row} ${i.name} — ${m(i.verdict.level)} — ${(i.english||[]).join(", ")}`)];
 try{await navigator.clipboard.writeText(lines.join("\n"));$("copied").textContent=m("copied")}catch(e){$("copied").textContent=m("cfail")}});

// 🌐 ---------- website (crawled by the Conforme server) ----------
let site=null,siteRun=0;
async function runSite(url,max){const run=++siteRun;site={origin:"",pages:[],state:null,report:null,demo:false};trial("");$("sdetail").hidden=true;
 const prog=$("sprog"),txt=$("sprogTxt");prog.hidden=false;txt.textContent="";$("sgo").disabled=true;
 let stop="";
 try{let r=await api("/v1/site",{url,maxPages:max,marks:markList()});
  for(;;){if(run!==siteRun)return;site.pages.push(...r.pages);site.state=r.state;site.origin=r.origin;
   prog.firstElementChild.style.width=Math.min(100,site.pages.length/max*100)+"%";txt.textContent=m("sprog")(site.pages.length,max);
   if(r.done)break;r=await api("/v1/site",{state:r.state,marks:markList()})}}
 catch(e){stop=apiMsg(e);if(e.status===429)trial(stop)}
 $("sgo").disabled=false;prog.hidden=true;
 if(site.state&&site.pages.length){try{const rr=await api("/v1/site/report",{state:site.state,pages:site.pages});site.report=rr.report;renderSite();last.site=record(siteAnalysis());if(stop)txt.textContent=stop}catch(e){showErr($("sv"),e)}}
 else if(stop)showErr($("sv"),Object.assign(new Error(stop),{status:429,data:{}}));else setV($("sv"),{level:"unknown",key:"siteEmpty"})}
function renderSite(){if(!site||!site.report)return;const r=site.report;setV($("sv"),r,site.origin?"("+site.origin.replace(/^https?:\/\//,"")+")":"");$("sdetail").hidden=false;
 $("skpi").innerHTML=[[r.pages,m("kp1")],[r.frPages,m("kp2")],[Math.round(r.coverage*100)+" %",m("kp3")],[r.untranslatedCount,m("kp4")]].map(([a,b])=>`<div><b>${esc(a)}</b><small>${esc(b)}</small></div>`).join("");
 $("smissing").innerHTML=r.missing.length?r.missing.map(u=>`<li><a href="${esc(safeUrl(u))}" rel="noopener">${esc(u)}</a></li>`).join(""):`<li>${esc(m("none"))}</li>`;
 $("suntr").innerHTML=r.untranslated.length?r.untranslated.map(p=>`<div class="unt"><a href="${esc(safeUrl(p.url))}" rel="noopener">${esc(p.url)}</a>${p.sentences.slice(0,6).map(t=>`<q>${esc(t)}</q>`).join("")}</div>`).join(""):`<p class="hint">${esc(m("none"))}</p>`}
function siteAnalysis(){const r=site.report;return {type:"site",name:(site.origin||"").replace(/^https?:\/\//,""),level:r.level,key:r.key,summary:{pages:r.pages,frPages:r.frPages,enPages:r.enPages,coverage:r.coverage,untranslatedCount:r.untranslatedCount},details:{missing:r.missing.slice(0,200),untranslated:r.untranslated.slice(0,60).map(p=>({url:p.url,sentences:p.sentences.slice(0,8)}))}}}
$("siteForm").addEventListener("submit",e=>{e.preventDefault();let u=$("surl").value.trim();if(!u)return;if(!/^https?:\/\//i.test(u))u="https://"+u;runSite(u,Math.min(lim().sitePages,+$("smax").value||10))});
// 🧪 sample: a crawl of an invented shop, computed in advance
const DEMO={"origin":"https://boutique-exemple.ca","report":{"level":"warn","key":"siteGaps","pages":9,"frPages":4,"enPages":5,"mixed":0,"coverage":0.8,"missing":["https://boutique-exemple.ca/shipping"],"untranslated":[{"url":"https://boutique-exemple.ca/fr/","sentences":["Free shipping on all orders this week only!"]},{"url":"https://boutique-exemple.ca/fr/shop","sentences":["Add to cart","Customers who bought this also liked our gift sets."]}],"untranslatedCount":3}};
$("siteDemo").addEventListener("click",()=>{site={origin:DEMO.origin,pages:[],state:null,report:DEMO.report,demo:true};renderSite()});

// 🧾 ---------- PDF report ----------
const fmtDate=d=>new Date(d).toLocaleDateString(lang==="fr"?"fr-CA":"en-CA",{year:"numeric",month:"long",day:"numeric"});
const typeName=t=>["photo","text","catalog","site"].includes(t)?m(t):"?";
function reportHTML(a){const c=state.companies.find(x=>x.id===a.companyId)||co(),branded=lim().brandedPdf;
 const head=`<div class="rh"><div><h1>${esc(m("rTitle"))}</h1><div class="meta">${esc(m("rLaw"))} · ${esc(typeName(a.type))} · ${esc(m("rDate"))} : ${esc(fmtDate(a.date||Date.now()))}</div>${c.name?`<div style="font-size:14pt;font-weight:700;margin-top:4px">${esc(c.name)}</div>`:""}</div>${branded&&/^data:image\//.test(c.logo||"")?`<img src="${esc(c.logo)}" alt="">`:""}</div>`;
 const v=vtext(a);const verdict=`<div class="rv" style="background:${LVL[a.level]||LVL.unknown}"><b style="font-size:14pt">${esc(v[0])}</b><br>${esc(v[1]||"")}</div>`;
 let body=`<p><b>${esc(a.name||"")}</b></p>`;const d=a.details||{},s=a.summary||{};
 if(a.type==="photo"||a.type==="text"){
  if(/^data:image\//.test(d.thumb||""))body+=`<img src="${esc(d.thumb)}" alt="" style="max-width:100%;max-height:260px;border:1px solid #ccc;border-radius:6px">`;
  body+=`<h2>${esc(m("rWords"))}</h2><p>${d.english&&d.english.length?d.english.map(esc).join(", "):esc(m("none"))}</p>`;
  if(d.excerpt)body+=`<h2>Texte</h2><p style="white-space:pre-wrap">${esc(d.excerpt)}</p>`}
 if(a.type==="catalog"){body+=`<p>${esc(m("pass"))} : ${s.pass||0} · ${esc(m("warn"))} : ${s.warn||0} · ${esc(m("fail"))} : ${s.fail||0}</p><h2>${esc(m("rItems"))}</h2><table><tr><th>#</th><th>${esc(tx("c2"))}</th><th>${esc(m("rFr"))}</th><th>${esc(m("rWords"))}</th></tr>${(d.items||[]).map(i=>`<tr><td>${i.row}</td><td>${esc(i.name)}</td><td>${i.fr==null?"–":Math.round(i.fr*100)+" %"}</td><td>${esc(i.english.join(", "))}</td></tr>`).join("")}</table>`}
 if(a.type==="site"){body+=`<p>${s.pages} ${esc(m("kp1"))} · ${s.frPages} ${esc(m("kp2"))} · ${Math.round((s.coverage||0)*100)} % ${esc(m("kp3"))} · ${s.untranslatedCount} ${esc(m("kp4"))}</p><h2>${esc(tx("smiss"))}</h2><ul>${(d.missing||[]).map(u=>`<li>${esc(u)}</li>`).join("")||`<li>${esc(m("none"))}</li>`}</ul><h2>${esc(tx("sun"))}</h2>${(d.untranslated||[]).map(p=>`<p><b>${esc(p.url)}</b><br>${p.sentences.map(t=>"« "+esc(t)+" »").join("<br>")}</p>`).join("")||esc(m("none"))}`}
 const cert=a.cert&&/^[\w-]+\.[\w-]+$/.test(a.cert.token||"")?`<div class="cert"><b>${esc(m("rCert"))} ${esc(String(a.cert.id||"").slice(0,8).toUpperCase())}</b><br>${esc(m("rCertHow"))}<br><span style="font-size:7pt;word-break:break-all">${esc(VERIFY+"#"+a.cert.token)}</span></div>`:"";
 return head+verdict+cert+body+`<div class="foot">${esc(m("rBy"))} · ${esc(m("rDisc"))}${branded?"":"<br><b>"+esc(m("rTrial"))+"</b>"}</div>`}
function printReport(a){$("report").innerHTML=reportHTML(a);setTimeout(()=>{try{window.print()}catch(e){}},60)}
const VERIFY=location.origin+location.pathname.replace(/[^/]*$/,"")+"verifier.html";
// 🧾 paid plans: the server signs the report, so anyone can check it is genuine
async function certify(t){if(!lim().brandedPdf)return null;try{
 if(t==="cat"&&cat&&cat.parts.length)return await api("/v1/certify",{type:"catalog",name:csvName,parts:cat.parts});
 if(t==="site"&&site&&site.state)return await api("/v1/certify",{type:"site",name:site.origin,state:site.state,pages:site.pages});
 if(t==="photo"&&pres)return await api("/v1/certify",{type:"photo",name:photoName,words:pres.words,result:{langs:pres.langs,count:pres.count,verdict:pres.verdict},tag:pres.tag});
 if(t==="text"&&tres)return await api("/v1/certify",{type:"text",name:$("ta").value.slice(0,60),words:tres.words,result:{langs:tres.langs,count:tres.count,verdict:tres.verdict},tag:tres.tag});
 }catch(e){}return null}
document.addEventListener("click",async e=>{const b=e.target.closest("[data-pdf]");if(!b)return;const t=b.dataset.pdf;
 const a=t==="photo"&&pres?photoAnalysis():t==="text"&&tres?textAnalysis():t==="cat"&&cat&&cat.results.length?catAnalysis():t==="site"&&site&&site.report?siteAnalysis():null;
 if(!a)return;b.disabled=true;const c=await certify(t);b.disabled=false;
 const cert=c?{token:c.token,id:c.report.id}:null;
 const key={photo:"photo",text:"text",cat:"cat",site:"site"}[t];if(cert&&last[key]){last[key].cert=cert;persist()}
 printReport({...a,cert,date:new Date().toISOString(),companyId:co().id})});

// 🏢 ---------- My space ----------
function renderSpace(){if(!state)return;const c=co(),l=lim();
 $("coSel").innerHTML=state.companies.map(x=>`<option value="${esc(x.id)}"${x.id===c.id?" selected":""}>${esc(x.name||m("coNew"))}</option>`).join("");
 $("coDel").hidden=state.companies.length<2;
 if(document.activeElement!==$("coName"))$("coName").value=c.name||"";
 const lg=/^data:image\/(png|jpeg|webp);base64,/.test(c.logo||"")?c.logo:"";$("coLogo").hidden=!lg;$("logoDel").hidden=!lg;if(lg)$("coLogo").src=lg;
 $("markList").innerHTML=(c.marks||[]).map(w=>`<button class="chip mark" data-m="${esc(w)}" title="×">${esc(w)} ×</button>`).join("");
 const mine=state.analyses.filter(a=>a.companyId===c.id);
 $("histBody").innerHTML=mine.length?mine.map(a=>`<tr><td>${esc(new Date(a.date).toLocaleDateString(lang==="fr"?"fr-CA":"en-CA"))}</td><td><b>${esc(typeName(a.type))}</b><br><span class="hint">${esc(a.name||"")}</span></td><td><span class="lvl" style="background:${LVL[a.level]||LVL.unknown}">${esc(vtext(a)[0])}</span></td><td><div class="hact"><button data-hp="${a.id}">PDF</button><button data-hd="${a.id}" aria-label="${esc(m("del"))}">×</button></div></td></tr>`).join(""):`<tr><td colspan="4" class="hint">${esc(m("noHist"))}</td></tr>`;
 const pts=mine.slice(0,24).reverse().map(a=>({s:S.score(a),a})).filter(p=>p.s!=null);
 $("chart").innerHTML=pts.map(p=>`<i title="${esc(typeName(p.a.type))} · ${p.s} %" style="height:${Math.max(3,p.s)}%;background:${p.s>=90?LVL.pass:p.s>=50?LVL.warn:LVL.fail}"><span>${p.s}</span></i>`).join("");
 $("planBadge").textContent=lic.valid?L.PLANS[lic.plan].label:m("free");$("portal").hidden=!CFG.portal;if(CFG.portal)$("portal").href=CFG.portal}
$("coSel").addEventListener("change",e=>{state.settings.current=e.target.value;loadMarks();persist();renderSpace();refresh()});
$("coAdd").addEventListener("click",()=>{if(state.companies.length>=lim().companies){$("licMsg").textContent=m("coLimit");return}const c={id:S.uid(),name:"",logo:"",marks:[]};state.companies.push(c);state.settings.current=c.id;loadMarks();persist();renderSpace();$("coName").focus()});
$("coDel").addEventListener("click",()=>{if(state.companies.length<2)return;const id=co().id;state.companies=state.companies.filter(c=>c.id!==id);state.analyses=state.analyses.filter(a=>a.companyId!==id);state.settings.current=state.companies[0].id;loadMarks();persist();renderSpace();refresh()});
$("coName").addEventListener("input",e=>{co().name=e.target.value;persist();const o=$("coSel").selectedOptions[0];if(o)o.textContent=e.target.value||m("coNew")});
$("logoFile").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{const k=Math.min(1,300/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);co().logo=c.toDataURL("image/png");persist();renderSpace()};im.src=URL.createObjectURL(f)});
$("logoDel").addEventListener("click",()=>{co().logo="";persist();renderSpace()});
$("markForm").addEventListener("submit",e=>{e.preventDefault();const v=$("markIn").value.trim();if(!v)return;const c=co();c.marks=c.marks||[];v.split(/[,;]/).map(x=>x.trim()).filter(Boolean).forEach(w=>{U.tokenize(w).forEach(t=>{if(!c.marks.map(U.norm).includes(U.norm(t)))c.marks.push(t)})});$("markIn").value="";loadMarks();persist();renderSpace();reclassify()});
$("markList").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(b)toggleMark(U.norm(b.dataset.m))});
$("histBody").addEventListener("click",e=>{const p=e.target.closest("[data-hp]"),d=e.target.closest("[data-hd]");
 if(p){const a=state.analyses.find(x=>x.id===p.dataset.hp);if(a)printReport(a)}
 if(d){state.analyses=state.analyses.filter(x=>x.id!==d.dataset.hd);persist();renderSpace()}});
async function applyLicence(key,quiet){lic=await L.verify(CFG.publicKey,key);
 $("licMsg").textContent=!key?"":lic.valid?m("licOk")(L.PLANS[lic.plan].label,lic.company,lic.expires):(m("licBad")[lic.reason]||m("licBad").format);
 if(!lic.valid&&lic.reason==="expired")lic={valid:false,plan:"free"};renderSpace();if(!quiet)refresh()}
$("licForm").addEventListener("submit",async e=>{e.preventDefault();const k=$("licIn").value.trim();state.settings.licence=k;await persist();await applyLicence(k)});
$("bkOut").addEventListener("click",()=>{const json=S.exportJSON(state),name="conforme-sauvegarde-"+new Date().toLocaleDateString("en-CA")+".json";
 try{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([json],{type:"application/json"}));a.download=name;document.body.appendChild(a);a.click();a.remove()}catch(e){}
 $("bkText").hidden=false;$("bkText").textContent=json.slice(0,4000)+(json.length>4000?"\n…":"")});
$("bkIn").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;f.text().then(async t=>{try{state=S.importJSON(t);await persist();loadMarks();await applyLicence(state.settings.licence||"",true);$("bkMsg").textContent=m("bkDone");refresh()}catch(err){$("bkMsg").textContent=m("bkErr")}})});

// 🧹 right to erasure: wipe everything kept in this browser
$("wipe").addEventListener("click",()=>{$("wipeYes").hidden=false;$("wipeNo").hidden=false;$("wipe").hidden=true;$("wipeYes").focus()});
$("wipeNo").addEventListener("click",()=>{$("wipeYes").hidden=true;$("wipeNo").hidden=true;$("wipe").hidden=false});
$("wipeYes").addEventListener("click",async()=>{await S.wipe();try{localStorage.clear()}catch(e){}location.hash="";location.reload()});

// 💳 ---------- plans ----------
function wireBuy(id,plan){const a=$(id),url=CFG.stripe&&CFG.stripe[plan];if(url){a.href=url;a.target="_blank";a.rel="noopener"}else{a.href=CFG.contact;a.textContent=m("contact")}}

// 🔀 ---------- tabs, hash, language ----------
function openTab(t){const b=document.querySelector(`[data-tab="${t}"]`);if(!b)return;document.querySelectorAll("[data-tab]").forEach(x=>x.setAttribute("aria-selected",String(x===b)));document.querySelectorAll("[data-pane]").forEach(p=>p.hidden=p.dataset.pane!==t)}
document.querySelector(".tabs").addEventListener("click",e=>{const b=e.target.closest("[data-tab]");if(b)openTab(b.dataset.tab)});
function route(){const h=location.hash.slice(1);
 if(h.startsWith("licence=")){const k=decodeURIComponent(h.slice(8));history.replaceState(null,"",location.pathname+"#espace");$("licIn").value=k;state.settings.licence=k;persist().then(()=>applyLicence(k));openTab("espace");$("outil").scrollIntoView();return}if(h==="merci"){$("merci").hidden=false;openTab("espace")}else if(["photo","text","cat","site","espace"].includes(h)){openTab(h);if(h!=="photo")$("outil").scrollIntoView()}}
window.addEventListener("hashchange",route);
function refresh(){refreshPhoto();refreshText();renderCat();renderSite()}
function setLang(l){lang=l;document.documentElement.lang=l;document.querySelectorAll("[data-i]").forEach(e=>{const v=l==="en"?EN[e.dataset.i]:FRT[e.dataset.i];if(v!=null)e.textContent=v});
 document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.l===l)));
 if(!ocr)$("pv").innerHTML=`<h3>${esc(l==="en"?EN.wait:FRT.wait)}</h3><p>${esc(l==="en"?EN.waitp:FRT.waitp)}</p>`;
 if(!site)$("sv").innerHTML=`<h3>${esc(l==="en"?EN.swait:FRT.swait)}</h3><p>${esc(l==="en"?EN.swaitp:FRT.swaitp)}</p>`;
 wireBuy("buyPme","pme");wireBuy("buyPro","pro");
 if(state){state.settings.lang=l;persist();renderSpace();if(state.settings.licence)applyLicence(state.settings.licence,true)}refresh()}
document.querySelector(".lang").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setLang(b.dataset.l)});

// 🚀 ---------- start ----------
(async()=>{state=await S.load();loadMarks();
 const L0=state.settings.lang||((navigator.language||"fr").slice(0,2)==="en"?"en":"fr");
 if(state.settings.licence){$("licIn").value=state.settings.licence;await applyLicence(state.settings.licence,true)}
 setLang(L0);renderSpace();route();
 classifyText()})();
}
