// The room plaque: the card that opens when you tap a room on an island. One file for all seven islands,
// so the look, the logic and every line of copy live in one place (concept and copy: Winnow, 2026-12-03).
// Parts, top to bottom: kicker (island · floor) · title + "You are here" stamp · room line · "You get" ·
// "Who's in" (tap a person) · floor plan (tap a room, the camera flies there) · Whole island / See it in your plan.

import * as THREE from 'three';
import {skin} from './skin.js?v=1203094045';

// clearShot: a person's camera shot that something solid blocks (a plant, a wall, a column) is scaled in toward the
// person until the camera sits just in front of the blocker. Scaling about the person keeps the framing; glass, light
// beams and the cast are ignored, so a shot that already works never moves.
const _rc=new THREE.Raycaster(),_v=new THREE.Vector3();
// the shot search casts a few hundred lines; a bounding-volume tree per mesh makes each one cheap (the page's import map
// names three-mesh-bvh; without it the search still works, just slower)
let BVH=null;import('three-mesh-bvh').then(m=>{BVH=m;THREE.BufferGeometry.prototype.computeBoundsTree=m.computeBoundsTree;THREE.Mesh.prototype.raycast=m.acceleratedRaycast;warm();}).catch(()=>{});
// once the island is ready, the trees are built a few meshes at a time while the page is idle, so the first tap on a
// person does not pay for them
// (only meshes big enough to be slow get one: a small mesh is tested triangle by triangle just as fast)
function treeFor(m){const g=m.geometry;if(g&&!g.boundsTree&&(g.index?g.index.count:g.attributes.position?g.attributes.position.count:0)>1500&&!m.isSkinnedMesh&&g.attributes&&g.attributes.position&&!(g.morphAttributes&&g.morphAttributes.position))try{g.computeBoundsTree();}catch(e){}}
function warm(){if(!window.ready||!window.__people||!window.__people.length){setTimeout(warm,800);return;}
 let s=window.__people[0].p;while(s.parent)s=s.parent;const q=[];s.traverse(n=>{if(n.isMesh&&!n.isSkinnedMesh)q.push(n);});
 // small slices between frames (idle callbacks starve under a running render loop, and Safari has none)
 const step=()=>{const t0=performance.now();while(q.length&&performance.now()-t0<6)treeFor(q.pop());if(q.length)setTimeout(step,40);};setTimeout(step,400);}
// Small props between the camera and the person (a plant, a lamp, a post) are faded out while that person is open, the
// way games do it, so the framed shot can stay; only a big blocker (a wall, a floor) makes the camera orbit or move in.
let _hid=[],_blk=[],_turn=0,_k=1;
export function restoreShot(){for(const m of _hid)m.visible=true;_hid=[];}
const _sc=new THREE.Vector3();
function smallProp(ob){if(ob.isInstancedMesh||ob.isSkinnedMesh)return false;
 if(ob.userData._r===undefined){const g=ob.geometry;if(g&&!g.boundingSphere&&g.computeBoundingSphere)g.computeBoundingSphere();ob.getWorldScale(_sc);
  ob.userData._r=g&&g.boundingSphere?g.boundingSphere.radius*Math.max(_sc.x,_sc.y,_sc.z):99;}
 return ob.userData._r<1.4;}
// the shot a walking person's camera keeps following: the island's own framing, turned and moved in the same way the
// last clearShot chose, so following never swings back round behind them
export function turnShot([t,c],who){if(!who||(!_turn&&_k===1))return [t,c];const Y=new THREE.Vector3(0,1,0),o=who.getWorldPosition(new THREE.Vector3());o.y+=1.35;
 const f=p=>o.clone().add(p.clone().sub(o).applyAxisAngle(Y,_turn).multiplyScalar(_k));return [f(t),f(c)];}
