// walk.js: the island's "what next" guide, one shared component for all seven islands (Winnow's spec, 3 Dec 2026).
// 1. a step pill at the top: one numbered node per work room, the current one lit, seen ones ticked
// 2. one do-next button on every surface, so nobody has to work out what to tap (Thea, 3 Dec: "a button that tells them
//    exactly what to do next, what to click first"): the bubble under the pill ("Go to the slides room"), the room
//    plaque ("Meet Pip"), the person card ("Next stop: email room") and the timeline ("Go to the slides room")
// 3. a Timeline sheet: this island's weeks of the launch plan or the whole launch, your rows and ours, in the
//    calculator's "Your part and ours" look. Tap a bar for what sits inside it (our jobs are the calculator's own
//    AfterHarvest task list; yours come from the SOP task split), tap a week for what happens that week and which
//    islands are busy, and jump to that island. Task names and weeks come only from the calculator's plan rows.
// An island calls walkInit() once and walkEv() from selectPerson / selectRoom / back; roomcard's wirePlaque() calls
// window.__wkCard(card) after each card render, which adds the card's do-next button.
import {ISLE,COPY,toWorld,restoreShot} from './roomcard.js?v=1203094045';
import {skin} from './skin.js?v=1203094045';

const ORDER=['plan','offer','studio','post','live','shop','bank'];
const TO={plan:'the planning office',offer:'the offer workshop',studio:'the content studio',post:'the post office',live:'the live stage',shop:'the shop',bank:'the results bank',throne:'the throne'};
// the walk: work rooms in the order a visitor should see them, each with the one thing to tap (rooms nobody works in
// are dropped at start, so a step never sends someone to an empty room)
const STEPS={
 plan:[['kickoff','Tap anyone here to see the shared plan.'],['drafting','Tap anyone drawing up your three days.'],['war','Tap anyone at the table for the calendar.'],['library','Tap anyone by the window for materials.']],
 offer:[['bench','Tap anyone at the bench for your offer.'],['atelier','Tap anyone fitting your offer to buyers.'],['samples','Tap anyone to compare the options.'],['wrap','Tap anyone wrapping a bonus.']],
 studio:[['strategy','Tap anyone to see the plan taking shape.'],['slides',"Tap anyone to see a day's slides."],['email','Tap anyone to read a draft email.'],['tech','Tap anyone to see your pages tested.'],['design','Tap anyone to see your graphics.'],['film','Tap anyone to see the filming.'],['reels','Tap anyone to see a short clip.']],
 post:[['campaign','Tap anyone to see the promotion calendar.'],['counter','Tap anyone stamping invites to send.'],['sorting','Tap anyone sorting emails for each list.'],['loft','Tap anyone packing the reminders.']],
 live:[['stage','Tap anyone on stage to see a session.'],['control','Tap anyone running the cameras and sound.'],['chat','Tap anyone answering questions in the chat.'],['green','Tap anyone in your quiet room.']],
 shop:[['foyer','Tap anyone welcoming buyers in.'],['boutique','Tap anyone showing your offer.'],['vip','Tap anyone pouring a VIP upgrade.'],['cashier','Tap anyone ringing up an order.'],['orders','Tap anyone watching the sales land.'],['loft','Tap anyone readying your offer to deliver.']],
 bank:[['rotunda','Tap anyone to see results come in.'],['hall','Tap anyone counting payments in.'],['vault','Tap anyone tracking the money.'],['results','Tap anyone reading the whole launch.'],['office','Tap anyone planning what comes next.']],
 throne:[['throne','Tap anyone to see a draft brought to you.'],['salon','Tap anyone laying out your pages and emails.'],['gallery','Tap anyone getting your invites ready.'],['stair','Tap anyone carrying the work up.'],['office','Tap anyone keeping the islands moving.']]};

// the calculator's plan rows, word for word (calculator index.html, YL and UL): [task, first week, last week, who, icon]
const ROWS=[['Bring your expertise + examples',1,2,'y','tag'],['Review what we build',2,5,'y','list'],['Invite your audience',6,7,'y','send'],['Teach live',8,8,'y','live'],
 ['Strategy + research',1,2,'u'],['Sign-up funnel + pages',3,5,'u'],['Pre-launch hype campaign',6,7,'u'],['Cart close',8,8,'u'],
 ['Offer + bonus stack',1,2,'u'],['Full slide decks + 3-day arc',3,5,'u'],['Tech checks + dry runs',6,7,'u'],
 ['Copy, voice + objection research',1,3,'u'],['Pitch script + rehearsal',4,5,'u'],['Emails sent for you',6,8,'u'],
 ['Checkout, tracking + pre-flight',2,4,'u'],['Show-up system',5,6,'u'],['Live room',8,8,'u']];
const PHASES=[['Build',1,5],['Promote',6,7],['Live',8,8]],MILES=[['Sign-ups open',6],['Cart opens',8]];
// what sits inside each row. Ours: every item of the calculator's AfterHarvest task list (AH_ALL, 36 items), each under
// the row it belongs to. Yours: the creator's jobs in the SOP task split (RESEARCH_objections_tasks_rates.md, B).
const JOBS={
 'Strategy + research':['Launch strategy blueprint','Buyer psychology research','Revenue projection modelling','Market + competitor positioning'],
 'Offer + bonus stack':['Offer architecture + pricing','Bonus stack design','Payment plan + upsell strategy','Deadline + scarcity strategy'],
 'Copy, voice + objection research':['Conversion copywriting','Objection research + mapping','Creator voice codification','Audience language mining'],
 'Sign-up funnel + pages':['Registration funnel engineering','Checkout + sales page build','Visual design system'],
 'Full slide decks + 3-day arc':['Three-day narrative arc','Full slide decks, built'],
 'Pitch script + rehearsal':['Pitch scripting + rehearsal','Objection-handling scripts'],
 'Checkout, tracking + pre-flight':['Tracking + attribution setup','Payment + platform pre-flight','Fact + compliance lock'],
 'Show-up system':['Show-up + attendance system'],
 'Pre-launch hype campaign':['Pre-launch hype campaign','Affiliate + partner program'],
 'Emails sent for you':['Full email campaign, written'],
 'Tech checks + dry runs':['Tech checks + dry runs','Producer run of show'],
 'Live room':['Live room + chat operations','Live checkout monitoring','Live launch dashboard','Daily debriefs + fixes'],
 'Cart close':['Cart-close sales sequence','Post-event recovery funnel','Evergreen funnel conversion','Launch debrief + case study'],
 'Bring your expertise + examples':['Fill in the custom form','Onboarding call: dates, event and offer','Teaching interview (optional)','Confirm the offer and price'],
 'Review what we build':['Approve the master outline','Approve pages, emails and slides in batches','Create your checkout products'],
 'Invite your audience':['Promote to your own list','Record a few short videos','Run your community group'],
 'Teach live':['Teach each live day','Pitch when the cart opens','Reply to cart emails']};
// which plan rows each island shows, and the room a bar sends you to
const MAP={
 plan:{'Bring your expertise + examples':'kickoff','Strategy + research':'war','Copy, voice + objection research':'library','Full slide decks + 3-day arc':'drafting'},
 offer:{'Bring your expertise + examples':'bench','Offer + bonus stack':'bench','Copy, voice + objection research':'atelier','Review what we build':'samples'},
 studio:{'Strategy + research':'strategy','Review what we build':'strategy','Copy, voice + objection research':'email','Full slide decks + 3-day arc':'slides','Sign-up funnel + pages':'tech','Pre-launch hype campaign':'reels'},
 post:{'Show-up system':'loft','Pre-launch hype campaign':'campaign','Invite your audience':'counter','Emails sent for you':'sorting'},
 live:{'Pitch script + rehearsal':'stage','Tech checks + dry runs':'control','Teach live':'stage','Live room':'chat'},
 shop:{'Offer + bonus stack':'boutique','Checkout, tracking + pre-flight':'cashier','Cart close':'orders'},
 bank:{'Checkout, tracking + pre-flight':'results','Cart close':'hall'},
 throne:{'Review what we build':'throne','Sign-up funnel + pages':'salon','Emails sent for you':'salon','Invite your audience':'gallery'}};
const MILE_ON={post:['Sign-ups open'],live:['Cart opens'],shop:['Cart opens'],bank:['Cart opens']};
const WHERE={};for(const is of ORDER)for(const [row,room] of Object.entries(MAP[is]))(WHERE[row]=WHERE[row]||[]).push([is,room]);

