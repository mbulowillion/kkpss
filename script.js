const FI={"Science labs":"🧪","Practical":"🛠️","ICT":"💻","Boarding":"🏠"};
const F=[["Science labs","Chemistry Laboratory","Practical chemistry for pure and ordinary science."],["Science labs","Biology Laboratory","Practical biology work."],["Science labs","Physics Laboratory","Experiments and demonstrations."],["Practical","Metal Fabrication Workshop","Design and Technology practicals."],["Practical","Woodwork Workshop","Design and Technology practicals."],["ICT","Computer Laboratory","Fully functional, with Starlink internet."],["Boarding","Girls’ Hostels","Northern part of the school."],["Boarding","Boys’ Hostels","Western part of the school."],["Boarding","Dining Hall","Large hall for all learners."],["Boarding","Kitchen / Boarding Section","Where learners are fed."],["Boarding","Tuck Shop","Snacks, drinks and more."]];
/* Image files stored in the images folder */
const IMG={
 "lab1": "images/lab1.jpg",
 "lab2": "images/lab2.jpg",
 "c1": "images/c1.jpg",
 "c2": "images/c2.jpg",
 "c3": "images/c3.jpg",
 "c4": "images/c4.jpg",
 "c5": "images/c5.jpg",
 "c6": "images/c6.jpg",
 "adm": "images/adm.jpg",
 "c7": "images/c7.jpg",
 "logo": "images/logo.jpg",
 "hero": "images/hero.jpg"
};
document.querySelectorAll("[data-img]").forEach(e=>e.src=IMG[e.dataset.img]);
const LAB=[["lab1","Computer lesson in progress"],["lab2","Smartboard lesson in the computer lab"]];
const CAMP=[["c1","Classroom blocks"],["c2","Flagpole and school grounds"],["c3","Garden courtyard"],["c4","Hedged walkways"],["c5","Shaded path between blocks"],["c6","School signboard"],["adm","Administration block"],["c7","Classroom block"]];
function gal(id,a){document.getElementById(id).innerHTML=a.map(x=>`<figure data-k="${x[0]}" data-c="${x[1]}"><img src="${IMG[x[0]]}" alt="${x[1]}" loading="lazy"><figcaption>${x[1]}</figcaption></figure>`).join("")}
gal("labgal",LAB);gal("campgal",CAMP);
const lb=document.getElementById("lb");
document.addEventListener("click",e=>{const f=e.target.closest(".gal figure");if(f){lb.querySelector("img").src=IMG[f.dataset.k];lb.querySelector("p").textContent=f.dataset.c;lb.style.display="flex"}else if(lb.contains(e.target))lb.style.display="none"});
document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.style.display="none"});
const $=s=>document.querySelector(s);
function tabs(el,names,fn){el.innerHTML="";names.forEach((n,i)=>{const b=document.createElement("button");b.className="tab";b.textContent=n;b.setAttribute("aria-selected",i==0);b.onclick=()=>{[...el.children].forEach(c=>c.setAttribute("aria-selected",c===b));fn(n)};el.appendChild(b)});fn(names[0])}
tabs($("#ftabs"),["All",...new Set(F.map(f=>f[0]))],n=>{$("#fbody").innerHTML=F.filter(f=>n=="All"||f[0]==n).map(f=>`<div class="card"><span class="ic2">${FI[f[0]]}</span><h3>${f[1]}</h3><span class="chip">${f[0]}</span><p>${f[2]}</p></div>`).join("")});
document.querySelectorAll("[data-n]").forEach(e=>{const t=+e.dataset.n;e.textContent="0";const run=()=>{let c=0;const st=Math.max(1,Math.ceil(t/60));const i=setInterval(()=>{c=Math.min(t,c+st);e.textContent=c.toLocaleString("en-US");if(c>=t)clearInterval(i)},22)};if("IntersectionObserver" in window){const o=new IntersectionObserver(es=>{if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.4});o.observe(e)}else run()});