export function clearShot(scene,t,c,{from,who,skip=[],min=1.7,pad=.4}={}){
 restoreShot();
 // the person being framed is skipped; everyone else in the skip list still counts as a solid blocker (never faded: a
 // vanishing person reads as a glitch), so the camera picks an angle that does not look past someone's head
 const o=(from||t).clone(),sk=new Set(who?[who]:skip),list=[];
 if(who)for(const q of skip)if(q!==who)q.traverse(n=>{if(n.isMesh)n.userData._person=1;});
 // only solid meshes are tested (sprites need a camera to raycast, and points, lines and the cast never block a shot)
 const walk=n=>{if(!n.visible||sk.has(n)||n.userData.noCol)return;if(n.isMesh)list.push(n);for(const ch of n.children)walk(ch);};walk(scene);
 if(BVH)for(const m of list)treeFor(m);
 // one line from a point on the person to the camera: the small props it passes through, and how far along the camera
 // could sit in front of the first big blocker (1 = nothing big in the way). A big blocker right next to the person
 // is ignored lower down (a desk over the legs is fine) but on the face row it blocks the pose outright
 const line=(p,cc,props,strict)=>{const dir=cc.clone().sub(p),d=dir.length();if(d<min)return 1;dir.multiplyScalar(1/d);_rc.set(p,dir);_rc.near=.3;_rc.far=d;
  for(const h of _rc.intersectObjects(list,false)){const ob=h.object,m=Array.isArray(ob.material)?ob.material[h.face?h.face.materialIndex||0:0]:ob.material;
   if(!m||!m.visible||m.blending===THREE.AdditiveBlending||m.depthWrite===false||(m.transparent&&m.opacity<.9))continue;
   if(props&&!ob.userData._person&&smallProp(ob)){props.add(ob);continue;}
   if(window.__shotDbg)_blk.push((ob.name||ob.parent&&ob.parent.name||'?')+':r'+(ob.userData._r!==undefined?ob.userData._r.toFixed(2):'-')+(ob.isInstancedMesh?':inst':''));
   return h.distance-pad<min?(strict?.05:1):(h.distance-pad)/d;}
  return 1;};
 // the person is sampled as a grid of lines 8 cm apart across the head and body (head height down 1 m, 72 cm wide),
 // so a thin post cannot slip between them
 const pose=(tt,cc,props)=>{const sd=cc.clone().sub(o).setY(0).normalize().cross(Y);let k=Math.min(line(tt,cc,props),line(o.clone().add(tt).multiplyScalar(.5),cc,props));
  for(let dy=0;dy>-1.1;dy-=.35)for(let dx=-.36;dx<.37;dx+=.08)k=Math.min(k,line(o.clone().addScaledVector(sd,dx).setY(o.y+dy),cc,props,dy===0&&Math.abs(dx)<.21));return k;};
 // try the shot as framed, then orbit round the person (25 or 50 degrees either way). When the framed shot sees the
 // person from behind (someone on the near side of a table), the shot is turned round to their face side first. The
 // first pose with no big blocker wins and its props fade; only when every pose has a wall in the way does the camera
 // move in, from the angle that lets it stay furthest back
 const Y=new THREE.Vector3(0,1,0),T0=t.clone(),C0=c.clone();let best=null;
 const fwd=who?who.getWorldDirection(new THREE.Vector3()).setY(0).normalize():null;
 const front=cc=>fwd?fwd.dot(cc.clone().sub(o).setY(0).normalize()):1;
 const bases=front(C0)<-.15?[180,0]:[0];
 for(const b of bases)for(const deg of [0,25,-25,50,-50]){const q=(b+deg)*Math.PI/180,props=new Set();
  t=o.clone().add(T0.clone().sub(o).applyAxisAngle(Y,q));c=o.clone().add(C0.clone().sub(o).applyAxisAngle(Y,q));
  const f=front(c);if(fwd&&f<-.15&&b!==0)continue;
  _blk=[];const k=pose(t,c,props);
  if(window.__shotDbg)window.__shotDbg.push({deg:b+deg,f:+f.toFixed(2),k:+k.toFixed(3),props:[...props].map(m=>(m.name||'?')+':r'+m.userData._r.toFixed(2)).slice(0,6),blk:[...new Set(_blk)].slice(0,6)});
  if(k>=.999&&f>-.15){for(const m of props){m.visible=false;_hid.push(m);}_turn=q;_k=1;return [t,c];}
  // a pose that sees the face beats one that sees the back, unless it has to move in much further
  const sc=k+(f>-.15?.25:0);if(!best||sc>best.sc)best={sc,k,t,c,q};}
 if(best.k<.3){_turn=0;_k=1;return [T0,C0];}
 _turn=best.q;_k=best.k;
 const tt=o.clone().add(_v.copy(best.t).sub(o).multiplyScalar(best.k)),cc=o.clone().add(_v.copy(best.c).sub(o).multiplyScalar(best.k)),props=new Set();
 pose(tt,cc,props);for(const m of props){m.visible=false;_hid.push(m);}
 return [tt,cc];}