const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');};
const lum=h=>{const c=hx(h).map(v=>v/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2];};
const con=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
// AfterHarvest's lane mark: a two-leaf sprout (a tick on every bar read as 'already done')
const SPROUT='<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 12.5V6.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7 7.2C7 4.6 8.9 3 11.6 3c0 2.7-1.9 4.2-4.6 4.2zM7 8.6C7 6.4 5.4 5 3 5c0 2.3 1.6 3.6 4 3.6z" fill="currentColor"/></svg>';
// 'you have been in this room': an open eye, never a tick
const EYE='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7C3 4.4 4.9 3.2 7 3.2S11 4.4 12.5 7C11 9.6 9.1 10.8 7 10.8S3 9.6 1.5 7z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="7" cy="7" r="1.8" fill="currentColor"/></svg>';
const TICK='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 7.3l2.6 2.6L11 4.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CHEV='<svg class="cv" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5L10.5 8 6 12.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BACKI='<svg class="cv" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5L5.5 8 10 12.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const XI='<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
const TLI='<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="4" width="8" height="3.2" rx="1.6" fill="currentColor"/><rect x="6.5" y="8.6" width="11" height="3.2" rx="1.6" fill="currentColor" opacity=".55"/><rect x="4.5" y="13.2" width="7" height="3.2" rx="1.6" fill="currentColor"/></svg>';
const ICON={tag:'<path d="M3 9.5V4a1 1 0 011-1h5.5l7 7-6.5 6.5-7-7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7" cy="7" r="1.4" fill="currentColor"/>',
 list:'<path d="M4 5h12M4 10h12M4 15h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
 send:'<path d="M3 10l14-6-5 13-2.5-5.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
 live:'<circle cx="10" cy="10" r="2.6" fill="currentColor"/><path d="M6 6.2a5.4 5.4 0 000 7.6M14 6.2a5.4 5.4 0 010 7.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'};
const ico=k=>`<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true">${ICON[k]||''}</svg>`;

let W=null;  // the one walk on this page
export function walkEv(kind,room){if(kind!=='person')restoreShot();if(!W)return;const i=W.steps.findIndex(s=>s[0]===room);
 if(kind==='person'){W.at=room;if(i>=0){W.cur=i;W.done.add(room);}W.touched=1;save();}
 else if(kind==='room'){W.at=room;if(i>=0)W.cur=i;W.touched=1;save();}
 else if(kind==='back'){W.at=null;save();}
 render();}