const T={OBC:"OBC · Grades 10–12",CBC:"CBC · Forms 1–4",Both:"OBC & CBC",Pure:"Pure science"};
const DEP={
"Mathematics":{i:"➗",d:"Ordinary and additional mathematics, plus the CBC Mathematics II.",s:[["Mathematics (Ordinary)","OBC","Ordinary mathematics under the OBC syllabus."],["Additional Mathematics","OBC","Additional mathematics under the OBC syllabus."],["Mathematics II","CBC","Offered under the competence-based curriculum."]]},
"Natural Sciences":{i:"🔬",d:"Pure and ordinary sciences, agriculture, computer science and ICT, supported by three laboratories.",s:[["Chemistry","Both","Pure science taught in the chemistry laboratory, Forms 1–4 and Grades 10–12."],["Physics","Both","Pure science taught in the physics laboratory, Forms 1–4 and Grades 10–12."],["Biology","Both","Taught in the biology laboratory, Forms 1–4 and Grades 10–12."],["Science (Ordinary)","Both","Ordinary science for Forms 1–4 and Grades 10–12."],["Agricultural Science","Both","One of the school’s career pathways."],["Computer Science","OBC","Offered in Grades 10–12; the last cohort completes after next year."],["ICT","CBC","Forms 1 and 2 now; Form 3 next year and Form 4 the year after."]]},
"Social Sciences":{i:"🌍",d:"Civic education, religious education and geography.",s:[["Civic Education","Both","Offered in Grades 10–12 and Forms 1–4."],["Religious Education","OBC","Offered in Grades 10–12."],["Geography","OBC","Offered in Grades 10–12."]]},
"Languages":{i:"📚",d:"English, literature and our Zambian language.",s:[["English","","Language of instruction and examination."],["Literature in English","","Study of literary texts in English."],["Ichibemba","","Zambian language."]]},
"Business":{i:"💼",d:"Accounts, commerce and education principles.",s:[["Principles of Accounts","OBC","Offered in Grades 10–12."],["Commerce","OBC","Offered in Grades 10–12."],["Principles of Education","OBC","Offered in Grades 10–12."]]},
"Design & Technology":{i:"⚙️",d:"A practical department with metal fabrication and woodwork workshops.",s:[["Design and Technology","","Hands-on practical subject in our workshops."]]}
};

const R={moe:["📘 Teaching modules (MoE)","https://www.edu.gov.zm/?page_id=1142"],ecz:["📝 ECZ exams & syllabi","https://www.exams-council.org.zm/"],el:["💻 E-learning portals","https://www.edu.gov.zm/?page_id=1215"],lp:["📱 Learning Passport","https://learningpassport.org/"]};
function lk(c){const o=c=="OBC"?["ecz","moe","el","lp"]:["moe","el","ecz","lp"];return `<div class="lk">`+o.map((k,i)=>`<a class="${i?"s":""}" href="${R[k][1]}" target="_blank" rel="noopener">${R[k][0]}</a>`).join("")+`</div>`}
let cur="Mathematics",flt="All";
function renderDept(){const q=$("#q").value.trim().toLowerCase();let items,head="";
 if(q){items=Object.entries(DEP).flatMap(([n,d])=>d.s.map(s=>[...s,n])).filter(s=>s[0].toLowerCase().includes(q))}
 else{const d=DEP[cur];head=`<div class="dh"><span class="ic">${d.i}</span><div><h3>${cur} Department</h3><p>${d.d}</p></div></div>`;items=d.s.map(s=>[...s,cur])}
 items=items.filter(s=>flt=="All"||s[1]==flt||s[1]=="Both"||s[1]=="");
 $("#dhead").innerHTML=head;
 $("#deptbody").innerHTML=items.length?items.map(s=>`<details class="card"><summary>${s[0]}</summary>${s[1]?`<span class="chip">${T[s[1]]}</span>`:""}<span class="chip">${s[3]}</span><p>${s[2]}</p>${lk(s[1])}</details>`).join(""):`<div class="card"><p>No subjects match.</p></div>`}