export const ISLE={
 studio:{name:'Content studio',ac:'#D9765A'},live:{name:'Live stage',ac:'#C0533F'},plan:{name:'Planning office',ac:'#7C8FCF'},
 offer:{name:'Offer workshop',ac:'#D99A3E'},post:{name:'Post office',ac:'#4F84C4'},shop:{name:'The shop',ac:'#DE7F9A'},bank:{name:'Results bank',ac:'#BF9A3E'},throne:{name:'The throne',ac:'#A8344E'}};

// line: what happens in the room. get: what the creator walks away with ('' where the room is only atmosphere).
// short: the floor plan label. where: overrides the floor name. tall: the tile spans two floors.
export const COPY={
 studio:{
  film:{line:'Where your intro video, promo clips and the live set are filmed.',get:'An intro video and promo clips made for your launch.',short:'Filming'},
  lounge:{line:'Coffee, quick check-ins and the stairs up.',get:'',short:'Lounge'},
  tech:{line:'Your sign-up page and checkout, built and tested link by link.',get:'Working pages, tested before anyone sees them.',short:'Pages lab'},
  slides:{line:'Your three days of slides, built from your outline.',get:'A finished slide deck for each day.',short:'Slides'},
  email:{line:'Every invite, reminder and cart email, written in your voice.',get:'The emails drafted for you to review.',short:'Email'},
  strategy:{line:'Where the plan and the offer take shape.',get:'A clear plan for you to approve.',short:'Strategy'},
  reels:{line:'Reels, shorts and live-selling clips, filmed every day.',get:'Short clips to post all through the launch.',short:'Reels'},
  cafe:{line:'Where guests sign in and the coffee keeps coming.',get:'',short:'Cafe'},
  design:{line:'Your thumbnails, page designs and graphics.',get:'One look across every page and graphic.',short:'Design'},
  games:{line:'A quick round, then back to it.',get:'',short:'Games'}},
 live:{
  stage:{line:'Where you teach live across three days.',get:'Three days to teach and sell live.',short:'The stage',where:'Two floors high',tall:1},
  control:{line:'Cameras, sound, slides and checkout, run live while you teach.',get:'A crew on the tech so you can teach.',short:'Control'},
  chat:{line:'Questions answered and links posted as they come in.',get:'Someone in the chat for every session.',short:'Chat'},
  green:{line:'Your quiet room before you go on and between days.',get:'A calm place to reset.',short:'Green room'}},
 plan:{
  drafting:{line:'Where the three days get drawn up, page by page.',get:'A day-by-day outline of your event.',short:'Drafting'},
  war:{line:'The whole launch on one table, every date on the wall.',get:'One calendar for the whole launch.',short:'War room'},
  library:{line:'Research, emails and slides, kept by the big window.',get:'Your launch materials in one place.',short:'Library'},
  kickoff:{line:'Where you and the team agree the plan.',get:'A shared plan before work starts.',short:'Kickoff'}},
 offer:{
  bench:{line:'Where your offer gets made, piece by piece.',get:'Your offer laid out in clear parts.',short:'Bench'},
  wrap:{line:'Every bonus, wrapped and labelled.',get:'Bonuses packaged and ready to present.',short:'Bonuses'},
  atelier:{line:'Your offer, fitted to the people who buy it.',get:'An offer shaped around your buyers.',short:'Atelier'},
  samples:{line:'Every package and price option, laid out to compare.',get:'The options side by side to choose from.',short:'Samples'}},
 post:{
  counter:{line:'Where every invite is stamped and sent.',get:'Invites that go out on schedule.',short:'Counter'},
  sorting:{line:'Every email sorted to the right people.',get:'The right message reaching the right list.',short:'Sorting'},
  loft:{line:'The reminders, packed and ready to go.',get:'Reminders queued before each session.',short:'Parcel loft'},
  campaign:{line:'Where the whole promotion gets scheduled.',get:'A promotion calendar you can see.',short:'Campaign'}},
 shop:{
  foyer:{line:'Where every buyer comes in.',get:'A clear way in for buyers.',short:'Foyer'},
  boutique:{line:'Where your offer is on display.',get:'Your offer shown at its best.',short:'Boutique'},
  cashier:{line:'Where every order is rung up.',get:'A checkout that just works.',short:'Cashier'},
  vip:{line:'Where the VIP upgrades are poured.',get:'A VIP option beside your main offer.',short:'VIP'},
  salon:{line:'Up the stair, the rest of your offer.',get:'Your full offer on show.',short:'Upstairs'},
  orders:{line:'Where every sale lands, live.',get:'Sales showing as they happen.',short:'Orders'},
  loft:{line:'Up under the roof, where your offer is kept ready.',get:'Your offer ready to deliver.',short:'Stock loft'}},
 bank:{
  hall:{line:'Where every payment is counted in.',get:'Every payment recorded.',short:'Hall'},
  rotunda:{line:'Where every result comes in through the front door.',get:'Results gathered in one place.',short:'Rotunda'},
  vault:{line:'Where the money is kept safe.',get:'Every payment tracked and counted.',short:'Vault'},
  results:{line:'Where the whole launch is read, start to finish.',get:'A full read of how the launch went.',short:'Results'},
  office:{line:'Where the next launch gets planned.',get:'A head start on what comes next.',short:'Office'}},
 throne:{
  throne:{line:'Your seat for the whole launch. Every draft is brought to you here.',get:'Every draft, brought to you for a yes.',short:'Throne room',where:'Two floors high',tall:1},
  stair:{line:'Where the team carries each new piece of work up to you.',get:'',short:'Grand stair'},
  salon:{line:'Where your pages, emails and slides are laid out to look over.',get:'Everything ready to check in one place.',short:'Salon'},
  gallery:{line:'Up on the balcony, where your invites get ready.',get:'Invite posts and a corner to film them.',short:'Gallery'},
  office:{line:'Where AfterHarvest keeps every island moving.',get:'',short:'Crew office'}}};