export function walkInit({isle,ROOMS,go,people}){
 const start=()=>{
  if(!window.ready){setTimeout(start,300);return;}
  setTimeout(slimTex,1500);
  const crew=new Set((people||window.__people||[]).map(o=>o.sp&&o.sp.room));
  const steps=(STEPS[isle]||[]).filter(s=>ROOMS[s[0]]&&crew.has(s[0]));if(!steps.length)return;
  let st={};try{st=JSON.parse(sessionStorage.getItem('walk:'+isle)||'{}');}catch(e){}
  const done=new Set((st.done||[]).filter(k=>steps.some(s=>s[0]===k)));
  W={isle,ROOMS,go,steps,done,touched:!!st.touched,cur:0,at:null,mode:'isle',pick:null,from:null,ac:(ISLE[isle]||{}).ac||'#D9765A'};
  W.cur=steps.findIndex(s=>!done.has(s[0]));if(W.cur<0)W.cur=steps.length-1;
  // arrived from another island's timeline: a way back sits on the bubble and the plaque
  try{const f=JSON.parse(sessionStorage.getItem('walk:from')||'null');if(f&&f.to===isle&&f.isle!==isle&&ISLE[f.isle])W.from=f;}catch(e){}
  try{if(sessionStorage.getItem('walk:tl')==='all')W.mode='all';}catch(e){}
  try{if(!sessionStorage.getItem('walk:tlp:'+isle)){W.tlPulse=1;sessionStorage.setItem('walk:tlp:'+isle,'1');setTimeout(()=>{W.tlPulse=0;},3000);}}catch(e){}
  // the plaque's kicker reads "Step 3 of 5" for a room on the walk
  window.__walkNote=k=>{const i=W.steps.findIndex(s=>s[0]===k);return i<0?'':`Step ${i+1} of ${W.steps.length}`;};
  window.__wkCard=wkCard;
  build();render();layout();
  // the bottom hint loses "tap a room": the pill says that now
  const h=[...document.querySelectorAll('div')].find(d=>/white-space:\s*nowrap;\s*pointer-events:\s*none;\s*z-index:\s*2/.test(d.getAttribute('style')||'')&&/drag to turn/i.test(d.textContent));
  if(h)h.textContent='Drag to turn · pinch to zoom';
  // sent here to one room (a timeline jump, or a link with #room=key): fly straight to it
  const m=/room=([a-z0-9]+)/.exec(location.hash);
  if(m&&ROOMS[m[1]]){W.touched=1;save();setTimeout(()=>go(m[1]),300);try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
  else if(!location.hash&&st.at&&ROOMS[st.at]&&((performance.getEntriesByType('navigation')[0]||{}).type==='reload')){setTimeout(()=>go(st.at),300);}
  else if(/tl=all/.test(location.hash)){setTimeout(()=>showOnTL({rows:Object.keys(MAP[isle]||{}),label:(ISLE[isle]||{}).name||'',mode:'all',isle}),400);try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
  // a visitor who has not tapped anything after 8 seconds gets one small bump
  setTimeout(()=>{if(!W.touched){const b=document.getElementById('wkb');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');}},8000);
 };
 start();}

// the room you are in is kept too, so a reload (iOS reloads a page it had to free memory from) brings you back to it
// memory (Thea, 3 Dec: the iPad reloaded the page by itself when it ran out). Every painted picture on an island is a
// canvas the page keeps after the graphics chip has its own copy (about 150 MB). Once the island is built, each one is sent
// to the chip and its canvas freed, except pictures that are redrawn (the live stage's LED wall is marked live). Nothing
// drawn changes. If the browser ever drops and restores the graphics, the page reloads, and your room comes back.
function slimTex(){const K=window.__kit;if(!K||!K.R||!K.scene)return;const R=K.R,tx=new Set(),live=new Set();
 K.scene.traverse(o=>{for(const m of [].concat(o.material||[]))for(const k in m){const t=m[k];if(t&&t.isTexture&&t.image&&t.image.getContext&&!t.isRenderTargetTexture)(t.userData.live?live:tx).add(t);}});
 const keep=new Set([...live].map(t=>t.image)),cv=new Set();
 for(const t of tx){if(keep.has(t.image))continue;try{R.initTexture(t);cv.add(t.image);}catch(e){}}
 for(const c of cv){c.width=1;c.height=1;}window.__slim=cv.size;
 R.domElement.addEventListener('webglcontextrestored',()=>location.reload());}
function save(){try{sessionStorage.setItem('walk:'+W.isle,JSON.stringify({done:[...W.done],touched:W.touched,at:W.at||''}));}catch(e){}}
const short=k=>((COPY[W.isle]||{})[k]||{}).short||(W.ROOMS[k]||{}).name||k;
// a room's name inside a sentence: "the stage", "the slides room"
const rname=k=>{const n=((W.ROOMS[k]||{}).name||short(k)).replace(/^The /,'the ');return /^the /.test(n)?n:'the '+n.charAt(0).toLowerCase()+n.slice(1);};
function goStep(i){W.cur=i;W.touched=1;save();closeTL();render();W.go(W.steps[i][0]);}
// the next room not yet seen, counting on from the current one; -1 once every room is seen
function nextIx(){const n=W.steps.length;if(!W.done.has(W.steps[W.cur][0]))return W.cur;for(let k=1;k<n;k++){const j=(W.cur+k)%n;if(!W.done.has(W.steps[j][0]))return j;}return -1;}
// the one thing to do next, as a button: label, the small line above it, and what it does
function nextAct(){const n=W.steps.length,j=nextIx();
 if(j<0){const k=ORDER.indexOf(W.isle),isl=k<0?null:ORDER[k+1];
  return isl?{cap:`All ${n} rooms seen`,label:`On to ${TO[isl]}`,act:()=>goIsland(isl,'')}:{cap:'Every island seen',label:'See all the islands',act:()=>toWorld(W.isle,false)};}
 return {cap:`Next stop · ${j+1} of ${n}`,label:`Go to ${rname(W.steps[j][0])}`,act:()=>goStep(j),j};}
function goIsland(is,room){try{sessionStorage.setItem('walk:from',JSON.stringify({isle:W.isle,room:W.at||'',to:is}));}catch(e){}
 if(window.parent!==window){parent.postMessage({leaveIsland:1,go:is,room:room||''},'*');return;}
 location.href=`../${is}/index.html${location.search}${room?'#room='+room:''}`;}
const backBtn=()=>W.from?`<button class="wk-back" data-back>${BACKI}${esc(TO[W.from.isle].replace(/^the /,'').replace(/^./,c=>c.toUpperCase()))}</button>`:'';
function goBack(){const f=W.from;W.from=null;goIsland(f.isle,f.room);}

function build(){css();skin(W.isle);
 const ac=W.ac,ink=con(ac,'#FFFFFF')>=4.5?'#FFFFFF':'#1E1B16',r=document.documentElement.style;
 r.setProperty('--wk-ac',ac);r.setProperty('--wk-ink',ink);r.setProperty('--wk-t',mix(ac,'#FFF8EA',.8));r.setProperty('--wk-40',mix(ac,'#FFF8EA',.5));r.setProperty('--wk-d',mix(ac,'#1E1B16',.32));
 document.body.classList.add('wk-isle-'+W.isle);
 const p=document.createElement('nav');p.id='wk';p.setAttribute('aria-label','Your walk round this island');document.body.appendChild(p);
 const b=document.createElement('div');b.id='wkb';b.setAttribute('role','status');document.body.appendChild(b);
 const t=document.createElement('section');t.id='wtl';t.hidden=true;t.setAttribute('role','dialog');t.setAttribute('aria-label','The launch plan');document.body.appendChild(t);
 p.addEventListener('click',e=>{const n=e.target.closest('[data-i]');if(n){goStep(+n.dataset.i);return;}if(e.target.closest('[data-tl]'))toggleTL();});
 b.addEventListener('click',e=>{if(e.target.closest('[data-back]')){goBack();return;}if(e.target.closest('[data-do]'))nextAct().act();});
 t.addEventListener('click',onTL);
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.getElementById('wtl').hidden)closeTL();});
 addEventListener('resize',layout);
 // the pill keeps clear of the person card (top right in landscape) and of the top-left buttons, whatever opens
 const c=document.getElementById('card');if(c)new MutationObserver(()=>requestAnimationFrame(layout)).observe(c,{attributes:true,attributeFilter:['hidden','class','style']});
 setTimeout(layout,600);setTimeout(layout,2000);}

function render(){if(!W)return;const p=document.getElementById('wk'),b=document.getElementById('wkb');if(!p)return;
 const n=W.steps.length,pk=defPick(),nw=(ROWS[pk.i]||[])[1]||0;
 p.innerHTML=`<div class="wk-steps">${W.steps.map((s,i)=>{const d=W.done.has(s[0]),on=i===W.cur;
  return `${i?`<b class="wk-c${W.done.has(W.steps[i-1][0])&&d?' on':''}" aria-hidden="true"></b>`:''}<button class="wk-n${d?' done':''}${on?' cur':''}" data-i="${i}" aria-label="Step ${i+1} of ${n}, ${esc(short(s[0]))}${d?', seen':''}"${on?' aria-current="step"':''}><i>${d?TICK:i+1}</i><span>${esc(short(s[0]))}</span></button>`;}).join('')}</div>
  <button class="wk-tl${W.tlPulse?' pulse':''}" data-tl aria-expanded="${!document.getElementById('wtl').hidden}" aria-label="Launch timeline${nw?`, next job in week ${nw} of 8`:''}">${TLI}<span><b>Launch timeline</b>${nw?`<small>Week ${nw} of 8</small>`:''}</span></button>`;
 // the bubble: one sentence, one button that does it
 const a=nextAct(),j=a.j;let say,cap;
 if(j===undefined){say='That’s every room here.';cap=`${n} of ${n} rooms seen`;}
 else if(!W.touched){say=`Start in ${rname(W.steps[j][0])}.`;cap='Then tap anyone inside to see their work.';}
 else{say=`Next stop: ${rname(W.steps[j][0])}.`;cap=`Step ${j+1} of ${n} · then tap anyone inside`;}
 b.innerHTML=`<div class="wk-say"><p>${esc(say)}</p><small>${esc(cap)}</small></div><div class="wk-bt">${backBtn()}<button class="wk-go" data-do>${esc(goWord(a))}${CHEV}</button></div>`;
 if(!document.getElementById('wtl').hidden)renderTL();
 layout();}
// the bubble's button names where it goes ("Go to Slides", "Post office")
function goWord(a){if(a.j!==undefined)return 'Go to '+short(W.steps[a.j][0]).replace(/^The /,'the ');if(/^On to /.test(a.label))return a.label.replace(/^On to the /,'').replace(/^./,c=>c.toUpperCase());return a.label;}

function layout(){const p=document.getElementById('wk'),b=document.getElementById('wkb');if(!p||!W)return;
 const vw=innerWidth,vh=innerHeight;let L=16,R=vw-16;
 for(const id of ['fsbtn','hsbtn','wback']){const e=document.getElementById(id);if(!e||e.hidden)continue;const r=e.getBoundingClientRect();if(r.width&&r.top<80)L=Math.max(L,r.right+12);}
 const c=document.getElementById('card'),open=!!(c&&!c.hidden&&getComputedStyle(c).visibility!=='hidden');
 document.body.classList.toggle('wk-card',open);
 if(open){const r=c.getBoundingClientRect();if(r.width&&r.top<140&&r.left>vw*.35)R=Math.min(R,r.left-12);}
 const slot=R-L,two=slot<490;
 p.classList.toggle('tight',(two?vw-24:slot)<600);p.classList.toggle('icon',(two?vw-24:slot)<420);b.classList.toggle('strip',vh<600);
 if(two){p.style.top='calc(72px + env(safe-area-inset-top,0px))';L=12;R=vw-12;}else p.style.top='calc(12px + env(safe-area-inset-top,0px))';
 const w=Math.min(p.scrollWidth,R-L),x=Math.round(L+(R-L-w)/2);p.style.left=x+'px';p.style.maxWidth=(R-L)+'px';
 const pr=p.getBoundingClientRect(),bw=Math.min(420,R-L);b.style.top=Math.round(pr.bottom+10)+'px';
 b.style.left=Math.round(Math.max(L,Math.min(R-bw,pr.left+(pr.width-bw)/2)))+'px';b.style.width=bw+'px';
 // two buttons (a way back and the next stop) leave the sentence too little room: it goes on top, the buttons in a row under it
 b.classList.remove('stack');const bt=b.querySelector('.wk-bt');if(bt&&bt.offsetWidth+42+210>bw)b.classList.add('stack');}

// ---------- the do-next button on the room plaque and the person card ----------
// the creator's own figure is labelled "You" on every island, so the button never reads "Meet You"
const isYou=nm=>/^you\b/i.test(nm);
const meet=nm=>isYou(nm)?'See your part here':'Meet '+nm;
function wkCard(card){if(!W)return;
 card.querySelectorAll('.wk-dobox').forEach(e=>e.remove());
 const plq=card.querySelector('.rp'),n=W.steps.length;
 if(plq){const k=W.at,i=W.steps.findIndex(s=>s[0]===k),a=plq.querySelector('.rp-a');if(!a)return;
  // start with a crew member rather than "You" (the creator's own figure is a stop too, just not the first)
  const crew=[...plq.querySelectorAll('.crew [data-p]')],nmOf=e=>(e.querySelector('b')||e).textContent.trim(),first=crew.find(e=>!isYou(nmOf(e)))||crew[0];
  const box=document.createElement('div');box.className='wk-dobox';
  if(i>=0&&!W.done.has(k)&&first){const nm=nmOf(first);
   box.innerHTML=`<button class="wk-do"><small>Step ${i+1} of ${n} · start here</small><b>${esc(meet(nm))}</b>${CHEV}</button>${backBtn()}`;
   box.querySelector('.wk-do').onclick=()=>first.click();}
  else{const x=nextAct();box.innerHTML=`<button class="wk-do"><small>${esc(i<0?'Back to your walk':x.cap)}</small><b>${esc(x.label)}</b>${CHEV}</button>${backBtn()}`;
   box.querySelector('.wk-do').onclick=x.act;}
  const bk=box.querySelector('[data-back]');if(bk)bk.onclick=goBack;
  a.appendChild(box);
  const pl=plq.querySelector('.rp-go');if(pl)pl.classList.add('quiet');
  return;}
 const f=card.querySelector('.foot');if(!f||!card.querySelector('.ch'))return;
 const rb=f.querySelector('[data-room]'),nb=f.querySelector('[data-next]'),x=nextAct();
 if(nb&&!nb.dataset.wk){nb.dataset.wk=1;const nm=nb.textContent.replace(/^\s*Next:\s*/,'').replace(/\s*›\s*$/,'');nb.innerHTML=`${esc(meet(nm))}${CHEV}`;nb.className='wk-q';}
 if(rb&&!rb.dataset.wk){rb.dataset.wk=1;const nm=rb.textContent.replace(/^\s*‹\s*/,'');rb.innerHTML=`${BACKI}${esc(nm)}`;rb.className='wk-q';}
 const box=document.createElement('div');box.className='wk-dobox';
 box.innerHTML=`<button class="wk-do"><small>${esc(x.cap)}</small><b>${esc(x.label)}</b>${CHEV}</button>`;box.querySelector('.wk-do').onclick=x.act;
 f.classList.add('wk-foot');f.parentNode.insertBefore(box,f);
 const pk=rb?rb.dataset.room:W.at,nm=((card.querySelector('.ch h2')||{}).textContent||'').trim();
 if(pk&&window.__wkTL.person(nm,pk,true)&&!card.querySelector('.wk-tlk')){const tb=document.createElement('button');tb.className='wk-tlk';tb.innerHTML=`${TLI}See it on the timeline`;tb.onclick=()=>window.__wkTL.person(nm,pk);f.parentNode.insertBefore(tb,f.nextSibling);}}

// ---------- the timeline sheet ----------
function toggleTL(){const t=document.getElementById('wtl');if(t.hidden){t.hidden=false;document.body.classList.add('wtl-on');W.pick=null;W.hl=null;renderTL();t.querySelector('[data-x]').focus({preventScroll:true});}else closeTL();render();}
function closeTL(){const t=document.getElementById('wtl');if(!t||t.hidden)return;t.hidden=true;W.hl=null;t.classList.remove('hlon','hlisle');document.body.classList.remove('wtl-on');render();}
function onTL(e){const q=s=>e.target.closest(s);let x;
 if(q('[data-x]')){closeTL();return;}
 if(q('[data-hlx]')){W.hl=null;e.target.closest('#wtl').classList.remove('hlon','hlisle');renderTL(true);return;}
 if((x=q('[data-mode]'))){W.mode=x.dataset.mode;W.pick=null;try{sessionStorage.setItem('walk:tl',W.mode);}catch(e){}renderTL();return;}
 if((x=q('[data-bar]'))){W.pick={t:'bar',i:+x.dataset.bar};renderTL(true);return;}
 if((x=q('[data-wk]'))){W.pick={t:'wk',w:+x.dataset.wk};renderTL(true);return;}
 if((x=q('[data-isle]'))){goIsland(x.dataset.isle,x.dataset.r||'');return;}
 if(q('[data-back]')){goBack();return;}
 if((x=q('[data-room]'))){const k=x.dataset.room,i=W.steps.findIndex(s=>s[0]===k);closeTL();if(i>=0){W.cur=i;W.touched=1;save();render();}W.go(k);
  const c=document.getElementById('card');if(c){c.classList.remove('wk-pulse');void c.offsetWidth;c.classList.add('wk-pulse');setTimeout(()=>c.classList.remove('wk-pulse'),1300);}}}
// "see it on the timeline" (Thea, 3 Dec): from the plaque, a person card or the map, the sheet opens with that room's or
// island's bars outlined in gold, the rest dimmed for two seconds, and the first of them shown on the right
function rowsOfRoom(k){return Object.entries(MAP[W.isle]||{}).filter(x=>x[1]===k).map(x=>x[0]);}
function showOnTL(o){if(!o.rows.length)return;W.hl={rows:new Set(o.rows),label:o.label,room:o.room||null,isle:o.isle||null};W.mode=o.mode||'isle';
 const first=ROWS.findIndex(r=>W.hl.rows.has(r[0]));W.pick=first>=0?{t:'bar',i:first}:null;
 const t=document.getElementById('wtl');if(t.hidden){t.hidden=false;document.body.classList.add('wtl-on');}
 renderTL();t.classList.add('hlon');t.classList.toggle('hlisle',!!W.hl.isle);clearTimeout(W.hlT);W.hlT=setTimeout(()=>t.classList.remove('hlon'),2000);
 const b=t.querySelector('.tb.hl');if(b)requestAnimationFrame(()=>b.scrollIntoView({block:'nearest',inline:'nearest'}));render();}
window.__wkTL={room:(k,test)=>{const rows=rowsOfRoom(k);if(test)return rows.length>0;showOnTL({rows,label:short(k),room:k});return true;},
 person:(nm,k,test)=>{const rows=rowsOfRoom(k);if(test)return rows.length>0;showOnTL({rows,label:`${short(k)}, where ${nm} works`,room:k});return true;}};
// the bar that matches the next room on the walk, else this island's first bar
function nextRoom(){const j=nextIx();return j<0?null:W.steps[j][0];}
function defPick(){const m=MAP[W.isle]||{},nr=nextRoom();let i=ROWS.findIndex(r=>nr&&m[r[0]]===nr);if(i<0)i=ROWS.findIndex(r=>m[r[0]]);return {t:'bar',i};}
const wks=(a,b)=>a===b?`Week ${a}`:`Weeks ${a} to ${b}`;
// the week's busy islands: the one you are on first (not a button), then up to three to jump to, the rest folded
function busy(isl,act){const n=is=>act.filter(r=>MAP[is][r[0]]).length,rm=is=>MAP[is][act.find(r=>MAP[is][r[0]])[0]];
 const go=isl.filter(is=>is!==W.isle).map(is=>goBtn(is,rm(is),n(is))),here=isl.includes(W.isle)?goBtn(W.isle,'',n(W.isle)):'';
 return `<div class="dgo">${here}${go.slice(0,3).join('')}${go.length>3?`<details class="dmore"><summary>${go.length-3} more island${go.length>4?'s':''} this week</summary><div class="dgo">${go.slice(3).join('')}</div></details>`:''}</div>`;}
const goBtn=(is,rm,n)=>is===W.isle?`<span class="wk-here"><i style="background:${ISLE[is].ac}"></i>You’re here${n?`<small>${n} job${n>1?'s':''} here</small>`:''}</span>`
 :`<button class="wk-isl" data-isle="${is}" data-r="${rm||''}"><i style="background:${ISLE[is].ac}"></i><span>Go to ${esc(TO[is])}${n?`<small>${n} job${n>1?'s':''} this week</small>`:''}</span>${CHEV}</button>`;
function detail(){const p=W.pick||defPick(),m=MAP[W.isle]||{};
 if(p.t==='wk'){const w=p.w,ph=(PHASES.find(q=>w>=q[1]&&w<=q[2])||['Build'])[0],act=ROWS.filter(r=>r[1]<=w&&r[2]>=w);
  const isl=ORDER.filter(is=>act.some(r=>MAP[is][r[0]]));const ms=MILES.filter(q=>q[1]===w);
  return `<div class="dk">Week ${w} · ${ph}</div><h4>What happens in week ${w}</h4>${ms.length?`<p class="dm">${ms.map(q=>esc(q[0])).join(' · ')}</p>`:''}
   <ul class="dj">${act.map(r=>`<li class="${r[3]}"><i></i><span>${esc(r[0])}</span><em>${r[3]==='y'?'You':'Us'}</em></li>`).join('')}</ul>
   <div class="dl">Islands busy this week</div>${busy(isl,act)}`;}
 const r=ROWS[p.i];if(!r)return '';const k=m[r[0]],nx=k&&k===nextRoom(),jobs=JOBS[r[0]]||[];
 return `<div class="dk">${r[3]==='y'?'You':'AfterHarvest'} · ${wks(r[1],r[2])}</div><h4>${esc(r[0])}</h4>
  <div class="dl">${r[3]==='y'?'What you do':'What we do'} · ${jobs.length} job${jobs.length===1?'':'s'}</div>
  <ul class="dj">${jobs.map(j=>`<li class="${r[3]}"><i></i><span>${esc(j)}</span></li>`).join('')}</ul>
  <div class="dgo">${k?`<button class="wk-do" data-room="${k}"><small>${nx?'Your next step':'On this island'}</small><b>Go to ${esc(rname(k))}</b>${CHEV}</button>`:''}
   ${(WHERE[r[0]]||[]).filter(q=>q[0]!==W.isle).map(q=>goBtn(q[0],q[1])).join('')}</div>`;}
function rooms(nr){return `<div class="tl-rooms"><div class="tl-rk">Rooms on this island</div><div class="tl-rl">${W.steps.map((s,i)=>{const k=s[0];
  return `<button class="tl-room${k===nr?' nx':''}${W.done.has(k)?' seen':''}${W.hl&&W.hl.room===k?' hlr':''}" data-room="${k}"><b>${i+1}</b><span>${esc(short(k))}</span>${k===nr?'<em>Next</em>':W.done.has(k)?`<i title="You have been in this room">${EYE}</i>`:''}</button>`;}).join('')}</div></div>`;}
function renderTL(keep){const t=document.getElementById('wtl'),m=MAP[W.isle]||{},all=W.mode==='all';
 const sc=t.querySelector('.tl-sc'),dt=t.querySelector('.tl-det'),sx=sc?sc.scrollLeft:0,sy=sc?sc.scrollTop:0;
 const mine=ROWS.filter(r=>m[r[0]]),rows=all?ROWS:mine,lo=Math.min(...mine.map(r=>r[1])),hi=Math.max(...mine.map(r=>r[2]));
 const a=all?1:Math.max(1,lo-1),z=all?8:Math.min(8,hi+1),N=z-a+1,col=w=>w-a+2,p=W.pick||defPick(),nr=nextRoom();
 // pack each lane: bars that do not overlap share a row
 const pack=who=>{const out=[];for(const r of rows.filter(r=>r[3]===who).sort((x,y)=>x[1]-y[1]||y[2]-x[2])){let row=out.find(q=>q[q.length-1][2]<r[1]);if(!row)out.push(row=[]);row.push(r);}return out;};
 const you=pack('y'),us=pack('u');
 const bar=(r,lane)=>{const id=ROWS.indexOf(r),k=m[r[0]],seen=k&&W.done.has(k),nxt=k&&k===nr,on=p.t==='bar'&&p.i===id,wk=wks(r[1],r[2]);
  const dots=all?`<span class="tb-ds">${(WHERE[r[0]]||[]).map(q=>`<i class="${q[0]===W.isle?'me':''}${W.hl&&W.hl.isle===q[0]?' hi':''}" style="background:${ISLE[q[0]].ac}" title="${esc(ISLE[q[0]].name)}"></i>`).join('')}</span>`:'';
  return `<button class="tb ${lane}${nxt?' nxt':''}${seen?' seen':''}${on?' sel':''}${all&&!k?' dim':''}${r[1]===r[2]?' one':''}${W.hl?(W.hl.rows.has(r[0])?' hl':' lo'):''}" style="grid-column:${col(r[1])}/${col(r[2])+1}" data-bar="${id}" aria-pressed="${on}" aria-label="${esc(r[0])}, ${wk}, ${lane==='y'?'you':'AfterHarvest'}. Shows what is inside">
   ${nxt?'<em class="tb-nx">Next</em>':''}${r[0]==='Teach live'?'<em class="tb-live"><i></i>Live</em>':''}
   <span class="tb-i">${lane==='y'?ico(r[4]):SPROUT}</span><span class="tb-t">${esc(r[0])}</span>${dots}${seen?`<span class="tb-s" title="You have been in this room">${EYE}</span>`:''}</button>`;};
 let R=0;const at=()=>`grid-row:${++R};`;
 let g=`<div class="tl-bg" style="grid-row:1/span @ROWS@;grid-column:2/${N+2};grid-template-columns:${all?'repeat(7,minmax(0,1fr)) minmax(0,1.25fr)':`repeat(${N},minmax(0,1fr))`}">${Array.from({length:N},(_,i)=>{const w=a+i;return `<i class="${!all&&(w<lo||w>hi)?'out':''} ${w>=8?'l':w>=6?'p':'b'}${p.t==='wk'&&p.w===w?' sel':''}"></i>`;}).join('')}</div>`;
 g+=`<div class="tl-row ph" style="${at()}"><span></span>${PHASES.filter(q=>q[2]>=a&&q[1]<=z).map(q=>`<b class="ph-${q[0].toLowerCase()}" style="grid-column:${col(Math.max(a,q[1]))}/${col(Math.min(z,q[2]))+1}">${q[0]}</b>`).join('')}</div>`;
 g+=`<div class="tl-row wkr" style="${at()}"><span></span>${Array.from({length:N},(_,i)=>{const w=a+i;return `<button class="wkb${!all&&(w<lo||w>hi)?' out':''}${p.t==='wk'&&p.w===w?' sel':''}" data-wk="${w}" style="grid-column:${i+2}" aria-label="Week ${w}: what happens">W${w}</button>`;}).join('')}</div>`;
 const ms=MILES.filter(q=>(all||(MILE_ON[W.isle]||[]).includes(q[0]))&&q[1]>=a&&q[1]<=z);
 if(ms.length)g+=`<div class="tl-row msr" style="${at()}"><span></span>${ms.map(q=>`<i class="ms${q[1]===z&&N>1?' end':''}" style="grid-column:${col(q[1])}">${esc(q[0])}</i>`).join('')}</div>`;
 const lane=(lab,who,rs)=>rs.length?`<div class="tl-lane ${who}" style="${at()}"><span class="tl-lab" style="grid-row:1/${rs.length+1}"><i></i>${lab}</span>${rs.map((row,j)=>row.map(r=>bar(r,who).replace('style="','style="grid-row:'+(j+1)+';')).join('')).join('')}</div>`:'';
 g+=lane('You','y',you);if(you.length&&us.length)g+=`<hr class="tl-div" style="${at()}">`;g+=lane('After<br>Harvest','u',us);g=g.replace('@ROWS@',R);
 const I=ISLE[W.isle]||{name:''};
 t.innerHTML=`<i class="tl-grab" aria-hidden="true"></i><div class="tl-hd"><div class="tl-ti"><div class="tl-k">${all?'Launch plan · 8 weeks':esc(I.name)+' · '+wks(lo,hi)}</div><h3>${all?'The whole launch':'This island, on your plan'}</h3>${all?`<div class="tl-key" aria-label="Island colours">${ORDER.map(is=>`<span><i style="background:${ISLE[is].ac}"></i>${esc(ISLE[is].name)}</span>`).join('')}</div>`:''}</div>
  <div class="tl-seg" role="group" aria-label="Show"><button data-mode="isle" aria-pressed="${!all}">This island</button><button data-mode="all" aria-pressed="${all}">Whole launch</button></div>
  <button class="tl-x" data-x aria-label="Close the timeline">${XI}</button></div>${W.hl?`<div class="tl-hl"><span>Showing <b>${esc(W.hl.label)}</b></span><button data-hlx>Clear</button></div>`:''}
  <div class="tl-body"><div class="tl-sc"><div class="tl-g${all?' all':''}" style="--tl-cols:${all?'74px repeat(7,minmax(0,1fr)) minmax(0,1.25fr)':`96px repeat(${N},minmax(0,1fr))`};grid-template-columns:var(--tl-cols)">${g}</div>
   <p class="tl-tip">Tap a bar to see what’s inside it, or a week to see what happens.</p>${all?'':rooms(nr)}</div>
   <aside class="tl-det" aria-live="polite">${detail()}</aside></div>`;
 if(keep){const s2=t.querySelector('.tl-sc');s2.scrollLeft=sx;s2.scrollTop=sy;
  if(innerWidth<900){const d=t.querySelector('.tl-det'),b=t.querySelector('.tl-body');b.scrollTo({top:d.offsetTop-12,behavior:'smooth'});}}
 t.classList.toggle('all',all);const bd=t.querySelector('.tl-body');
 for(const [sel,cl] of [['.tl-sc','more-l'],['.tl-det','more-r']]){const el=t.querySelector(sel);if(!el)continue;
  const f=()=>{const m=el.scrollHeight-el.scrollTop-el.clientHeight>6;el.classList.toggle('more',m);bd.classList.toggle(cl,m);};
  el.addEventListener('scroll',f,{passive:true});requestAnimationFrame(f);}}

let cssDone=false;
function css(){if(cssDone)return;cssDone=true;
 if(!document.querySelector('link[href*="Literata"]')){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,500;0,7..72,600;0,7..72,700;1,7..72,500&family=Hanken+Grotesk:wght@500;600;700;800&display=block';document.head.appendChild(l);}
 const s=document.createElement('style');s.textContent=`
:root{--f-head:'Literata','Iowan Old Style',serif;--f-plate:'Olivera','Literata',serif;--f-ui:'Hanken Grotesk',sans-serif}
#wk{position:fixed;z-index:7;display:flex;align-items:center;gap:6px;height:64px;padding:0 8px 0 14px;border-radius:32px;background:rgba(255,248,234,.97);box-shadow:0 0 0 1px rgba(120,90,40,.12),0 10px 26px rgba(60,40,10,.2);font-family:var(--f-ui);box-sizing:border-box;white-space:nowrap;transition:left .25s,top .25s}
#wk button{font-family:inherit;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;padding:0;color:inherit}
#wk .wk-steps{display:flex;align-items:flex-start;min-width:0}
#wk .wk-n{display:flex;flex-direction:column;align-items:center;min-width:44px;min-height:52px;padding-top:6px;gap:3px}
#wk .wk-n i{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #CFC3A8;font:700 14px/1 var(--f-ui);font-style:normal;color:#6E6454}
#wk .wk-n span{font-size:11px;font-weight:700;line-height:13px;color:#6E6454;padding:0 2px}
#wk .wk-n.done i{background:var(--wk-t);box-shadow:inset 0 0 0 2px var(--wk-40);color:var(--wk-d)}
#wk .wk-n.cur i{background:var(--wk-ac);box-shadow:0 0 0 3px rgba(255,248,234,1),0 0 0 5px var(--wk-40);color:var(--wk-ink)}
#wk .wk-n.cur span{color:#1E1B16}
#wk .wk-c{flex:none;width:12px;height:0;margin-top:21px;border-top:2px dotted #CFC3A8}#wk .wk-c.on{border-top:2px solid var(--wk-ac)}
#wk.tight .wk-n:not(.cur) span{display:none}#wk.tight .wk-n:not(.cur){min-height:44px;padding-top:7px}#wk.tight .wk-c{margin-top:22px;width:8px}
#wk .wk-tl{flex:none;display:flex;align-items:center;gap:7px;height:44px;margin-left:6px;padding:0 14px 0 12px;border-radius:22px;background:#262119;color:#FFF8EA;font:800 14px var(--f-ui)}
#wk .wk-tl[aria-expanded="true"]{background:var(--wk-ac);color:var(--wk-ink)}
#wk.icon .wk-tl span{display:none}#wk.icon .wk-tl{width:44px;padding:0;justify-content:center}
#wkb{position:fixed;z-index:7;display:flex;align-items:center;gap:12px;box-sizing:border-box;padding:12px 12px 12px 18px;border-radius:20px;background:rgba(255,248,234,.97);box-shadow:0 0 0 1px rgba(120,90,40,.12),0 10px 26px rgba(60,40,10,.18);font-family:var(--f-ui);transition:top .25s,left .25s}
#wkb::before{content:"";position:absolute;top:-6px;left:50%;width:12px;height:12px;margin-left:-6px;transform:rotate(45deg);background:rgba(255,248,234,1);box-shadow:-1px -1px 0 rgba(120,90,40,.12)}
#wkb .wk-say{flex:1;min-width:0}#wkb p{margin:0;font:600 17px/22px var(--f-head);color:#1E1B16;letter-spacing:-.005em}#wkb small{display:block;margin-top:3px;font:600 13px/16px var(--f-ui);color:#6E6454}
#wkb .wk-bt{flex:none;display:flex;align-items:center;gap:6px}#wkb.stack{flex-direction:column;align-items:stretch;gap:10px;padding:12px 12px 12px 16px}#wkb.stack .wk-say{flex:none}#wkb.stack .wk-bt{justify-content:space-between;gap:8px;min-width:0}#wkb.stack .wk-bt{flex-wrap:wrap;row-gap:8px}#wkb.stack .wk-go{margin-left:auto;white-space:nowrap}#wkb.stack .wk-back{white-space:nowrap}#wkb.strip.stack{padding:8px 8px 8px 14px;gap:6px}
body.wk-card #wkb,body.wtl-on #wkb{display:none}
.wk-go{flex:none;display:flex;align-items:center;gap:4px;min-height:48px;padding:0 14px 0 20px;border:0;border-radius:24px;background:var(--wk-ac);color:var(--wk-ink);font:800 16px var(--f-ui);cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:0 4px 0 var(--wk-d);transform:translateY(-2px);transition:transform .08s,box-shadow .08s}
.wk-go:active,.wk-do:active,.wk-isl:active{transform:translateY(1px);box-shadow:0 1px 0 var(--wk-d)}
.wk-back{flex:none;display:flex;align-items:center;gap:2px;min-height:44px;padding:0 12px 0 6px;border:0;border-radius:22px;background:rgba(60,40,10,.07);color:#3E372C;font:700 14px var(--f-ui);cursor:pointer}
#wkb.strip{padding:6px 6px 6px 14px}#wkb.strip small{display:none}#wkb.strip p{font-size:15px;line-height:19px}
#wkb.bump{animation:wkbump .7s ease}@keyframes wkbump{0%,100%{transform:none}30%{transform:translateY(-6px)}60%{transform:translateY(2px)}}
#card.wk-pulse{animation:wkpulse 1.2s ease}@keyframes wkpulse{0%{box-shadow:0 0 0 0 var(--wk-ac),0 14px 34px rgba(60,40,10,.22)}100%{box-shadow:0 0 0 14px rgba(0,0,0,0),0 14px 34px rgba(60,40,10,.22)}}
/* the do-next button, the same on the plaque, the person card and the timeline: a pressed game button */
.wk-dobox{display:flex;flex-direction:column;gap:6px;margin-top:14px}
.wk-do{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:8px;width:100%;min-height:56px;padding:8px 14px 9px 18px;border:0;border-radius:16px;background:var(--ac,var(--wk-ac));color:var(--ac-ink,var(--wk-ink));text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;box-shadow:0 4px 0 var(--ac-d,var(--wk-d));transform:translateY(-2px);transition:transform .08s,box-shadow .08s;font-family:var(--f-ui)}
.wk-do small{grid-column:1;font:700 12px/15px var(--f-ui);letter-spacing:.02em;opacity:.85}.wk-do b{grid-column:1;font:800 17px/21px var(--f-ui)}
.wk-do .cv{grid-column:2;grid-row:1/3;width:20px;height:20px}
.wk-dobox .wk-back{align-self:flex-start}
#card.plq .rp-go.quiet{background:none;color:#5B5348;box-shadow:none;height:40px;margin-top:8px;font-weight:700}
#card .foot.wk-foot{display:flex;justify-content:space-between;gap:8px;margin-top:8px}
#card .foot.wk-foot .wk-q{flex:none;display:flex;align-items:center;gap:3px;min-height:44px;padding:0 10px;border:0;border-radius:14px;background:none;box-shadow:none;color:#4A4236;font:700 15px var(--f-ui);cursor:pointer}
#card .foot.wk-foot .wk-q:active{background:rgba(60,40,10,.06)}
#card .wk-dobox{margin-top:14px}
body.wtl-on #card{visibility:hidden}
#wtl{position:fixed;z-index:8;left:calc(12px + env(safe-area-inset-left,0px));right:calc(12px + env(safe-area-inset-right,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));max-height:64vh;display:flex;flex-direction:column;box-sizing:border-box;padding:8px 18px 14px;border-radius:24px;background:rgba(255,248,234,.98);box-shadow:0 0 0 1px rgba(120,90,40,.12),0 18px 44px rgba(60,40,10,.28);font-family:var(--f-ui);color:#1E1B16;animation:wtlin .28s ease}
#wtl[hidden]{display:none}@keyframes wtlin{from{transform:translateY(24px);opacity:0}to{transform:none;opacity:1}}
#wtl button{font-family:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
#wtl .tl-grab{display:block;width:40px;height:5px;margin:0 auto 6px;border-radius:3px;background:#D8CDB8}
#wtl .tl-hd{display:flex;align-items:center;gap:12px;margin-bottom:10px}#wtl .tl-ti{flex:1;min-width:0}
#wtl .tl-k{font:600 13px/16px var(--f-plate);letter-spacing:.1em;text-transform:uppercase;color:var(--wk-d)}
#wtl h3{margin:2px 0 0;font:600 25px/30px var(--f-head);letter-spacing:-.015em}
#wtl .tl-seg{flex:none;display:flex;padding:3px;border-radius:16px;background:rgba(60,40,10,.07)}
#wtl .tl-seg button{min-height:40px;padding:0 14px;border-radius:13px;background:none;color:#5B5348;font:700 14px var(--f-ui)}
#wtl .tl-seg button[aria-pressed="true"]{background:#fff;color:#1E1B16;box-shadow:0 1px 3px rgba(60,40,10,.18)}
#wtl .tl-x{flex:none;width:44px;height:44px;border-radius:22px;background:rgba(60,40,10,.07);color:#5B5348;display:flex;align-items:center;justify-content:center}
#wtl .tl-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:16px}
#wtl .tl-sc{overflow:auto;overscroll-behavior:contain;margin:0 -6px;padding:12px 6px 2px}
#wtl .tl-tip{margin:8px 0 0 4px;font:600 13px/17px var(--f-ui);color:#7A6F5E}
#wtl .tl-g{display:grid;position:relative;min-width:520px;row-gap:6px;column-gap:6px;padding-bottom:4px}#wtl .tl-g.all{min-width:700px}
#wtl .tl-bg{display:grid;column-gap:6px;position:relative;z-index:0;pointer-events:none}
#wtl .tl-bg i{border-radius:12px;background:rgba(120,90,40,.045)}#wtl .tl-bg i.p{background:color-mix(in srgb,var(--wk-ac) 7%,transparent)}#wtl .tl-bg i.l{background:color-mix(in srgb,var(--wk-ac) 13%,transparent)}
#wtl .tl-bg i.out{background:repeating-linear-gradient(135deg,rgba(120,90,40,.05) 0 6px,transparent 6px 12px)}
#wtl .tl-bg i.sel{background:color-mix(in srgb,var(--wk-ac) 22%,transparent)}
#wtl .tl-row,#wtl .tl-lane{grid-column:1/-1;display:grid;grid-template-columns:var(--tl-cols);position:relative;z-index:1;column-gap:6px}
#wtl .ph b{height:26px;border-radius:9px;display:flex;align-items:center;justify-content:center;font:700 13px var(--f-ui)}
#wtl .ph-build{background:color-mix(in srgb,var(--wk-ac) 14%,#F4EDE0)}#wtl .ph-promote{background:color-mix(in srgb,var(--wk-ac) 34%,#FFF8EA)}#wtl .ph-live{background:var(--wk-ac);color:var(--wk-ink)}
#wtl .wkb{min-height:32px;border-radius:10px;background:none;font:800 13px/18px var(--f-ui);color:#3E372C}
#wtl .wkb.out{color:#B5AA98}#wtl .wkb.sel{background:var(--wk-ac);color:var(--wk-ink)}#wtl .wkb:active{background:rgba(60,40,10,.08)}
#wtl .msr .ms{justify-self:start;display:flex;align-items:center;gap:6px;height:28px;padding:0 10px;border-radius:14px;background:#fff;box-shadow:0 0 0 1px rgba(120,90,40,.14);font:700 12px var(--f-ui);font-style:normal;white-space:nowrap}
#wtl .msr .ms::before{content:"";width:8px;height:8px;transform:rotate(45deg);border-radius:1px;background:var(--wk-ac)}
#wtl .tl-lab{grid-column:1;align-self:center;display:flex;align-items:flex-start;gap:7px;font:800 14px/17px var(--f-ui);color:#3E372C}
#wtl .tl-lab i{flex:none;width:10px;height:10px;margin-top:3px;border-radius:3px}#wtl .y .tl-lab i{background:var(--wk-ac)}#wtl .u .tl-lab i{background:#4A4238}
#wtl .tl-lane{row-gap:6px}
#wtl .tl-div{grid-column:1/-1;position:relative;z-index:1;height:0;margin:4px 0;border:0;border-top:1.5px dashed #D8CDB8}
#wtl .tb{position:relative;display:flex;align-items:center;gap:8px;min-height:44px;min-width:0;padding:6px 10px 6px 10px;border-radius:12px;text-align:left;font:700 14px/17px var(--f-ui);transition:transform .08s}
#wtl .tb:active{transform:scale(.98)}
#wtl .tb.y{background:var(--wk-t);box-shadow:inset 0 0 0 1px var(--wk-40);color:#2B261E}#wtl .tb.y .tb-i{color:var(--wk-d)}
#wtl .tb.u{background:#4A4238;color:#FFF8EA}#wtl .tb.u .tb-i{color:#E7C77A}
#wtl .tb.u.dim{background:#8A8074;color:#FFF8EA}#wtl .tb.y.dim{background:#FBF4E8;box-shadow:inset 0 0 0 1px #E6D9C2;color:#5B5348}#wtl .tb.y.dim .tb-i{color:#9A8E7C}
#wtl .tl-g.all .tb{font-size:13px;line-height:16px;padding:6px 8px}#wtl .tl-g.all .tb.one .tb-i{display:none}
#wtl .tl-g.all .tb-ds{position:absolute;top:-5px;right:8px;margin:0}#wtl .tl-g.all .tb-nx~.tb-ds{right:8px}
#wtl .tb-i{flex:none;display:flex}#wtl .tb-t{min-width:0;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#wtl .tb-ds{flex:none;margin-left:auto;display:flex;gap:3px}#wtl .tb-ds i{width:9px;height:9px;border-radius:50%;box-shadow:0 0 0 1.5px rgba(255,255,255,.75)}#wtl .tb-ds i.me{box-shadow:0 0 0 2px #fff,0 0 0 3.5px #1E1B16}
#wtl .tb.nxt{box-shadow:0 0 0 3px var(--wk-ac)}#wtl .tb.y.nxt{box-shadow:inset 0 0 0 1px var(--wk-40),0 0 0 3px var(--wk-ac)}
#wtl .tb.sel{outline:3px solid #1E1B16;outline-offset:2px}
#wtl .tb-nx{position:absolute;top:-9px;left:10px;height:18px;padding:0 7px;border-radius:9px;background:var(--wk-ac);color:var(--wk-ink);font:800 10px/18px var(--f-ui);font-style:normal;letter-spacing:.06em;text-transform:uppercase}
#wtl .tb-live{position:absolute;top:-9px;right:8px;height:18px;padding:0 7px;border-radius:9px;background:#C0533F;color:#fff;font:800 10px/18px var(--f-ui);font-style:normal;letter-spacing:.06em;text-transform:uppercase}
#wtl .tb-s{flex:none;margin-left:auto;display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:var(--wk-ac);color:var(--wk-ink)}
#wtl .tb-ds+.tb-s{margin-left:4px}
/* the detail: what sits inside the bar or week you tapped, and where to go for it */
#wtl .tl-det{overflow:auto;overscroll-behavior:contain;padding:14px 16px 16px;border-radius:18px;background:#fff;box-shadow:0 0 0 1px rgba(120,90,40,.12)}
#wtl .tl-det .dk{font:600 13px/16px var(--f-plate);letter-spacing:.1em;text-transform:uppercase;color:var(--wk-d)}
#wtl .tl-det h4{margin:4px 0 0;font:600 20px/25px var(--f-head);letter-spacing:-.01em}
#wtl .tl-det .dm{margin:6px 0 0;font:700 13px var(--f-ui);color:var(--wk-d)}
#wtl .tl-det .dl{margin:12px 0 4px;font:800 12px/15px var(--f-ui);letter-spacing:.06em;text-transform:uppercase;color:#7A6F5E}
#wtl .dj{list-style:none;margin:0;padding:0}
#wtl .dj li{display:flex;align-items:flex-start;gap:9px;padding:6px 0;font:600 15px/20px var(--f-ui);color:#2B261E;border-top:1px solid rgba(120,90,40,.1)}#wtl .dj li:first-child{border-top:0}
#wtl .dj li i{flex:none;width:8px;height:8px;margin-top:6px;border-radius:2px;background:#4A4238}#wtl .dj li.y i{background:var(--wk-ac)}
#wtl .dj li span{flex:1;min-width:0}#wtl .dj li em{flex:none;font:800 11px/20px var(--f-ui);font-style:normal;letter-spacing:.05em;text-transform:uppercase;color:#7A6F5E}
#wtl .dgo{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.wk-isl{display:flex;align-items:center;gap:9px;min-height:46px;padding:0 12px 0 14px;border:0;border-radius:14px;background:#FFF8EA;box-shadow:0 0 0 1.5px rgba(120,90,40,.2),0 3px 0 rgba(120,90,40,.2);color:#1E1B16;text-align:left;font:700 15px var(--f-ui);cursor:pointer;transform:translateY(-1px)}
.wk-isl i{flex:none;width:12px;height:12px;border-radius:50%}.wk-isl .cv{margin-left:auto}
.wk-here{display:flex;align-items:center;gap:9px;min-height:40px;padding:0 4px;font:700 14px var(--f-ui);color:#7A6F5E}.wk-here i{width:12px;height:12px;border-radius:50%}
/* Winnow R1: room chips, legend, job counts, cut-off fades, badge collisions */
.wk-isl span{display:flex;flex-direction:column;gap:1px}.wk-isl small,.wk-here small{font:600 12px/15px var(--f-ui);color:#7A6F5E}.wk-here small{margin-left:auto;padding-right:4px}
#wtl .dmore{margin-top:2px}#wtl .dmore summary{list-style:none;display:flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border-radius:12px;background:rgba(60,40,10,.05);font:700 14px var(--f-ui);color:#5B5348;cursor:pointer}
#wtl .dmore summary::-webkit-details-marker{display:none}#wtl .dmore summary::after{content:"";margin-left:auto;width:7px;height:7px;border:solid #7A6F5E;border-width:0 2px 2px 0;transform:translateY(-2px) rotate(45deg)}#wtl .dmore[open] summary::after{transform:translateY(2px) rotate(-135deg)}
#wtl .dmore .dgo{margin-top:8px}
#wtl .tl-key{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font:600 12px/16px var(--f-ui);color:#5B5348}#wtl .tl-key span{display:flex;align-items:center;gap:5px;white-space:nowrap}#wtl .tl-key i{flex:none;width:9px;height:9px;border-radius:50%}
#wtl .tl-rooms{margin:16px 4px 2px}#wtl .tl-rk{font:800 12px/15px var(--f-ui);letter-spacing:.06em;text-transform:uppercase;color:#7A6F5E}
#wtl .tl-rl{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
#wtl .tl-room{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 7px;border-radius:22px;background:#fff;box-shadow:0 0 0 1px rgba(120,90,40,.16),0 2px 0 rgba(120,90,40,.14);font:700 14px var(--f-ui);color:#2B261E}
#wtl .tl-room b{flex:none;display:flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:var(--wk-t);box-shadow:inset 0 0 0 1px var(--wk-40);color:var(--wk-d);font:800 13px var(--f-ui)}
#wtl .tl-room.nx{box-shadow:0 0 0 2.5px var(--wk-ac),0 2px 0 rgba(120,90,40,.14)}#wtl .tl-room.nx b{background:var(--wk-ac);box-shadow:none;color:var(--wk-ink)}
#wtl .tl-room em{height:18px;padding:0 7px;border-radius:9px;background:var(--wk-ac);color:var(--wk-ink);font:800 10px/18px var(--f-ui);font-style:normal;letter-spacing:.06em;text-transform:uppercase}
#wtl .tl-room i{display:flex;color:var(--wk-d)}#wtl .tl-room:active{transform:scale(.98)}
#wtl .msr .ms.end{justify-self:end}
#wtl .tb.one .tb-nx{left:auto;right:6px}#wtl .tb.one.nxt .tb-i{display:none}
#wtl .tl-g.all .tb-live{right:auto;left:8px}#wtl .tl-g.all .tb-nx~.tb-live{left:60px}
#wtl.all{max-height:74vh}#wtl .tl-body{position:relative}
#wtl .tl-sc.more,#wtl .tl-det.more{-webkit-mask-image:linear-gradient(#000 calc(100% - 34px),transparent);mask-image:linear-gradient(#000 calc(100% - 34px),transparent)}
#wtl .tl-body::before,#wtl .tl-body::after{content:"";position:absolute;bottom:-12px;z-index:3;width:26px;height:26px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='M3.5 6L8 10.5 12.5 6' fill='none' stroke='%235B5348' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/16px no-repeat;box-shadow:0 0 0 1px rgba(120,90,40,.16),0 3px 8px rgba(60,40,10,.16);opacity:0;transition:opacity .2s;pointer-events:none}
#wtl .tl-body::before{left:calc((100% - 316px)/2 - 13px)}#wtl .tl-body::after{right:137px}
#wtl .tl-body.more-l::before,#wtl .tl-body.more-r::after{opacity:1}
@media (max-width:899px){#wtl{max-height:72vh}#wtl .tl-body{display:block;overflow:auto;overscroll-behavior:contain}#wtl .tl-sc{overflow-x:auto;overflow-y:visible}#wtl .tl-det{margin-top:12px;overflow:visible}#wtl .tl-body::before,#wtl .tl-body::after{display:none}}
@media (max-width:640px){#wtl .tl-hd{flex-wrap:wrap}#wtl .tl-seg{order:3;width:100%}#wtl .tl-seg button{flex:1}}
@media (max-height:600px){#wtl{max-height:80vh}#wtl h3{font-size:21px;line-height:25px}}
/* ---- 3 Dec (Thea + Winnow R2) ---- */
/* the Timeline button: the pill's end cap, in the island colour, with the week of the next job; dark while the sheet is open */
#wk{padding:0 0 0 14px;max-width:640px}
#wk .wk-tl{height:64px;min-width:148px;margin:0 0 0 8px;padding:0 20px 0 16px;gap:10px;border-radius:32px;background:var(--wk-ac);color:var(--wk-ink);text-align:left;box-shadow:inset 0 0 0 2px rgba(255,255,255,.85),0 4px 14px rgba(0,0,0,.2)}
#wk .wk-tl svg{flex:none;width:22px;height:22px}
#wk .wk-tl span{display:flex;flex-direction:column;align-items:flex-start;gap:1px}
#wk .wk-tl b{font:700 16px/19px var(--f-ui);white-space:nowrap}#wk .wk-tl small{font:600 12px/15px var(--f-ui);opacity:.85;white-space:nowrap}
#wk .wk-tl[aria-expanded="true"]{background:#1E1B16;color:#FFF8EA}
#wk .wk-tl.pulse{animation:wktlp .6s ease-in-out 2 .6s}@keyframes wktlp{50%{transform:scale(1.06)}}
#wk.icon .wk-tl{min-width:64px;width:64px;padding:0;justify-content:center}#wk.icon .wk-tl span{display:none}
@media (orientation:portrait){#wk .wk-tl{min-width:120px}#wk .wk-tl small{display:none}#wk .wk-n:not(.cur) span{display:none}}
@media (max-width:1100px) and (orientation:landscape){#wk{max-width:600px}}
/* see it on the timeline: the bars outlined in gold, the rest dimmed for two seconds, a "Showing ... · Clear" pill */
#wtl .tb.hl{outline:3px solid #E3B84E;outline-offset:1px;z-index:2}
#wtl .tb{transition:opacity .6s}#wtl.hlon .tb.lo{opacity:.55}
#wtl.hlisle .tl-g.all .tb-ds i:not(.hi){opacity:.3}#wtl.hlisle .tb-ds i.hi{transform:scale(1.25)}
#wtl .tl-hl{align-self:flex-start;display:flex;align-items:center;gap:4px;height:36px;margin:-2px 0 8px;padding:0 4px 0 14px;border-radius:18px;background:rgba(255,255,255,.8);box-shadow:inset 0 0 0 1.5px #E3B84E,0 4px 12px rgba(40,30,10,.08);font:600 14px var(--f-ui);color:#3E372C;white-space:nowrap;max-width:100%}
#wtl .tl-hl span{overflow:hidden;text-overflow:ellipsis}#wtl .tl-hl b{font-weight:800;color:#1E1B16}
#wtl .tl-hl button{flex:none;height:28px;padding:0 12px;border-radius:14px;background:#1E1B16;color:#FFF8EA;font:700 13px var(--f-ui)}
#wtl .tl-room.hlr{box-shadow:0 0 0 3px #E3B84E}
/* the person card's timeline row, and the plaque's timeline button */
#card .wk-tlk{display:flex;align-items:center;gap:7px;min-height:36px;margin:8px 0 0;padding:0 2px;border:0;background:none;color:#4A4036;font:600 14px var(--f-ui);text-decoration:underline;text-decoration-color:var(--ac,var(--wk-ac));text-decoration-thickness:1.5px;text-underline-offset:4px;cursor:pointer}
#card .wk-tlk svg{flex:none;width:18px;height:18px;color:var(--ac-d,var(--wk-d))}
/* LIVE on a narrow bar: a small chip above the bar, the island dots keep the right corner */
#wtl .tb-live{display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:visible}#wtl .tb-live i{width:6px;height:6px;border-radius:3px;background:#fff}
#wtl .tb{container-type:inline-size}
@container (max-width:149px){#wtl .tb-live,#wtl .tl-g.all .tb-live,#wtl .tl-g.all .tb-nx~.tb-live{top:-12px;left:0;right:auto;height:18px;padding:0 7px 0 6px;font-size:10px;line-height:18px}}
#wtl .tb.one .tb-live{top:-12px;left:0;right:auto}
/* NEXT on a narrow bar (Winnow R3 fix 1): no chip, LIVE keeps the only chip; the bar gets a 3px dark inner outline and a
   10px dot at its top left, and the island dots keep 6px from the right edge */
@container (max-width:149px){#wtl .tb .tb-nx,#wtl .tb.one .tb-nx{top:0;right:0;bottom:0;left:0;height:auto;padding:0;border-radius:12px;background:none;color:transparent;font-size:0;box-shadow:inset 0 0 0 3px #1E1B16;pointer-events:none}
 #wtl .tb .tb-nx::before{content:'';position:absolute;top:5px;left:5px;width:10px;height:10px;border-radius:5px;background:#1E1B16}
 #wtl .tb.one .tb-nx~.tb-t,#wtl .tb:not(.one) .tb-nx~.tb-i{margin-left:8px}
 #wtl .tl-g.all .tb-ds,#wtl .tl-g.all .tb-nx~.tb-ds{right:6px}}
/* the sheet's height: this island 62%, the whole launch 74%; a small iPad a little more; portrait the island sheet runs
   under the pill and the whole launch takes 88% */
#wtl{max-height:62vh}#wtl.all{max-height:74vh}
@media (max-width:1100px) and (orientation:landscape){#wtl{max-height:66vh}#wtl.all{max-height:78vh}#wtl .tl-body{grid-template-columns:minmax(0,1fr) 260px}}
/* Winnow R3 fix 4: from 900 to 1100px wide the whole launch fits its column (no sideways scroll): an 88px label column, eight
   weeks that share the rest, bar text on up to 2 lines, and the last week ending 8px inside the grid */
@media (min-width:900px) and (max-width:1100px){#wtl .tl-body{grid-template-columns:minmax(0,1fr) 260px}#wtl .tl-g.all{min-width:0;padding-right:8px;grid-template-columns:88px repeat(7,minmax(0,1fr)) minmax(0,1.25fr)!important;column-gap:5px}#wtl .tl-g.all .tb{padding:6px 7px}#wtl .tl-g.all .tl-wk,#wtl .tl-g.all .tl-lab{min-width:0}}
@media (orientation:portrait) and (min-width:600px){#wtl{max-height:calc(100% - 96px)}#wtl.all{max-height:88vh}}
@media (max-width:899px){#wtl .tl-g.all .tl-lab{position:sticky;left:0;z-index:4;align-self:stretch;align-items:center;margin-left:-6px;padding:0 6px;background:linear-gradient(90deg,rgba(253,250,244,.97) 82%,rgba(253,250,244,0))}}
body.sk-bank #wtl{-webkit-backdrop-filter:blur(26px) saturate(1.4) brightness(1.05);backdrop-filter:blur(26px) saturate(1.4) brightness(1.05)}
/* the cards: right-docked, 330px; the plaque under the pill line, the person card full height; small iPad 300px;
   portrait, both are bottom sheets (plaque up to 42%, person card up to 46%). 'html body' outranks roomcard.js's own rules,
   whose style tag is added later (on the first plaque) and otherwise wins */
html body #card{width:330px;right:max(12px,env(safe-area-inset-right,0px));top:calc(12px + env(safe-area-inset-top,0px));max-height:calc(100% - 24px)}
html body #card.plq{width:330px;top:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px));max-height:calc(100% - 96px)}
@media (max-width:1100px) and (orientation:landscape){html body #card,html body #card.plq{width:300px}html body #card.plq{max-height:calc(100% - 88px)}}
@media (orientation:portrait) and (min-width:600px){html body #card,html body #card.plq{left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));width:auto;top:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px))}
 html body #card.plq{max-height:42%}html body #card:not(.plq){max-height:46%}}
`;document.head.appendChild(s);}