tabs($("#ctabs"),["All levels","OBC (Grades 10–12)","CBC (Forms 1–4)"],n=>{flt=n.startsWith("OBC")?"OBC":n.startsWith("CBC")?"CBC":"All";renderDept()});
tabs($("#tabs"),Object.keys(DEP),n=>{cur=n;$("#q").value="";renderDept()});
$("#q").oninput=renderDept;
const O=[["Head Teacher","Overall leadership of the school.","+260975579840"],["Deputy Head Teacher","Academic and administrative support.","+260978065643"],["Accountant","School finances and fees."],["Procurement Office","Purchasing and supplies."],["Stores Office","Stock, equipment and materials."]];
$("#offices").innerHTML=O.map(o=>`<div class="card"><span class="ic2">🏢</span><h3>${o[0]}</h3><p>${o[1]}</p>${o[2]?`<p><a class="tel" href="tel:${o[2]}">📞 ${o[2]}</a></p>`:""}</div>`).join("");
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
document.querySelectorAll("#about,#depts>div,#admin,#facilities>div,#campus,#contact").forEach(s=>{s.classList.add("rv");io.observe(s)});
const tp=$("#top");addEventListener("scroll",()=>tp.style.display=scrollY>500?"block":"none");tp.onclick=()=>scrollTo({top:0,behavior:"smooth"});

