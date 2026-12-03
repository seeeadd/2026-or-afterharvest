// The AfterHarvest crew, v2: grown-up Mii proportions. One shared body for the whole cast (so they read as one family):
// an oval head with a real jaw and the face painted INTO the head's own texture (no decal seam), hair shells cut from
// the same head shape, arms on their own shoulders with a clear gap from the body, elbows, mitten hands with a thumb,
// longer legs. Faces switch between states (open, blink, talk, smile, laugh).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {bake} from './kit.js?v=1203093550';

export const CREW=[
 {id:'gus',name:'Gus',role:'Producer. Has run live events for 30 years.',skin:'#EFC6A2',age:1,build:1.08,
  hair:{style:'bald',color:'#E4E1DB'},brows:'#D0CBC2',glasses:'tortoise',beard:{color:'#B9B2A7',style:'tache'},mouth:'smile',
  top:{type:'shirt',color:'#F6F4EF',tie:'#7C2E3A'},layer:{type:'vest',color:'#3A3D44'},jacket:{color:'#41454D',pocket:'#C98F2E'},legs:{type:'pants',color:'#3A3D44'},shoes:'#2A1E16',props:['briefcase']},
 {id:'rocco',name:'Rocco',role:'Numbers and pricing. Spreadsheets for fun.',skin:'#F2CDAE',hair:{style:'slick',color:'#5B3D26'},brows:'#4A3220',mouth:'smirk',
  top:{type:'shirt',color:'#EEF3F8'},layer:{type:'vest',color:'#2F3E5C',puffer:1},legs:{type:'chinos',color:'#C9B48E'},shoes:'#F3F1EC',sole:'#D9D6CF',props:['watch','airpod']},
 {id:'wren',name:'Wren',role:'Copywriter. Writes your emails in your voice.',skin:'#E0A57D',hair:{style:'bun',color:'#3A2618'},brows:'#2E1E14',lash:1,mouth:'open',freckles:1,
  top:{type:'sweater',color:'#EFE3CB'},legs:{type:'wide',color:'#7F9CC0'},shoes:'#F3F1EC',sole:'#E0DCD3',props:['headphones']},
 {id:'pip',name:'Pip',role:'Designer. Slides, pages and every colour.',skin:'#F5D6BC',hair:{style:'bob',color:'#B0503C'},brows:'#8A3A2A',lash:1,mouth:'cat',freckles:1,
  top:{type:'stripe',color:'#F7F3EA',stripe:'#262119'},legs:{type:'overalls',color:'#8A9068'},shoes:'#C98F2E',props:['beret','earrings']},
 {id:'kofi',name:'Kofi',role:'Tech and checkout. Tests every link twice.',skin:'#8A583B',hair:{style:'curly',color:'#1E1A17'},brows:'#1E1A17',mouth:'smile',
  top:{type:'hoodie',color:'#6E6079',string:'#F7F3EA'},legs:{type:'cargo',color:'#58513F'},shoes:'#262119',sole:'#F3F1EC',props:['beanie','lanyard']},
 {id:'noor',name:'Noor',role:'Launch strategist. The whole plan on one page.',skin:'#C68A60',hair:{style:'long',color:'#1F1712'},brows:'#1F1712',lash:1,mouth:'smile',
  top:{type:'tee',color:'#F9F9F7'},jacket:{color:'#C77E82'},legs:{type:'pants',color:'#262119'},shoes:'#C98F2E',props:['hoops']},
 {id:'bodhi',name:'Bodhi',role:'Video. Always has a camera on him.',skin:'#F1C9A5',hair:{style:'cap',color:'#7A4E2D',cap:'#B06A4A'},brows:'#5A3A22',mouth:'grin',freckles:1,
  top:{type:'graphic',color:'#E8E0CF',print:'#B06A4A'},legs:{type:'shorts',color:'#5C5340'},shoes:'#F3F1EC',sole:'#D9D6CF',socks:'#F7F3EA',props:[]},
 {id:'clem',name:'Clem',role:'Emails and buyer care. Answers everyone kindly.',skin:'#E8BD94',hair:{style:'curls',color:'#4A2A1A'},brows:'#3A2014',lash:1,glasses:'cat',mouth:'smile',
  top:{type:'blouse',color:'#F2E3C2'},layer:{type:'cardigan',color:'#B6AFC4'},legs:{type:'skirt',color:'#5C5340'},shoes:'#6E5434',props:['mug']},
 {id:'ines',name:'Ines',role:'Email designer. Makes every email look like you.',skin:'#D9A27A',hair:{style:'pony',color:'#2B1C13'},brows:'#2B1C13',lash:1,mouth:'smile',
  top:{type:'tee',color:'#262119'},jacket:{color:'#C2B59B'},legs:{type:'pants',color:'#E8E0CF'},shoes:'#262119',props:['hoops']},
 {id:'dash',name:'Dash',role:'Pages developer. Builds the sign-up page.',skin:'#F0C9A9',hair:{style:'messy',color:'#C9964F'},brows:'#9A6E3A',mouth:'grin',glasses:'round',
  top:{type:'flannel',color:'#8A4B3C',check:'#5E2E25'},legs:{type:'jeans',color:'#4E6A8C'},shoes:'#F3F1EC',sole:'#D9D6CF',props:[]},
 {id:'lotte',name:'Lotte',role:'Slide builder. Turns outlines into decks.',skin:'#F4D2B8',hair:{style:'long',color:'#D9B27A'},brows:'#B08A55',lash:1,mouth:'smile',
  top:{type:'sweater',color:'#F2D4CF'},legs:{type:'wide',color:'#F7F3EA'},shoes:'#C77E82',props:['earrings']},
 {id:'remy',name:'Remy',role:'Researcher. Reads every comment your buyers leave.',skin:'#B9805A',hair:{style:'short',color:'#1E1A17'},brows:'#1E1A17',mouth:'smile',beard:{color:'#1E1A17',style:'stubble'},
  top:{type:'shirt',color:'#8A9068'},legs:{type:'chinos',color:'#262119'},shoes:'#6E5434',props:['watch']},
 {id:'suki',name:'Suki',role:'Studio manager. Keeps the whole place running.',skin:'#F1D0B0',hair:{style:'bob',color:'#1A1614'},brows:'#1A1614',lash:1,mouth:'smile',
  top:{type:'blouse',color:'#F9F9F7'},legs:{type:'skirt',color:'#C98F2E'},shoes:'#262119',props:['earrings']},
 {id:'otis',name:'Otis',role:'Lighting and sound on every shoot.',skin:'#7A4C33',hair:{style:'buzz',color:'#1A1512'},brows:'#1A1512',mouth:'smile',beard:{color:'#1A1512',style:'full'},
  top:{type:'tee',color:'#5C5340'},layer:{type:'utility',color:'#8A9068'},legs:{type:'cargo',color:'#262119'},shoes:'#262119',sole:'#58513F',props:['headset']}];

