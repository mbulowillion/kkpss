/* Shared tools for the Parent Portal. Results are locked (AES-GCM) with a key made from the parent's access code. */
(function(){
const enc=new TextEncoder(),dec=new TextDecoder();
const b64=u=>{let s="";for(let i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s)};
const ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const normCode=c=>String(c).replace(/[\s-]/g,"").toUpperCase();
async function sha(s){const b=await crypto.subtle.digest("SHA-256",enc.encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const hashId=id=>sha("kkpss:"+String(id).trim().toLowerCase());
async function key(code,salt){const m=await crypto.subtle.importKey("raw",enc.encode(normCode(code)),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:250000,hash:"SHA-256"},m,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function seal(id,code,obj){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const k=await key(code,salt);const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},k,enc.encode(JSON.stringify(obj)));return{k:await hashId(id),s:b64(salt),i:b64(iv),c:b64(new Uint8Array(ct))}}
async function open(id,code,recs){const h=await hashId(id);const r=(recs||[]).find(x=>x.k===h);if(!r)throw new Error("none");const k=await key(code,ub(r.s));const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:ub(r.i)},k,ub(r.c));return JSON.parse(dec.decode(pt))}
function newCode(){const a="ABCDEFGHJKMNPQRSTUVWXYZ23456789";const r=crypto.getRandomValues(new Uint8Array(10));let s="";r.forEach((x,i)=>{s+=a[x%a.length];if(i==4)s+="-"});return s}
function parse(t){const o={exams:[],notice:""};let cur=null;String(t).split("\n").forEach(l=>{l=l.trim();if(!l)return;if(l[0]=="#"){cur={title:l.replace(/^#+\s*/,""),rows:[]};o.exams.push(cur)}else if(/^notice:/i.test(l)){o.notice=l.replace(/^notice:\s*/i,"")}else if(l.includes("|")){if(!cur){cur={title:"Results",rows:[]};o.exams.push(cur)}const p=l.split("|").map(x=>x.trim());cur.rows.push([p[0]||"",p[1]||"",p[2]||"",p[3]||""])}});return o}
function stringify(o){let s="";(o.exams||[]).forEach(e=>{s+="# "+e.title+"\n";e.rows.forEach(r=>s+=r.join(" | ")+"\n");s+="\n"});if(o.notice)s+="notice: "+o.notice+"\n";return s}
window.KC={sha,hashId,seal,open,newCode,parse,stringify,normCode};
})();