const NEWS=(window.NEWS_DATA||[]).slice().sort((a,b)=>b.date.localeCompare(a.date)).slice(0,6).map(n=>[n.category,n.title,n.summary,n.id]);
tabs($("#ntabs"),["All",...new Set(NEWS.map(n=>n[0]))],c=>{$("#nbody").innerHTML=NEWS.filter(n=>c=="All"||n[0]==c).map(n=>`<div class="card"><span class="chip">${n[0]}</span><h3 style="margin-top:6px">${n[1]}</h3><p>${n[2]}</p><p><a class="tel" href="news.html#${n[3]}">Read more →</a></p></div>`).join("")});
const FAQ=[["When does the school close and open?","The school closes on 4th December, 2026 and opens on 12th January, 2027."],["Which curriculum do you follow?","We teach the OBC syllabus in Grades 10–12 and the competence-based curriculum (CBC) in Forms 1–4. See Levels & curriculum for each level’s subjects."],["Is the school co-educational and boarding?","Yes. We accept boys and girls. Girls’ hostels are in the northern part of the school and boys’ hostels in the west."],["Which career pathways do you offer?","Natural Sciences, Agricultural Science, and Design & Technology."],["Do you offer A-level?","Yes, our first A-level students will be enrolled next year."],["Does the school have computers and internet?","Yes. We have a functional computer laboratory, and the lab and administration block use Starlink internet."],["How many learners and teachers are there?","About 1,067 learners and about 65 teachers."],["How do I contact the school?","Call the head teacher on +260 975 579 840, the deputy head teacher on +260 978 065 643, or email kksecschool@gmail.com."]];
$("#faqbody").innerHTML=FAQ.map(q=>`<details class="card"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("");
$("#menu").onclick=()=>$("#nav").classList.toggle("open");
$("#nav").onclick=e=>{if(e.target.tagName=="A")$("#nav").classList.remove("open")};
document.querySelectorAll("#resources,#mission,#admissions,#life>div,#news,#faq>div").forEach(s=>{s.classList.add("rv");io.observe(s)});

const SL=[["hero","Mbulo Willion","Chinsali, Muchinga Province · Learning for service"],["lab1","A functional computer laboratory with Starlink internet","ICT and Computer Science for every learner"],["c1","First A-level students enrol next year","Apply online today"],["c3","Natural Sciences, Agricultural Science, Design & Technology","Our career pathways"]];
let si=0,st;
$("#slides").innerHTML=SL.map(s=>`<div class="sl" style="background-image:url(${IMG[s[0]]})"></div>`).join("");
$("#dots").innerHTML=SL.map((_,i)=>`<i data-i="${i}"></i>`).join("");
function show(n){si=(n+SL.length)%SL.length;document.querySelectorAll(".sl").forEach((e,i)=>e.classList.toggle("on",i==si));document.querySelectorAll("#dots i").forEach((e,i)=>e.classList.toggle("on",i==si));$("#ht").textContent=SL[si][1];$("#hp").textContent=SL[si][2];clearInterval(st);st=setInterval(()=>show(si+1),6500)}
$("#hl").onclick=()=>show(si-1);$("#hr").onclick=()=>show(si+1);$("#dots").onclick=e=>{if(e.target.dataset.i)show(+e.target.dataset.i)};show(0);
document.addEventListener("click",e=>{const b=e.target.closest(".ddb");document.querySelectorAll(".dd").forEach(d=>{if(b&&d===b.parentNode)d.classList.toggle("open");else d.classList.remove("open")})});
$("#nav").addEventListener("click",e=>{if(e.target.closest("a"))$("#nav").classList.remove("open")});
$("#srch").onclick=()=>{$("#depts").scrollIntoView({behavior:"smooth"});setTimeout(()=>$("#q").focus(),500)};
const sel=$("#subjsel");
Object.entries(DEP).forEach(([n,d])=>{const g=document.createElement("optgroup");g.label=n;d.s.forEach((s,i)=>{const o=document.createElement("option");o.value=n+"|"+i;o.textContent=s[0];g.appendChild(o)});sel.appendChild(g)});
sel.onchange=()=>{if(!sel.value){$("#subjres").innerHTML="";return}
 const [n,i]=sel.value.split("|");const s=DEP[n].s[i];const t=encodeURIComponent(s[0].replace(/\s*\(.*?\)/,""));
 const moe="https://www.edu.gov.zm/?s="+t;
 $("#subjres").innerHTML=`<div class="dh" style="margin:0"><span class="ic">${DEP[n].i}</span><div><h3>${s[0]}</h3><p>${n} Department${s[1]?" · "+T[s[1]]:""}. ${s[2]}</p></div></div><div class="lk"><a href="${moe}" target="_blank" rel="noopener">📘 Ministry of Education materials: ${s[0]}</a><a class="s" href="https://www.exams-council.org.zm/?s=${t}" target="_blank" rel="noopener">📝 ECZ: ${s[0]}</a><a class="s" href="${R.moe[1]}" target="_blank" rel="noopener">All teaching modules</a><a class="s" href="${R.lp[1]}" target="_blank" rel="noopener">Learning Passport</a></div><p class="note">If a new tab did not open, tap the first button. Results come from the Ministry’s website search.</p>`;
 window.open(moe,"_blank","noopener")};
const FT=[["Admission application","f-admission"],["Parent request","f-request"],["Feedback","f-feedback"]];
tabs($("#ftabs2"),FT.map(x=>x[0]),n=>{FT.forEach(x=>{$("#"+x[1]).hidden=x[0]!=n})});
document.querySelectorAll("form.nf").forEach(f=>f.onsubmit=async e=>{e.preventDefault();const r=f.querySelector(".res");r.textContent="Sending…";try{const x=await fetch("/",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams(new FormData(f)).toString()});if(!x.ok)throw 0;f.reset();r.textContent="✅ Thank you! Your form has been sent to the school office."}catch(_){r.innerHTML="⚠️ Could not send. Please email <a class='tel' href='mailto:kksecschool@gmail.com'>kksecschool@gmail.com</a> or call +260 975 579 840."}});
document.querySelectorAll("#apply").forEach(s=>{s.classList.add("rv");io.observe(s)});

/* ===== EDIT HERE: hostel names (add names inside the brackets, e.g. ["Hostel A","Hostel B"]) ===== */
const GIRLS=[],BOYS=[];
const LIFE={
jets:{i:"🚀",t:"JETS club",intro:"JETS (Junior Engineers, Technicians and Scientists) encourages learners to design, build and present science and technology projects.",pts:["Learners develop practical projects in science, engineering and technology.","Projects can be entered into JETS competitions."],secs:[["🏆 Achievements","Our learners’ JETS achievements and awards will be listed here."],["💡 Projects developed by learners","Interesting learner projects will be showcased here, with photos and short descriptions."]]},
ict:{i:"💻",t:"ICT learning",intro:"Our computer laboratory supports Computer Science (Grades 10–12) and ICT (CBC, Forms).",pts:["A functional computer laboratory with desktop computers; learners also work on laptops during lessons.","A large wall display screen for projecting lessons to the whole class.","Starlink satellite internet in the computer laboratory and the administration block.","Lessons cover practical skills such as spreadsheets and word processing."],imgs:["lab1","lab2"],secs:[["🖥️ Equipment","The exact number of computers and other equipment will be added here."]]},
board:{i:"🏠",t:"Boarding life",intro:"We are a co-educational boarding school with separate hostels for girls and boys.",pts:["Girls’ hostels: northern part of the school.","Boys’ hostels: western part of the school.","A large dining hall and a kitchen / boarding section where learners are fed.","A tuck shop selling snacks and drinks."],dorms:true,secs:[["📷 Photos","Photos of the hostels, dining hall and tuck shop will be added here."]]},
prac:{i:"🛠️",t:"Practical learning",intro:"Learners use laboratories and workshops for hands-on learning.",pts:["Three science laboratories: chemistry, biology and physics.","Metal fabrication workshop.","Woodwork workshop.","Computer laboratory for ICT and Computer Science."],secs:[["📷 Photos","Photos of the laboratories and workshops will be added here."]]}
};

LIFE.p1={i:"🔬",t:"Natural Sciences pathway",intro:"For learners who enjoy science, discovery and practical experiments.",pts:["Core subjects: Chemistry, Physics, Biology and Science (Ordinary).","Supported by Mathematics, and by Computer Science and ICT.","Practical lessons in our chemistry, biology and physics laboratories.","Offered in Forms 1–4 and Grades 10–12; A-level starts next year."],cx:[["🎓 Possible careers",["Medicine, nursing and other health professions","Pharmacy and laboratory technology","Engineering and technology","Environmental and mining science","Research and science teaching"]]],go:1};
LIFE.p2={i:"🌱",t:"Agricultural Science pathway",intro:"For learners who want practical, career-focused learning in agriculture, which is vital to Zambia’s economy.",pts:["Core subject: Agricultural Science.","Works well with Biology, Science (Ordinary) and Mathematics.","Hands-on learning that links classroom knowledge to real farming."],cx:[["🎓 Possible careers",["Crop and livestock production","Agribusiness and farm management","Agronomy and soil science","Veterinary and animal health","Food science and processing","Agricultural extension and research"]]],go:1};
LIFE.p3={i:"⚙️",t:"Design & Technology pathway",intro:"For learners who like to design, build and solve practical problems.",pts:["Core subject: Design and Technology, a practical subject.","Works well with Mathematics and Physics.","Taught in our metal fabrication and woodwork workshops."],cx:[["🎓 Possible careers",["Engineering and technical design","Welding and metal fabrication","Carpentry and joinery","Architecture and construction","Product design","Technical and vocational training (TEVET)"]]],go:1};
const dl=(n,a)=>`<h4>${n}</h4>`+(a.length?`<ul>${a.map(x=>`<li>${x}</li>`).join("")}</ul>`:`<div class="soon">Hostel names will be listed here.</div>`);
function openLife(k){const d=LIFE[k];$("#lmb").innerHTML=`<h3>${d.i} ${d.t}</h3><p>${d.intro}</p><ul>${d.pts.map(p=>`<li>${p}</li>`).join("")}</ul>`+(d.imgs?`<div class="pics">${d.imgs.map(m=>`<img src="${IMG[m]}" alt="${d.t}">`).join("")}</div>`:"")+(d.dorms?dl("👧 Girls’ hostels (north)",GIRLS)+dl("👦 Boys’ hostels (west)",BOYS):"")+(d.secs||[]).map(s=>`<h4>${s[0]}</h4><div class="soon">${s[1]}</div>`).join("")+(d.cx||[]).map(s=>`<h4>${s[0]}</h4><ul>${s[1].map(x=>`<li>${x}</li>`).join("")}</ul>`).join("")+(d.cx?`<p class="note">Careers shown are examples, not a guarantee of any entry requirements.</p>`:"")+(d.go?`<p style="margin-top:14px"><a class="tel" href="#depts" onclick="document.getElementById('lm').style.display='none'">See all subjects and materials →</a></p>`:"");$("#lm").style.display="flex"}
document.addEventListener("click",e=>{const c=e.target.closest(".lifec");if(c)openLife(c.dataset.life);else if(e.target.closest("#lm .x")||e.target.id=="lm")$("#lm").style.display="none"});
document.addEventListener("keydown",e=>{if(e.key=="Escape")$("#lm").style.display="none";if(e.key=="Enter"&&e.target.classList&&e.target.classList.contains("lifec"))openLife(e.target.dataset.life)});

const LV=[["Form 1","CBC","now"],["Form 2","CBC","now"],["Form 3","CBC","next year"],["Form 4","CBC","the year after"],["Grades 10–12","OBC","current"],["A-Level","ALV","starts next year"]];
tabs($("#ltabs"),LV.map(l=>l[0]+" · "+l[2]),n=>{const l=LV.find(x=>n.startsWith(x[0]+" "));
 if(l[1]=="ALV"){$("#lnote").textContent="";$("#lbody").innerHTML=`<div class="card" style="grid-column:1/-1"><h3>🎓 First A-level intake next year</h3><p>Subject combinations will be announced. Applications are open.</p><div class="lk"><a href="#apply">Apply now</a></div></div>`;return}
 $("#lnote").textContent=l[1]=="OBC"?"OBC syllabus, Grades 10–12.":("CBC, Forms 1–4. "+(l[2]=="now"?"This class is currently in school.":"This class begins "+l[2]+" as current learners move up."));
 $("#lbody").innerHTML=Object.entries(DEP).flatMap(([d,v])=>v.s.filter(s=>s[1]==l[1]||s[1]=="Both"||s[1]=="").map(s=>`<div><b>${s[0]}</b><small>${d}</small></div>`)).join("")});
(function(){const t=new Date();t.setHours(0,0,0,0);const c=new Date(2026,11,4),o=new Date(2027,0,12),D=864e5;
 const a=Math.round((c-t)/D),b=Math.round((o-t)/D);
 if(a>0){$("#cdn").textContent=a+" day"+(a>1?"s":"");$("#cdt").textContent="until the school closes"}
 else if(a==0){$("#cdn").textContent="Today";$("#cdt").textContent="is closing day"}
 else if(b>0){$("#cdn").textContent=b+" day"+(b>1?"s":"");$("#cdt").textContent="until the school opens"}
 else{$("#cdn").textContent="Welcome";$("#cdt").textContent="Check news for the next dates"}})();
document.querySelectorAll("#levels>div,#alevel").forEach(s=>{s.classList.add("rv");io.observe(s)});

(function(){const PS=window.PATHWAY_SUBJECTS||{};let lv=Object.keys(PS)[0],pw="";
const CN={OBC:"In OBC classes Mathematics (Ordinary), English, Civic Education and Biology are compulsory. The other subjects depend on the pathway.",CBC:"CBC compulsory subjects: Mathematics II, English, Civic Education, ICT, Physics, Chemistry. The remaining subject is the optional one for the pathway."};
function draw(){const subs=(PS[lv]||{})[pw]||[];$("#pn").textContent=CN[lv.startsWith("Form")?"CBC":"OBC"];$("#pb").innerHTML=subs.map(s=>`<div><b>${s}</b></div>`).join("")||"<div>No subjects listed.</div>"}
function pws(){const names=Object.keys(PS[lv]||{});tabs($("#pp"),names,n=>{pw=n;draw()})}
if(!lv)return;tabs($("#pl"),Object.keys(PS).map(k=>k+(k.startsWith("Form")?" · CBC":" · OBC")),n=>{lv=n.split(" · ")[0];pws()});
})();
document.querySelectorAll("#levels>div").forEach(s=>{s.classList.add("rv");io.observe(s)});
$("#yr").textContent=new Date().getFullYear();
$("#theme").onclick=()=>{const r=document.documentElement;const d=getComputedStyle(r).colorScheme==="dark";r.dataset.theme=d?"light":"dark";try{localStorage.setItem("kkth",r.dataset.theme)}catch(e){}};