const MC={};const M=(c,o={})=>{const k=c+JSON.stringify(o);return MC[k]||(MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:.8,metalness:0,...o}));};
const GC={};const G=(k,f)=>GC[k]||(GC[k]=f());
const shade=(hex,k)=>{const c=new THREE.Color(hex);c.lerp(k<0?new THREE.Color(0,0,0):new THREE.Color(1,1,1),Math.abs(k));return '#'+c.getHexString();};
function mesh(p,g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,typeof m==='string'?M(m):m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;p.add(o);return o;}
const cap=(r,l,s=14)=>G('cap'+r+'_'+l,()=>new THREE.CapsuleGeometry(r,l,6,s));
const sph=(r,ws=20,hs=14)=>G('s'+r+'_'+ws,()=>new THREE.SphereGeometry(r,ws,hs));
function ctex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}

// one face texture per person (Thea, 3 Dec: the iPad reloaded the page when it ran out of memory). The five expressions
// differ only around the eyes, brows and mouth, inside FX..FX+FW, FY..FY+FH (checked pixel for pixel against the five
// full faces: scratchpad/plan-map/facecheck.js). So each head keeps ONE 1024x512 texture, painted open, and a change of
// expression copies that expression's small patch into it: the same pixels as five separate textures, at about a fifth of
// the memory (five textures and five canvases per person were 2.8 MB of graphics memory and 2 MB of page memory each).
const FX=160,FY=192,FW=192,FH=224,FACES=['open','blink','talk','smile','laugh'];
function faceSet(s){const tex=faceTex(s,'open'),P={};
 FACES.forEach(st=>{const cv=st==='open'?tex.image:faceTex(s,st).image;const d=cv.getContext('2d').getImageData(FX,FY,FW,FH).data;
  const t=new THREE.DataTexture(new Uint8Array(d.buffer,d.byteOffset,d.byteLength),FW,FH);P[st]=t;});
 return {tex,P,now:'open'};}
const FPOS=new THREE.Vector2(FX,512-FY-FH);
function setFace(F,st){if(F.now===st||!F.P[st])return;const R=window.__kit&&window.__kit.R;if(!R)return;F.now=st;R.copyTextureToTexture(FPOS,F.P[st],F.tex);}
export {faceTex,faceSet,setFace,FX,FY,FW,FH};