const FLOOR=['Ground floor','Upstairs','Up in the loft'];
const SEEN={};const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const XI='<svg width="14" height="14" viewBox="0 0 12 12"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

/* ---------- the floor plan: a front cutaway of the island, built from each room's x range and floor ---------- */
// colour helpers: each island's accent gives the plaque its tint, its dark edge and a readable ink for text on it
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v*(1-t)+B[i]*t).toString(16).padStart(2,'0')).join('');};
const lum=h=>{const c=hx(h).map(v=>v/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2];};
const con=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
const PIN='<svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M6 13.3s4.6-4.2 4.6-7.6A4.6 4.6 0 0 0 1.4 5.7c0 3.4 4.6 7.6 4.6 7.6z" fill="currentColor"/><circle cx="6" cy="5.7" r="1.7" fill="var(--ac)"/></svg>';
const CHEV='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

/* ---------- the floor plan: a small drawn building, one solid row of rooms per floor, no gaps ---------- */
// Every floor fills the full width, each room as wide as it is in the island (rooms sharing one x range split it).
// A room shows its name when the name fits its block; the room you are in always shows it, with a pin.
function plan(isle,ROOMS,key){const C=COPY[isle]||{},ks=Object.keys(ROOMS),nf=1+Math.max(...ks.map(k=>ROOMS[k].floor)),W=264,G=3;let rows='';
 for(let f=nf-1;f>=0;f--){const a=ks.filter(k=>ROOMS[k].floor===f).sort((p,q)=>(ROOMS[p].x0-ROOMS[q].x0)||((ROOMS[p].z0||0)-(ROOMS[q].z0||0)));if(!a.length)continue;
  const span=k=>{const r=ROOMS[k],n=a.filter(j=>ROOMS[j].x0===r.x0&&ROOMS[j].x1===r.x1).length;return Math.max(.6,(r.x1-r.x0)/n);};
  const wt=k=>Math.sqrt(span(k)),tot=a.reduce((t,k)=>t+wt(k),0),free=W-G*(a.length-1);
  rows+='<div class="fp-r">'+a.map(k=>{const lab=(C[k]&&C[k].short)||ROOMS[k].name,need=lab.length*6+8,w=wt(k)/tot*free,here=k===key;
   const st=`flex:${wt(k).toFixed(2)} 1 0`+(here?`;min-width:${Math.ceil(need+16)}px`:'');
   return here?`<span class="here" data-here style="${st}" aria-current="true">${PIN}${esc(lab)}</span>`
    :`<button data-r="${k}" style="${st};min-width:${Math.min(160,Math.ceil((/ /.test(lab)?Math.max(...lab.split(' ').map(x=>x.length)):lab.length)*7+14))}px${/ /.test(lab)?';white-space:normal;line-height:1.1;text-align:center':''}" aria-label="${esc(ROOMS[k].name)}">${esc(lab)}</button>`;}).join('')+'</div>';}
 // Winnow R1: every room shows its name (a nameless tile read as a missing room), shrinking or wrapping to fit; the
 // roof bar above the rooms read as a stray line, so it is a small label instead
 return `<div class="fp" aria-label="Floor plan"><span class="fp-l">Rooms here · tap one</span>${rows}<i class="fp-base"></i></div>`;}

