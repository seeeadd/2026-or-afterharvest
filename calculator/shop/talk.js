// talk.js: the speech bubble over the person you picked, made fun (Thea, 3 Dec 2026: "fix these too ... their dialogue.
// make it fun"). A line they SAY is a comic speech bubble with a tail, typed in after three bouncing dots; what they are
// DOING is a thought cloud trailing two little puffs. Each new line pops in with a small bounce and a slight tilt, then
// bobs gently. The ink and shadow take the island's colour. Called every frame; it only rebuilds when the line changes.
import {ISLE} from './roomcard.js?v=1203061636';

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
let n=0,css=false;
export function sayIt(el,b,isle){
 const say=b[2]||'',doing=b[1]||'',k=say+'|'+doing;if(el._k===k)return;el._k=k;
 if(!css){css=true;style(isle);}
 const tilt=((n++%2?1:-1)*(1+Math.random()*1.4)).toFixed(1);
 el.className='bubble fun '+(say?'say':'think');
 el.innerHTML=say
  ?`<div class="bb" style="--tilt:${tilt}deg"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="bt">${esc(say)}</span><svg class="tail" viewBox="0 0 26 18" aria-hidden="true"><path d="M3 0 L9 16 L20 0"/></svg></div>`
  :`<div class="bb" style="--tilt:${tilt}deg"><span class="bt">${esc(doing)}</span><i class="p1" aria-hidden="true"></i><i class="p2" aria-hidden="true"></i></div>`;
 if(say){clearTimeout(el._t);el._t=setTimeout(()=>{const x=el.querySelector('.bb');if(x)x.classList.add('typed');},420);}
}
function style(isle){const ac=(ISLE[isle]||{}).ac||'#D9765A',ink=mix(ac,'#1E1B16',.55),r=document.documentElement.style;
 r.setProperty('--bub-ink',ink);r.setProperty('--bub-ac',ac);r.setProperty('--bub-think',mix(ac,'#FFF8EA',.86));
 const s=document.createElement('style');s.textContent=`
.bubble.fun{background:none!important;box-shadow:none!important;padding:0!important;max-width:none!important;margin-top:-40px;pointer-events:none;z-index:3}
.bubble.fun .bb{position:relative;max-width:240px;box-sizing:border-box;padding:9px 15px 10px;border-radius:20px;background:#FFFDF7;border:2.5px solid var(--bub-ink);box-shadow:3px 4px 0 var(--bub-ink);font:800 15px/19px 'Hanken Grotesk',sans-serif;color:#1E1B16;white-space:normal;transform-origin:30% 100%;transform:rotate(var(--tilt));animation:bpop .5s cubic-bezier(.2,1.5,.4,1) both,bbob 3.2s ease-in-out .5s infinite}
.bubble.fun.say .bb{min-width:64px;text-align:center}
.bubble.fun .tail{position:absolute;left:22%;top:calc(100% - 3px);width:26px;height:18px;overflow:visible}
.bubble.fun .tail path{fill:#FFFDF7;stroke:var(--bub-ink);stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;filter:drop-shadow(3px 3px 0 var(--bub-ink))}
.bubble.fun .dots{display:inline-flex;gap:5px;padding:5px 2px}.bubble.fun .dots i{width:7px;height:7px;border-radius:50%;background:var(--bub-ink);animation:bdot .9s ease-in-out infinite}
.bubble.fun .dots i:nth-child(2){animation-delay:.15s}.bubble.fun .dots i:nth-child(3){animation-delay:.3s}
.bubble.fun.say .bt{display:none}.bubble.fun.say .typed .bt{display:inline;animation:bfade .25s ease both}.bubble.fun.say .typed .dots{display:none}
.bubble.fun.think .bb{background:var(--bub-think);border-radius:26px;font:700 14px/18px 'Hanken Grotesk',sans-serif;font-style:italic;color:#3E372C;padding:8px 15px 9px}
.bubble.fun.think .p1,.bubble.fun.think .p2{position:absolute;border-radius:50%;background:var(--bub-think);border:2.5px solid var(--bub-ink);box-shadow:2px 3px 0 var(--bub-ink)}
.bubble.fun.think .p1{width:12px;height:12px;left:26%;bottom:-17px}.bubble.fun.think .p2{width:7px;height:7px;left:20%;bottom:-28px}
@keyframes bpop{0%{transform:rotate(var(--tilt)) scale(.3);opacity:0}55%{transform:rotate(var(--tilt)) scale(1.1);opacity:1}100%{transform:rotate(var(--tilt)) scale(1)}}
@keyframes bbob{0%,100%{transform:rotate(var(--tilt)) translateY(0)}50%{transform:rotate(var(--tilt)) translateY(-3px)}}
@keyframes bdot{0%,100%{transform:translateY(0);opacity:.45}40%{transform:translateY(-4px);opacity:1}}
@keyframes bfade{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.bubble.fun .bb,.bubble.fun .dots i{animation:none}}
`;document.head.appendChild(s);}

// Where the bubble sits: over the person's head, but always inside the free part of the screen (below the step pill,
// clear of the card and the bottom hint), so a close camera never pushes it off the top edge or under the pill.
export function placeBubble(el,w,cam){const v=w.clone().project(cam);if(v.z>1){el.style.display='none';return;}
 el.style.display='';const W=el.offsetWidth||180,H=el.offsetHeight||48;
 // (both are position:fixed, so offsetParent is always null for them; a box with no client rects is not shown)
 const on=e=>e&&!e.hidden&&e.getClientRects().length?e.getBoundingClientRect():null;
 const pr=on(document.getElementById('wk')),cr=on(document.getElementById('card'));
 const side=cr&&cr.left>innerWidth*.45,right=side?cr.left-14:innerWidth-14,bottom=cr&&!side?cr.top-14:innerHeight-70;
 const top=(pr?pr.bottom:0)+14;
 let x=(v.x*.5+.5)*innerWidth,y=(-v.y*.5+.5)*innerHeight;
 x=Math.max(14+W/2,Math.min(right-W/2,x));y=Math.max(top+H+40,Math.min(bottom,y));
 el.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;}