/* ---------- head: an oval with a jaw; skin and hair share one deform, so hair always sits on the head ---------- */
const HR=.36;
function deform(v,k=1){const y=v.y/HR;v.y*=1.1;if(y<0){const t=Math.pow(-y,1.5);v.x*=1-.2*t;v.z*=1-.12*t;}v.z*=.94;v.multiplyScalar(k);return v;}
function headGeo(k=1,thetaStart=0,thetaLen=Math.PI,phiStart=0,phiLen=Math.PI*2,ws=48,hs=32){const g=new THREE.SphereGeometry(HR,ws,hs,phiStart,phiLen,thetaStart,thetaLen);const p=g.attributes.position,v=new THREE.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);deform(v,k);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;}
// the face is painted into the head's own texture. Sphere UV: u=0.25 faces +z.
function faceTex(s,state){return ctex(1024,512,(c,W,H)=>{c.fillStyle=s.skin;c.fillRect(0,0,W,H);
 let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.08)');g.addColorStop(.55,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(120,70,40,.14)');c.fillStyle=g;c.fillRect(0,0,W,H);
 const cx=W*.25,u=W/360,ey=H*.53,ex=17*u;
 [-1,1].forEach(k=>{const r=c.createRadialGradient(cx+k*25*u,H*.63,1,cx+k*25*u,H*.63,9*u);r.addColorStop(0,'rgba(232,120,120,.5)');r.addColorStop(1,'rgba(232,120,120,0)');c.fillStyle=r;c.fillRect(cx+k*25*u-10*u,H*.63-24,20*u,48);});
 if(s.freckles){c.fillStyle='rgba(140,85,55,.5)';[[-29,.6],[-24,.62],[-27,.65],[29,.6],[24,.62],[27,.65]].forEach(([a,b])=>{c.beginPath();c.arc(cx+a*u,H*b,2.2,0,7);c.fill();});}
 if(s.age){c.strokeStyle='rgba(150,95,65,.35)';c.lineWidth=2;[-1,1].forEach(k=>{c.beginPath();c.moveTo(cx+k*(ex+11*u),ey-4);c.lineTo(cx+k*(ex+14*u),ey-9);c.moveTo(cx+k*(ex+11*u),ey+3);c.lineTo(cx+k*(ex+14*u),ey+6);c.stroke();});
  c.beginPath();c.moveTo(cx-9*u,H*.36);c.quadraticCurveTo(cx,H*.345,cx+9*u,H*.36);c.stroke();}
 [-1,1].forEach(k=>{const x=cx+k*ex;
  if(state==='blink'||state==='laugh'){c.strokeStyle='#2A211A';c.lineWidth=5;c.lineCap='round';c.beginPath();if(state==='laugh'){c.moveTo(x-7*u,ey+5);c.quadraticCurveTo(x,ey-14,x+7*u,ey+5);}else{c.moveTo(x-7*u,ey+3);c.quadraticCurveTo(x,ey+11,x+7*u,ey+3);}c.stroke();return;}
  const E=1.45;c.fillStyle='#fff';c.beginPath();c.ellipse(x,ey,5.4*u*E,13*E,0,0,7);c.fill();
  c.fillStyle='#2E241C';c.beginPath();c.ellipse(x+k*-.3*u,ey+1,4.1*u*E,12.5*E,0,0,7);c.fill();
  c.fillStyle='#4A3A2E';c.beginPath();c.ellipse(x+k*-.3*u,ey+6,2.8*u*E,6*E,0,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.ellipse(x-2.2*u,ey-7,2.2*u,6,0,0,7);c.fill();c.beginPath();c.arc(x+2*u,ey+9,3,0,7);c.fill();
  c.strokeStyle='#2A211A';c.lineWidth=s.lash?6:4;c.lineCap='round';c.beginPath();c.moveTo(x-8.2*u,ey-4);c.quadraticCurveTo(x,ey-25,x+8.2*u,ey-4);c.stroke();
  if(s.lash){c.beginPath();c.moveTo(x+k*7.4*u,ey-9);c.lineTo(x+k*10.6*u,ey-17);c.stroke();}});
 c.strokeStyle=s.brows;c.lineWidth=s.hair.style==='bald'?9:7;c.lineCap='round';[-1,1].forEach(k=>{const up=(state==='laugh'||state==='talk')?-4:0,sm=s.mouth==='smirk'&&k>0?-5:0;c.beginPath();c.moveTo(cx+k*9*u,ey-34+up+sm);c.quadraticCurveTo(cx+k*17*u,ey-41+up+sm,cx+k*26*u,ey-34+up+sm);c.stroke();});
 c.strokeStyle=shade(s.skin,-.28);c.lineWidth=3.5;c.beginPath();c.moveTo(cx+.6*u,ey+12);c.quadraticCurveTo(cx-2.8*u,ey+24,cx+1.2*u,ey+27);c.stroke();
 const my=H*.705;c.lineCap='round';c.lineJoin='round';
 if(state==='talk'){c.fillStyle='#7A2E2A';c.beginPath();c.ellipse(cx,my,4.2*u,9,0,0,7);c.fill();c.fillStyle='#E88A8A';c.beginPath();c.ellipse(cx,my+4,2.4*u,3,0,0,7);c.fill();}
 else if(state==='laugh'){c.fillStyle='#7A2E2A';c.beginPath();c.moveTo(cx-6.5*u,my-5);c.quadraticCurveTo(cx,my+22,cx+6.5*u,my-5);c.closePath();c.fill();c.fillStyle='#fff';c.fillRect(cx-5*u,my-5,10*u,4);c.fillStyle='#E88A8A';c.beginPath();c.ellipse(cx,my+8,3*u,4,0,0,7);c.fill();}
 else if(state==='smile'||s.mouth==='grin'){c.fillStyle='#fff';c.strokeStyle='#6A3A2A';c.lineWidth=3.5;c.beginPath();c.moveTo(cx-6*u,my-4);c.quadraticCurveTo(cx,my+13,cx+6*u,my-4);c.closePath();c.fill();c.stroke();}
 else if(s.mouth==='cat'){c.strokeStyle='#6A3A2A';c.lineWidth=4;c.beginPath();c.moveTo(cx-5*u,my-2);c.quadraticCurveTo(cx-2.5*u,my+6,cx,my);c.quadraticCurveTo(cx+2.5*u,my+6,cx+5*u,my-2);c.stroke();}
 else if(s.mouth==='smirk'){c.strokeStyle='#6A3A2A';c.lineWidth=4;c.beginPath();c.moveTo(cx-4*u,my);c.quadraticCurveTo(cx+2*u,my+6,cx+6*u,my-5);c.stroke();}
 else{c.strokeStyle='#6A3A2A';c.lineWidth=4;c.beginPath();c.moveTo(cx-4.5*u,my-1);c.quadraticCurveTo(cx,my+8,cx+4.5*u,my-1);c.stroke();}
 if(s.beard){const bc=s.beard.color,st=s.beard.style;c.fillStyle=st==='stubble'?'rgba(30,26,23,.07)':bc;
  // jaw and chin, leaving the lips clear
  if(st!=='tache'){c.beginPath();c.moveTo(cx-34*u,H*.6);c.quadraticCurveTo(cx-30*u,H*.86,cx,H*(st==='trim'?.9:.93));c.quadraticCurveTo(cx+30*u,H*.86,cx+34*u,H*.6);c.lineTo(cx+(st==='trim'?20:24)*u,H*.6);c.quadraticCurveTo(cx+10*u,H*.66,cx+8*u,H*.73);c.quadraticCurveTo(cx,H*.77,cx-8*u,H*.73);c.quadraticCurveTo(cx-10*u,H*.66,cx-(st==='trim'?20:24)*u,H*.6);c.closePath();c.fill();}
  // moustache
  if(st!=='stubble'){const tw=st==='tache'?13:9;c.beginPath();c.moveTo(cx-tw*u,H*.695);c.quadraticCurveTo(cx-6*u,H*.64,cx,H*.666);c.quadraticCurveTo(cx+6*u,H*.64,cx+tw*u,H*.695);c.quadraticCurveTo(cx+4*u,H*.708,cx,H*.69);c.quadraticCurveTo(cx-4*u,H*.708,cx-tw*u,H*.695);c.fill();}
  // redraw the mouth over the beard
  c.strokeStyle='#6A3A2A';c.lineWidth=4;c.lineCap='round';if(state!=='talk'&&state!=='laugh'){c.beginPath();c.moveTo(cx-4*u,H*.712);c.quadraticCurveTo(cx,H*.74,cx+4*u,H*.712);c.stroke();}}});}