/* ---------- the plaque ---------- */
// One surface, no inner boxes (Winnow round 2): kicker, title, the room line, what you get, who is in, the plan, one action.
// The close button carries data-x, which every island wires to back(): closing the plaque returns to the whole island.
// crew: [{id,name,dot,doing}]. Rows keep the hook each island's frame loop uses (.crew button[data-p] small).
export function plaque({isle,ROOMS,key,crew=[],note=''}){if(!note&&window.__walkNote)note=window.__walkNote(key);const r=ROOMS[key],c=(COPY[isle]||{})[key]||{},I=ISLE[isle]||{name:''};
 (SEEN[isle]=SEEN[isle]||new Set()).add(key);
 const where=c.where||FLOOR[r.floor]||FLOOR[0],CAP=2,more=crew.length>CAP?crew.length-CAP:0;
 const row=(o,i)=>`<button data-p="${o.id}" class="${i>=CAP?'xtra':''}"><i style="background:${o.dot}"></i><span><b>${esc(o.name)}</b> <small>${esc(o.doing)}</small></span></button>`;
 return `<div class="rp">
 <div class="rp-a"><div class="rp-k">${esc(I.name)} · ${esc(where)}</div>
 <h2>${esc(r.name)}</h2>
 <p class="rp-line">${esc(c.line||r.blurb||'')}</p>
 ${c.get?`<p class="rp-get">${esc(c.get)}</p>`:''}
 ${crew.length?`<div class="crew">${crew.map(row).join('')}${more?`<button class="rp-more" data-more aria-label="Show ${more} more">+${more}</button>`:''}</div>`
  :`<p class="rp-empty">Nobody here right now. Tap another room to find the crew.</p>`}</div>
 <div class="rp-b">${plan(isle,ROOMS,key)}<button class="rp-tl" data-tlroom="${key}"><svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4" width="8" height="3.2" rx="1.6" fill="currentColor"/><rect x="6.5" y="8.6" width="10" height="3.2" rx="1.6" fill="currentColor"/><rect x="4.5" y="13.2" width="6" height="3.2" rx="1.6" fill="currentColor"/></svg>See it on the timeline</button></div>
 <button class="rp-x" data-x aria-label="Close and see the whole island">${XI}</button></div>`;}

// leave the island: to the whole map, or to this island's stop in the plan (its boarding pass on the map)
export function toWorld(isle,focus){if(window.parent!==window){parent.postMessage(focus?{leaveIsland:1}:{leaveIsland:1,home:1},'*');return;}
 location.href='../world/index.html'+(focus?'#'+isle:'');}

