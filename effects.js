/* Extra visual features for every page: animations, progress bar, WhatsApp button, mobile bar, offline support. */
(function(){
const lite=document.body.dataset.fx==="lite",rm=matchMedia("(prefers-reduced-motion: reduce)").matches,$=s=>document.querySelector(s);
const sk=document.createElement("a");sk.href="#main";sk.className="skip";sk.textContent="Skip to content";document.body.prepend(sk);
const mt=document.querySelector("main,.wrap,#about,.rsl");if(mt&&!mt.id)mt.id="main";
const pb=document.createElement("div");pb.id="pbar";document.body.appendChild(pb);
let tk=false;function onS(){const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;pb.style.width=(h>0?y/h*100:0)+"%";const hd=document.querySelector("header");if(hd)hd.classList.toggle("sc",y>30);tk=false}
addEventListener("scroll",()=>{if(!tk){tk=true;requestAnimationFrame(onS)}},{passive:true});onS();
if(!lite){
 const IC=["🔬","💻","🌱","⚙️","🧪","📐","🚀","📚","🧬","🔭"];
 const floaters=(el,n)=>{if(rm||!el)return;const f=document.createElement("div");f.className="flt";for(let i=0;i<n;i++){const s=document.createElement("span");s.textContent=IC[(i*3+n)%IC.length];s.style.cssText="left:"+((i*97/n+Math.random()*8)%94)+"%;top:"+(8+Math.random()*78)+"%;font-size:"+(18+Math.random()*26)+"px;animation-delay:"+(-Math.random()*14)+"s;animation-duration:"+(12+Math.random()*12)+"s";f.appendChild(s)}el.appendChild(f)};
 floaters($(".hero2"),12);
 const ph=$(".pgh");if(ph){const m={staff:"c2",news:"c1",results:"c7",portal:"lab1"},k=(location.pathname.split("/").pop()||"").replace(".html",""),bg=document.createElement("div");bg.className="pgbg";bg.style.backgroundImage="url(images/"+(m[k]||"c3")+".jpg)";ph.prepend(bg);floaters(ph,9)}
 if("IntersectionObserver" in window&&!rm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in2");io.unobserve(e.target)}}),{threshold:.08,rootMargin:"0px 0px -30px 0px"});
  const scan=()=>{document.querySelectorAll(".card:not([data-fx]),.stat:not([data-fx]),.lvl>div:not([data-fx]),.gal figure:not([data-fx])").forEach((el,i)=>{el.dataset.fx="1";el.style.setProperty("--d",(i%6)*70+"ms");el.classList.add("rvx");io.observe(el)})};scan();let tm;new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(scan,80)}).observe(document.body,{childList:true,subtree:true})}
 if(!rm&&matchMedia("(hover:hover) and (pointer:fine)").matches){
  document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".card.in2,.stat.in2");if(!c||(c.tagName=="DETAILS"&&c.open))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform="perspective(700px) rotateX("+(-y*5).toFixed(2)+"deg) rotateY("+(x*5).toFixed(2)+"deg) translateY(-3px)"});
  document.addEventListener("pointerout",e=>{const c=e.target.closest&&e.target.closest(".card,.stat");if(c&&!c.contains(e.relatedTarget))c.style.transform=""})}
 const fab=document.createElement("a");fab.id="wafab";fab.href="https://wa.me/260975579840?text="+encodeURIComponent("Hello, I would like to know more about the school.");fab.target="_blank";fab.rel="noopener";fab.setAttribute("aria-label","Chat on WhatsApp");fab.innerHTML="<span>💬</span><b>Chat with us</b>";document.body.appendChild(fab);
 const bar=document.createElement("div");bar.id="mbar";bar.innerHTML='<a href="index.html">🏠<small>Home</small></a><a href="index.html#apply">📝<small>Apply</small></a><a href="tel:+260975579840">📞<small>Call</small></a><a href="portal.html">🔐<small>Parents</small></a>';document.body.appendChild(bar);
}
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
let ip;addEventListener("beforeinstallprompt",e=>{e.preventDefault();ip=e;if(lite)return;const b=document.createElement("button");b.id="inst";b.textContent="📲 Install app";b.onclick=()=>{ip.prompt();b.remove()};document.body.appendChild(b)});
})();