/* ---------- clothes ---------- */
function torsoTex(s){const t=s.top;return ctex(512,256,(c,W,H)=>{c.fillStyle=t.color;c.fillRect(0,0,W,H);const cx=W*.5;
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(255,255,255,.1)');g.addColorStop(1,'rgba(0,0,0,.1)');c.fillStyle=g;c.fillRect(0,0,W,H);
 if(t.type==='stripe'){c.fillStyle=t.stripe;for(let y=22;y<H;y+=26)c.fillRect(0,y,W,9);}
 if(t.type==='flannel'){c.globalAlpha=.55;c.fillStyle=t.check;for(let x=0;x<W;x+=40)c.fillRect(x,0,14,H);for(let y=0;y<H;y+=40)c.fillRect(0,y,W,14);c.globalAlpha=.25;c.fillStyle='#F2E3C2';for(let x=20;x<W;x+=40)c.fillRect(x,0,3,H);c.globalAlpha=1;}
 if(t.type==='sweater'){c.fillStyle=shade(t.color,-.08);for(let x=0;x<W;x+=8)c.fillRect(x,0,3,H);c.fillStyle=shade(t.color,-.12);c.fillRect(0,H-22,W,22);}
 if(t.type==='hoodie'){c.fillStyle=shade(t.color,-.1);c.fillRect(0,H-20,W,20);c.beginPath();c.roundRect(cx-60,140,120,62,16);c.fill();c.strokeStyle=t.string;c.lineWidth=6;c.lineCap='round';[-1,1].forEach(k=>{c.beginPath();c.moveTo(cx+k*16,14);c.lineTo(cx+k*19,96);c.stroke();});}
 if(t.type==='graphic'){c.fillStyle=t.print;c.beginPath();c.arc(cx,100,32,0,7);c.fill();c.fillStyle=t.color;c.beginPath();c.arc(cx,100,15,0,7);c.fill();c.fillStyle=t.print;c.fillRect(cx-40,146,80,10);}
 if(t.type==='shirt'||t.type==='blouse'){c.fillStyle='rgba(0,0,0,.08)';c.fillRect(cx-1.5,30,3,H);for(let y=56;y<H;y+=38){c.fillStyle=shade(t.color,-.2);c.beginPath();c.arc(cx+9,y,4,0,7);c.fill();}}
 if(t.tie){c.fillStyle=t.tie;c.beginPath();c.moveTo(cx-10,20);c.lineTo(cx+10,20);c.lineTo(cx+15,150);c.lineTo(cx,170);c.lineTo(cx-15,150);c.closePath();c.fill();c.fillStyle=shade(t.tie,-.2);c.fillRect(cx-10,18,20,13);c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=4;for(let y=40;y<160;y+=18){c.beginPath();c.moveTo(cx-12,y);c.lineTo(cx+12,y+10);c.stroke();}}
 if(t.type==='tee'){c.fillStyle=shade(t.color,-.1);c.beginPath();c.ellipse(cx,0,46,18,0,0,7);c.fill();}
 if(s.legs.type==='overalls'){const o=s.legs.color;c.fillStyle=o;c.beginPath();c.roundRect(cx-62,112,124,150,14);c.fill();c.fillStyle=shade(o,-.12);c.beginPath();c.roundRect(cx-28,140,56,40,6);c.fill();
  [-1,1].forEach(k=>{c.fillStyle=o;c.fillRect(cx+k*48-9,0,18,118);c.fillStyle='#E8E0CF';c.beginPath();c.arc(cx+k*48,120,7,0,7);c.fill();});c.fillStyle=o;c.fillRect(2,0,18,120);c.fillRect(W-20,0,18,120);}
 if((s.props||[]).includes('lanyard')){c.strokeStyle='#C98F2E';c.lineWidth=6;c.beginPath();c.moveTo(cx-40,0);c.lineTo(cx,110);c.lineTo(cx+40,0);c.stroke();c.fillStyle='#fff';c.fillRect(cx-20,106,40,50);c.fillStyle='#8A9068';c.fillRect(cx-14,114,28,11);}});}