// call after every render of the card: styles it (the paper finish for both cards, the plaque layout when it holds one)
// and wires the plaque's own buttons. The island colours come in as variables.
export function wirePlaque(card,{isle}={}){ensureCSS();if(isle)skin(isle);const I=ISLE[isle]||{},ac=I.ac||'#C98F2E',st=card.style;
 st.setProperty('--ac',ac);st.setProperty('--ac-t',mix('#FFF8EA',ac,.22));st.setProperty('--ac-40',mix('#FFF8EA',ac,.5));
 st.setProperty('--ac-d',mix(ac,'#1E1B16',.32));st.setProperty('--ac-ink',con(ac,'#1E1B16')>=con(ac,'#FFFFFF')?'#1E1B16':'#FFFFFF');
 const isP=!!card.querySelector('.rp');card.classList.toggle('plq',isP);card.classList.add('paper');
 // the island's walk (walk.js) adds the card's do-next button
 if(window.__wkCard)window.__wkCard(card);if(!isP)return;
 const pl=card.querySelector('[data-plan]');if(pl)pl.onclick=()=>toWorld(isle,true);
 const tl=card.querySelector('[data-tlroom]');if(tl){const T=window.__wkTL;if(T&&T.room(tl.dataset.tlroom,true))tl.onclick=()=>T.room(tl.dataset.tlroom);else tl.remove();}
 const mo=card.querySelector('[data-more]');if(mo)mo.onclick=()=>{card.querySelector('.crew').classList.add('all');mo.remove();};
 const h=card.querySelector('[data-here]');if(h)h.onclick=()=>{h.classList.remove('bump');void h.offsetWidth;h.classList.add('bump');};}