/* ---------- body ---------- */
const TORSO=[[0,-.02],[.21,-.02],[.235,.08],[.225,.2],[.245,.34],[.27,.46],[.265,.54],[.21,.6],[.1,.635],[0,.64]].map(([r,y])=>new THREE.Vector2(r,y));
export function makePerson(s){
 const root=new THREE.Group();root.userData.spec=s;const B=s.build||1;
 const body=new THREE.Group();root.add(body);
 const pelvis=new THREE.Group();pelvis.position.y=.86;body.add(pelvis);
 const skin=M(s.skin,{roughness:.7}),skinD=M(shade(s.skin,-.1),{roughness:.7});
 const L=s.legs,top=s.top,layer=s.layer,jk=s.jacket;
 const sleeveCol=jk?jk.color:(layer&&!['vest','utility'].includes(layer.type)?layer.color:top.color);
 const long=!!jk||(layer&&!['vest','utility'].includes(layer.type))||['shirt','sweater','hoodie','blouse','flannel'].includes(top.type);
 const legs=[];
 [-1,1].forEach(k=>{const hip=new THREE.Group();hip.position.set(k*.12,-.02,0);pelvis.add(hip);
  const thighCol=L.type==='skirt'?s.skin:L.color,shinCol=['shorts','skirt'].includes(L.type)?s.skin:L.color;
  mesh(hip,sph(.1),thighCol);mesh(hip,cap(.098,.25),thighCol,0,-.2,0);
  if(L.type==='shorts')mesh(hip,G('cuff',()=>new THREE.CylinderGeometry(.118,.122,.08,16)),L.color,0,-.33,0);
  if(L.type==='cargo')mesh(hip,G('pocket',()=>new RoundedBoxGeometry(.06,.12,.16,2,.02)),shade(L.color,-.1),k*.1,-.24,0);
  const knee=new THREE.Group();knee.position.y=-.42;hip.add(knee);mesh(knee,sph(.088),shinCol);
  mesh(knee,L.type==='wide'?G('wide',()=>new THREE.CylinderGeometry(.1,.14,.36,16)):cap(.084,.22),shinCol,0,-.19,0);
  if(L.type==='jeans')mesh(knee,G('jcuff',()=>new THREE.CylinderGeometry(.092,.094,.05,16)),shade(L.color,.25),0,-.33,0);
  const ankle=new THREE.Group();ankle.position.y=-.38;knee.add(ankle);
  if(s.socks)mesh(ankle,G('sock',()=>new THREE.CylinderGeometry(.07,.07,.08,14)),s.socks,0,.04,0);
  const shoe=mesh(ankle,sph(.1,20,14),s.shoes,0,-.015,.05);shoe.scale.set(.95,.62,1.55);
  if(s.sole){const so=mesh(ankle,sph(.1,20,10),s.sole,0,-.045,.05);so.scale.set(1,.3,1.6);}
  legs.push({hip,knee,ankle});});
 if(L.type==='skirt')mesh(pelvis,G('skirt',()=>new THREE.CylinderGeometry(.24,.34,.42,24)),L.color,0,-.14,0);
 else mesh(pelvis,G('seat',()=>new THREE.SphereGeometry(.25,22,14,0,Math.PI*2,Math.PI*.42,Math.PI*.58)),L.color,0,.05,0);
 const torso=new THREE.Group();pelvis.add(torso);
 const tb=mesh(torso,G('torso',()=>{const g=new THREE.LatheGeometry(TORSO,32);g.rotateY(Math.PI);return g;}),new THREE.MeshStandardMaterial({map:torsoTex(s),roughness:.85}));tb.scale.set(B,1,B*.82);
 if(layer){const shell=new THREE.LatheGeometry(TORSO.slice(1,9).map(v=>new THREE.Vector2(v.x*1.07+.006,v.y)),32,.32,Math.PI*2-.64);
  const sm=mesh(torso,shell,M(layer.color,{side:THREE.DoubleSide,roughness:layer.puffer?.45:.85}));sm.scale.set(B,1,B*.82);
  if(layer.puffer)for(let i=0;i<4;i++){const r=mesh(torso,G('puff'+i,()=>new THREE.TorusGeometry(.262+i*.006,.012,6,32)),shade(layer.color,-.12),0,.14+i*.12,0);r.rotation.x=Math.PI/2;r.scale.set(B,B*.82,1);}
  if(layer.type==='cardigan')for(let i=0;i<4;i++)mesh(torso,sph(.016,8,6),shade(layer.color,-.35),-.06,.12+i*.1,.2);
  if(layer.type==='vest'&&!layer.puffer)for(let i=0;i<3;i++)mesh(torso,sph(.014,8,6),'#C9B98E',-.03,.18+i*.08,.205);
  if(layer.type==='utility')[-1,1].forEach(k=>mesh(torso,G('upk',()=>new RoundedBoxGeometry(.11,.1,.03,2,.01)),shade(layer.color,-.1),k*.11,.32,.205));}
 if(jk){const shell=new THREE.LatheGeometry(TORSO.slice(1,9).map(v=>new THREE.Vector2(v.x*1.12+.01,v.y)),32,.42,Math.PI*2-.84);
  const jm=mesh(torso,shell,M(jk.color,{side:THREE.DoubleSide,roughness:.85}));jm.scale.set(B,1,B*.82);
  [-1,1].forEach(k=>{const lp=mesh(torso,G('lapel',()=>new RoundedBoxGeometry(.075,.22,.02,2,.008)),shade(jk.color,-.1),k*.075,.45,.205*B);lp.rotation.set(-.15,k*.3,k*.32);});
  if(jk.pocket)mesh(torso,G('psq',()=>new THREE.BoxGeometry(.06,.03,.02)),jk.pocket,.14,.44,.2*B);}
 if(['shirt','blouse','flannel'].includes(top.type))[-1,1].forEach(k=>{const cl=mesh(torso,G('collar',()=>new RoundedBoxGeometry(.09,.06,.018,2,.006)),top.type==='flannel'?shade(top.color,-.05):'#FBFAF7',k*.05,.6,.07);cl.rotation.set(-.6,k*.5,k*.55);});
 if(top.type==='hoodie'){const h=mesh(torso,G('hood',()=>new THREE.TorusGeometry(.15,.06,10,24)),shade(top.color,-.06),0,.6,-.05);h.rotation.x=Math.PI/2-.4;}
 mesh(torso,G('neck',()=>new THREE.CylinderGeometry(.075,.085,.16,14)),skinD,0,.68,0);
 // arms on their own shoulders, outside the torso with a gap
 const arms=[];
 [-1,1].forEach(k=>{const sh=new THREE.Group();sh.position.set(k*(.27*B+.065),.5,0);sh.rotation.z=k*.1;torso.add(sh);
  mesh(sh,sph(.075),sleeveCol);mesh(sh,cap(.07,.2),sleeveCol,0,-.15,0);
  const el=new THREE.Group();el.position.y=-.32;sh.add(el);
  const fore=long?sleeveCol:s.skin;mesh(el,sph(.064),fore);mesh(el,cap(.06,.18),fore,0,-.14,0);
  if(!long)mesh(sh,G('scuff',()=>new THREE.CylinderGeometry(.078,.078,.05,14)),top.color,0,-.22,0);
  else mesh(el,G('cuff2',()=>new THREE.CylinderGeometry(.065,.065,.04,14)),shade(sleeveCol,-.1),0,-.25,0);
  const wr=new THREE.Group();wr.position.y=-.29;el.add(wr);
  const hand=mesh(wr,sph(.07,16,12),skin,0,-.055,0);hand.scale.set(.82,1.05,.62);mesh(wr,sph(.032,10,8),skin,k*-.05,-.03,.03);
  arms.push({sh,el,wr});});
 const head=new THREE.Group();head.position.y=1.02;torso.add(head);
 const faces=faceSet(s);
 const headMat=new THREE.MeshStandardMaterial({map:faces.tex,roughness:.62});
 mesh(head,G('head',()=>headGeo()),headMat);
 [-1,1].forEach(k=>{const e=mesh(head,sph(.075),skin,k*.345,-.01,-.02);e.scale.set(.45,1,.75);});
 hair(head,s);
 if(s.glasses){const col=s.glasses==='tortoise'?'#6B4528':s.glasses==='round'?'#262119':'#6E2E3A';[-1,1].forEach(k=>{const r=mesh(head,G('lens'+s.glasses,()=>new THREE.TorusGeometry(s.glasses==='round'?.075:.08,.012,8,28)),col,k*.12,.03,.335);if(s.glasses==='cat'){r.scale.set(1.15,.8,1);r.rotation.z=k*-.2;}if(s.glasses==='tortoise')r.scale.set(1.1,.82,1);
   const gl=new THREE.Mesh(G('glass',()=>new THREE.CircleGeometry(.07,24)),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.16}));gl.position.set(k*.12,.03,.34);head.add(gl);
   const arm=mesh(head,G('garm',()=>new THREE.BoxGeometry(.012,.012,.3)),col,k*.2,.04,.2);arm.rotation.y=k*.08;});
  mesh(head,G('bridge',()=>new THREE.BoxGeometry(.07,.012,.012)),col,0,.05,.35);}
 const P=s.props||[];
 if(P.includes('earrings'))[-1,1].forEach(k=>mesh(head,sph(.025,10,8),'#C98F2E',k*.35,-.1,.0));
 if(P.includes('hoops'))[-1,1].forEach(k=>{const h=mesh(head,G('hoop',()=>new THREE.TorusGeometry(.04,.008,8,20)),'#C98F2E',k*.35,-.13,0);h.rotation.y=Math.PI/2;});
 if(P.includes('airpod'))mesh(head,sph(.024,10,8),'#fff',.36,-.03,.04);
 if(P.includes('headphones')){const hp=mesh(torso,G('hp',()=>new THREE.TorusGeometry(.14,.022,8,28,Math.PI)),'#262119',0,.62,.04);hp.rotation.x=Math.PI/2+.4;hp.rotation.z=Math.PI;[-1,1].forEach(k=>{const c=mesh(torso,G('hpc',()=>new THREE.CylinderGeometry(.05,.05,.04,16)),'#F7F3EA',k*.135,.6,.08);c.rotation.z=Math.PI/2;});}
 if(P.includes('headset')){const a=mesh(head,G('hs',()=>new THREE.TorusGeometry(.4,.02,8,30,Math.PI)),'#262119',0,.05,0);a.rotation.y=Math.PI/2;const cu=mesh(head,G('hsc',()=>new THREE.CylinderGeometry(.08,.08,.05,16)),'#262119',.39,-.02,0);cu.rotation.z=Math.PI/2;
  const mic=mesh(head,G('mic',()=>new THREE.CylinderGeometry(.01,.01,.26,6)),'#262119',.34,-.17,.15);mic.rotation.set(.5,0,-.4);}
 if(P.includes('mug')){const mg=new THREE.Group();mg.position.set(-.02,-.09,.07);arms[1].wr.add(mg);mesh(mg,G('mug',()=>new THREE.CylinderGeometry(.05,.046,.11,16)),'#F9F9F7');mesh(mg,G('mugh',()=>new THREE.TorusGeometry(.032,.01,8,16)),'#F9F9F7',.055,0,0);mesh(mg,G('mugb',()=>new THREE.CylinderGeometry(.052,.052,.03,16)),'#C77E82',0,.02,0);root.userData.mug=mg;}
 if(P.includes('briefcase')){const bc=new THREE.Group();bc.position.set(0,-.2,0);arms[0].wr.add(bc);mesh(bc,G('bcase',()=>new RoundedBoxGeometry(.32,.24,.08,2,.02)),'#5A3A24');mesh(bc,G('bch',()=>new THREE.TorusGeometry(.05,.012,6,16,Math.PI)),'#3A2418',0,.13,0);mesh(bc,G('bcl',()=>new THREE.BoxGeometry(.05,.03,.09)),'#C9A86A',0,.08,0);root.userData.case=bc;}
 if(P.includes('watch')){const w=mesh(arms[0].el,G('watch',()=>new THREE.TorusGeometry(.062,.018,8,18)),'#262119',0,-.24,0);w.rotation.x=Math.PI/2;}
 const bt=ctex(64,64,c=>{const g=c.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(40,28,48,.5)');g.addColorStop(1,'rgba(40,28,48,0)');c.fillStyle=g;c.fillRect(0,0,64,64);});
 const shd=new THREE.Mesh(G('pshadow',()=>new THREE.PlaneGeometry(.9,.75)),new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false}));shd.rotation.x=-Math.PI/2;shd.position.y=.012;shd.renderOrder=1;root.add(shd);
 root.userData.shadow=shd;root.userData.rig={body,pelvis,torso,head,arms,legs};root.userData.faces=faces;root.userData.headMat=headMat;root.userData.t0=Math.random()*10;
 // performance: each joint's pieces become a few meshes (one per material); people cast no real shadow (a soft blob, like AC)
 {const joints=[body,pelvis,torso,head,...arms.flatMap(a=>[a.sh,a.el,a.wr]),...legs.flatMap(l=>[l.hip,l.knee,l.ankle])].filter(Boolean);
  for(const j of joints){const others=new Set(joints.filter(x=>x!==j));others.add(shd);bake(j,{keep:others,minCaster:99});}
  root.traverse(o=>{if(o.isMesh)o.castShadow=false;});}
 return root;}