let done=false;
export function ensureCSS(){if(done)return;done=true;
 // Thea's fonts (3 Dec): Literata for headings, Olivera (the island sign face, embedded by mocks.js) for kicker plates,
 // Hanken Grotesk for buttons. display=block, so no Georgia or system face ever shows while they load.
 if(!document.querySelector('link[href*="Literata"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,500;0,7..72,600;0,7..72,700;1,7..72,500&family=Hanken+Grotesk:wght@500;600;700;800&display=block';document.head.appendChild(l);}
 const s=document.createElement('style');s.textContent=`
#card.paper{background:rgba(255,248,234,.96);-webkit-backdrop-filter:none;backdrop-filter:none;border-radius:24px;overscroll-behavior:contain;box-shadow:0 0 0 1px rgba(120,90,40,.12),0 14px 34px rgba(60,40,10,.22)}
#card.paper .chip{background:var(--ac);color:var(--ac-ink)}#card.paper .chip.live{background:#3E6B57;color:#fff}
#card.paper .ch h2{font:600 27px/31px 'Literata',serif;letter-spacing:-.02em}
#card.paper .foot button:not(.dark){background:#fff}#card.paper .foot button.dark{background:#262119;color:#FFFCF5}#card.paper .mock{min-width:0;max-width:100%;overflow:hidden;border-radius:14px}
#card.paper .loop span:not(.on){background:none;box-shadow:none}
#card.plq{top:auto;left:auto;right:max(16px,env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:300px;padding:18px 18px 16px;max-height:calc(100% - 32px)}
body:has(#card.plq:not([hidden])) div[style*="white-space:nowrap;pointer-events:none;z-index:2"]{opacity:0}
.rp{position:relative;font-family:'Hanken Grotesk',system-ui,sans-serif;animation:rpin .32s cubic-bezier(.2,.8,.2,1)}@keyframes rpin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rp button{font-family:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.rp-x{position:absolute;top:-12px;right:-12px;width:44px;height:44px;border-radius:22px;background:none;display:flex;align-items:center;justify-content:center;color:#5B5348}
.rp-x::before{content:"";position:absolute;inset:7px;border-radius:50%;background:rgba(60,40,10,.07)}.rp-x svg{position:relative}
.rp-k{padding-right:34px;font:600 13px/16px 'Olivera','Literata',serif;letter-spacing:.1em;text-transform:uppercase;color:var(--ac-d)}
.rp h2{margin:5px 30px 0 0;font:600 30px/34px 'Literata',serif;letter-spacing:-.02em;color:#1E1B16}
.rp-line{margin:6px 0 0;font:400 15px/20px 'Hanken Grotesk',sans-serif;color:#5B5348}
.rp-get{margin:10px 0 0;padding-left:11px;box-shadow:inset 3px 0 0 var(--ac);font:600 15px/20px 'Hanken Grotesk',sans-serif;color:#1E1B16}
.rp .crew{margin-top:8px;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:4px}
#card.plq .crew button[data-p]{grid-column:1;display:flex;align-items:center;gap:10px;min-height:44px;padding:3px 0;background:none;box-shadow:none;text-align:left;border-radius:12px}
.rp .crew button[data-p]:active{background:rgba(60,40,10,.06)}
.rp .crew button[data-p]>i{flex:none;width:22px;height:22px;border-radius:50%;box-shadow:inset 0 0 0 2px #fff,0 1px 3px rgba(60,40,10,.3)}
.rp .crew button[data-p]>span{min-width:0;font:400 15px/19px 'Hanken Grotesk',sans-serif;color:#5B5348}
/* name on its own line, what they are doing under it, so "You" never reads "You Loves the VIP idea" */
#card.plq .crew b{display:block;font-weight:700;font-size:16px;line-height:20px;color:#1E1B16}#card.plq .crew small{display:block;font:400 14px/18px 'Hanken Grotesk',sans-serif;color:inherit}
#card.plq .crew button[data-p].xtra{display:none}#card.plq .crew.all button[data-p].xtra{display:flex}
#card.plq .rp-more{grid-column:2;grid-row:2;align-self:center;min-width:44px;min-height:44px;padding:0 6px;background:none;box-shadow:none;border-radius:12px;display:flex;align-items:center;justify-content:center;font:700 15px 'Hanken Grotesk',sans-serif;color:var(--ac-d)}
.rp-empty{margin:10px 0 0;font:400 14px/19px 'Hanken Grotesk',sans-serif;color:#6E6454}
.rp-b{margin-top:14px}
.fp{display:flex;flex-direction:column;gap:3px}
.fp-l{display:block;margin:0 0 3px;font:700 11px/14px 'Hanken Grotesk',sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#7A6E5C}
.fp-r{display:flex;flex-wrap:wrap;gap:3px}
.fp-r>*{min-width:44px;min-height:44px;height:auto;display:flex;align-items:center;justify-content:center;gap:3px;padding:0 3px;border-radius:8px;background:var(--ac-t);font:600 12px/14px 'Hanken Grotesk',sans-serif;color:#4A4236;white-space:nowrap;overflow:hidden}
.fp-r button:active{filter:brightness(.94)}
.fp-r .here{background:var(--ac);color:var(--ac-ink);box-shadow:inset 0 0 0 3px var(--ac-d);font-weight:800}.fp-r .here svg{flex:none}
.fp-r .bump{animation:rpb .38s ease}@keyframes rpb{40%{transform:translateY(-3px)}}
.fp-base{display:block;height:6px;margin:1px -4px 0;border-radius:3px;background:#CFC3A8}
.rp-tl{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;height:44px;margin-top:12px;border-radius:14px;background:none;box-shadow:inset 0 0 0 1.5px var(--ac);color:var(--ac-d);font:600 15px 'Hanken Grotesk',sans-serif;cursor:pointer}.rp-tl svg{flex:none}
.rp-go{margin-top:14px;width:100%;height:44px;border-radius:22px;background:var(--ac);color:var(--ac-ink);font:700 15px 'Hanken Grotesk',sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;box-shadow:0 8px 16px -10px var(--ac-d)}
@media (orientation:landscape) and (max-height:600px){.rp-line{display:none}.fp-r>*{height:38px}.rp-b{margin-top:10px}.rp-go{margin-top:10px}}
@media (orientation:portrait){#card.plq{left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));width:auto;max-height:62%}}
@media (orientation:portrait) and (min-width:600px){#card.plq{padding:20px 22px 18px}.rp{display:grid;grid-template-columns:minmax(0,1fr) 300px;column-gap:28px;align-items:end}.rp-b{margin-top:0;padding-top:40px}}`;
 document.head.appendChild(s);}