/* ---------- hair: solid volumes that sit on the head (a slightly bigger head shape, shifted up and back, so the
   hairline is where it meets the forehead), plus fringe pieces. Smooth colour with one soft sheen, like Mii hair. ---------- */
const HT={};function hairMat(c){if(HT[c])return HT[c];const t=ctex(256,256,(x,W,H)=>{x.fillStyle=c;x.fillRect(0,0,W,H);
 const g=x.createLinearGradient(0,0,0,H);g.addColorStop(.1,'rgba(255,255,255,0)');g.addColorStop(.22,'rgba(255,255,255,.16)');g.addColorStop(.32,'rgba(255,255,255,0)');g.addColorStop(.85,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.12)');x.fillStyle=g;x.fillRect(0,0,W,H);});
 return HT[c]=new THREE.MeshStandardMaterial({map:t,roughness:.42});}
function hair(head,s){const H=s.hair,m=hairMat(H.color);
 const blob=(k,dy,dz,sx=1,sy=1,sz=1)=>{const o=mesh(head,G(`hb${k}`,()=>headGeo(k,0,Math.PI,0,Math.PI*2,48,32)),m,0,dy,-dz);o.scale.set(sx,sy,sz);return o;};
 const lump=(r,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{const o=mesh(head,G('hl'+r,()=>new THREE.SphereGeometry(r,24,16)),m,x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);return o;};
 const P=s.props||[];
 if(H.style==='bald'){lump(.16,-.3,.02,-.08,.55,.95,1.3);lump(.16,.3,.02,-.08,.55,.95,1.3);lump(.2,0,-.02,-.27,1.6,.75,.55);}
 else if(H.style==='cap'){const cp=mesh(head,G('bcap',()=>headGeo(1.08,0,Math.PI*.46)),H.cap);cp.position.y=.02;cp.rotation.x=-.08;const br=mesh(head,G('brim',()=>new THREE.CylinderGeometry(.25,.27,.035,28,1,false,-Math.PI/2,Math.PI)),H.cap,0,.25,.27);br.rotation.x=.06;
  mesh(head,sph(.03,10,8),'#C98F2E',0,.45,.02);lump(.14,-.3,-.02,-.12,.5,.8,1.2);lump(.14,.3,-.02,-.12,.5,.8,1.2);lump(.2,0,-.05,-.27,1.6,.7,.55);}
 else if(H.style==='buzz'){blob(1.03,.035,.05);}
 else if(H.style==='short'){blob(1.075,.06,.075);}
 else if(H.style==='slick'){blob(1.075,.07,.07);lump(.2,.03,.34,.12,1.25,.62,1.35,-.35,0,-.15);}
 else if(H.style==='messy'){blob(1.08,.06,.075);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;lump(.1,Math.cos(a)*.17,.37,Math.sin(a)*.15+.03,1,.75,1,Math.sin(a)*.6,0,-Math.cos(a)*.6);}lump(.12,.08,.3,.24,1.4,.55,.7,-.5,0,-.3);}
 else if(H.style==='curly'){blob(1.07,.05,.07);for(let i=0;i<16;i++){const a=i/16*Math.PI*2;lump(.095,Math.cos(a)*.33,.24+Math.sin(i*1.7)*.05,Math.sin(a)*.3-.05);}for(let i=0;i<7;i++)lump(.095,-.24+i*.08,.36,.12+Math.sin(i*1.3)*.05);}
 else if(H.style==='bun'){blob(1.07,.055,.08);lump(.15,0,.4,-.2);}
 else if(H.style==='pony'){blob(1.07,.055,.08);const pt=mesh(head,cap(.075,.3),m,0,.0,-.44);pt.rotation.x=.45;lump(.05,0,.2,-.37);}
 else if(H.style==='bob'){blob(1.1,.05,.12);blob(1.1,-.13,.18,1.05,1,.92);const fr=mesh(head,G('bobfr',()=>new RoundedBoxGeometry(.6,.1,.16,4,.05)),m,0,.27,.25);fr.rotation.x=-.42;}
 else if(H.style==='long'){blob(1.1,.05,.12);mesh(head,G('longb',()=>new RoundedBoxGeometry(.7,.78,.2,5,.09)),m,0,-.42,-.18);
  blob(1.1,-.22,.2,1.04,1.15,.9);}
 else if(H.style==='curls'){blob(1.08,.04,.08);for(let i=0;i<22;i++){const a=i/22*Math.PI*2,y=-.1+(i%3)*.15;if(Math.sin(a)>.45&&y<.18)continue;lump(.115,Math.cos(a)*.37,y,Math.sin(a)*.35-.05);}for(let i=0;i<5;i++)lump(.105,-.22+i*.11,.34,.2);}
 if(P.includes('beret')){const b=mesh(head,sph(.36,24,12),'#262119',-.06,.4,-.03);b.scale.set(1.14,.3,1.08);b.rotation.z=.22;mesh(head,sph(.03,8,6),'#262119',-.09,.51,-.03);}
 if(P.includes('beanie')){const b=mesh(head,G('bean',()=>headGeo(1.12,0,Math.PI*.44)),'#C98F2E');b.rotation.x=-.1;b.position.y=.02;const band=mesh(head,G('beanb',()=>new THREE.TorusGeometry(.375,.055,10,32)),shade('#C98F2E',-.08),0,.21,-.02);band.rotation.x=Math.PI/2-.1;band.scale.set(1,.94,1);}}

/* ---------- motion ---------- */
// modes: idle walk type sit listen talk wave laugh point drink write film think clap
export function pose(p,t,mode='idle',o={}){const r=p.userData.rig,T=t+p.userData.t0;const {body,pelvis,torso,head,arms,legs}=r;
 legs.forEach(l=>{l.hip.rotation.set(0,0,0);l.knee.rotation.set(0,0,0);l.ankle.rotation.set(0,0,0);});
 arms.forEach((a,i)=>{a.sh.rotation.set(0,0,i?-.1:.1);a.el.rotation.set(0,0,0);a.wr.rotation.set(0,0,0);});
 body.position.y=0;torso.rotation.set(0,0,0);head.rotation.set(0,0,0);pelvis.position.y=.86;
 let face='open';
 const seated=o.seat||(['type','sit'].includes(mode)&&!o.stand);
 if(seated){pelvis.position.y=o.seatH??.6;legs.forEach(l=>{l.hip.rotation.x=-1.5;l.knee.rotation.x=1.45;});}
 if(mode==='walk'){const w=T*7,s=Math.sin(w);legs[0].hip.rotation.x=s*.5;legs[1].hip.rotation.x=-s*.5;legs[0].knee.rotation.x=Math.max(0,-Math.cos(w))*.8;legs[1].knee.rotation.x=Math.max(0,Math.cos(w))*.8;
  arms[0].sh.rotation.x=-s*.5;arms[1].sh.rotation.x=s*.5;arms.forEach(a=>a.el.rotation.x=-.35);body.position.y=Math.abs(Math.cos(w))*.045;torso.rotation.y=s*.06;head.rotation.y=-s*.05;torso.rotation.x=.04;
  if(p.userData.mug){arms[1].sh.rotation.x=-.3;arms[1].el.rotation.x=-1.1;}}
 else if(mode==='type'){arms.forEach((a,i)=>{a.sh.rotation.x=-.85;a.sh.rotation.z=i?-.08:.08;a.el.rotation.x=-.7;a.wr.rotation.x=Math.sin(T*14+i*2)*.14;});head.rotation.x=.08+Math.sin(T*.6)*.04;torso.rotation.x=.06;}
 else if(mode==='sit'||mode==='listen'){arms.forEach(a=>{a.sh.rotation.x=-.35;a.el.rotation.x=-.55;});head.rotation.z=Math.sin(T*.8)*.05;if(mode==='listen'){head.rotation.x=Math.max(0,Math.sin(T*2.4))*.12;face=Math.sin(T*.7)>.6?'smile':'open';}}
 else if(mode==='talk'){arms[1].sh.rotation.x=-.45;arms[1].el.rotation.x=-1.05+Math.sin(T*3)*.25;arms[1].sh.rotation.z=-.25;arms[0].el.rotation.x=-.2+Math.sin(T*2.2+1)*.15;head.rotation.y=Math.sin(T*1.3)*.14;head.rotation.x=Math.sin(T*5)*.03;face=Math.sin(T*11)>0?'talk':'open';}
 else if(mode==='wave'){arms[1].sh.rotation.z=-2.6;arms[1].el.rotation.z=Math.sin(T*7)*.4-.15;head.rotation.z=.08;face='smile';}
 else if(mode==='laugh'){const b=Math.abs(Math.sin(T*9));torso.rotation.x=-.1-b*.05;head.rotation.x=-.16-b*.08;arms.forEach((a,i)=>{a.sh.rotation.x=-.5;a.el.rotation.x=-1.2;a.sh.rotation.z=i?-.35:.35;});body.position.y=seated?0:b*.025;face='laugh';}
 else if(mode==='point'){arms[1].sh.rotation.x=-1.25;arms[1].sh.rotation.z=-.15;arms[1].el.rotation.x=-.1;head.rotation.y=-.1;face=Math.sin(T*9)>0?'talk':'open';}
 else if(mode==='drink'){const k=(Math.sin(T*.9)+1)/2;arms[1].sh.rotation.x=-.35-k*.55;arms[1].el.rotation.x=-1.3-k*.5;head.rotation.x=-k*.18;face=k>.7?'blink':'open';}
 else if(mode==='write'){arms[1].sh.rotation.x=-1.6+Math.sin(T*3)*.12;arms[1].sh.rotation.z=-.2+Math.sin(T*2)*.12;arms[1].el.rotation.x=-.4;head.rotation.x=-.08;}
 else if(mode==='film'){arms.forEach((a,i)=>{a.sh.rotation.x=-1.0;a.sh.rotation.z=i?-.35:.35;a.el.rotation.x=-1.0;});head.rotation.x=.05;}
 else if(mode==='think'){arms[1].sh.rotation.x=-.6;arms[1].el.rotation.x=-2.2;arms[1].sh.rotation.z=-.1;head.rotation.z=.12;head.rotation.x=.05;}
 else if(mode==='clap'){const c=Math.abs(Math.sin(T*10));arms.forEach((a,i)=>{a.sh.rotation.x=-.9;a.sh.rotation.z=(i?-1:1)*(.55-c*.35);a.el.rotation.x=-.6;});face='smile';}
 else{torso.rotation.z=Math.sin(T*1.4)*.02;head.rotation.z=Math.sin(T*.9)*.06;head.rotation.y=Math.sin(T*.5)*.15;arms[0].el.rotation.x=-.1;arms[1].el.rotation.x=-.15;
  if(p.userData.mug){arms[1].sh.rotation.x=-.3;arms[1].el.rotation.x=-1.1;}}
 if(o.look)head.rotation.y+=o.look;
 if(face!=='laugh'&&face!=='blink'&&(T%4.2)<.13)face='blink';
 if(o.face)face=o.face;
 setFace(p.userData.faces,face);}
