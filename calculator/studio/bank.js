// The Results bank: where the money lands after the cart closes. Open at the front like a dollhouse.
// From Thea's refs (inspo/bank/REFS.md): white granite with giant fluted columns and a dark fascia in gold letters, bronze
// lamp standards with clusters of white globes, a bronze grid door glowing gold, a corner clock tower with a copper dome,
// a glass dome over a rotunda; inside a mahogany banking hall with marble teller cages and a wall clock, a rotunda with
// green marble columns, a compass-star floor and a hanging two-faced clock, a vault with a round steel door and a wall of
// safe-deposit boxes, a results room with a split-flap departures board, a trading post and clocks, and a manager's lounge
// (coffered ceiling, crystal chandelier, lit bookcases, a green velvet sofa, red velvet chairs, a floral carpet).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {rnd,canvas,woodTex,plasterTex,mat,geo,rbox,add,box} from './kit.js?v=1203014553';
import * as PL from './plants.js?v=1203014553';
import {tx,screenMat,chair,rug,pendant,BLACK,SCR} from './building.js?v=1203014553';
import {cityWindow,bookStack,framed,hangingPlant,officeChair,macbook} from './planning_in.js?v=1203014553';

export const W=30,D=11,F=4.6,BACK=-D/2,TOP=2*F;
const SERIF="'Fraunces',Georgia,serif",BOD="'Bodoni Moda','Fraunces',serif";const DS=THREE.DoubleSide;
export const ROOMS={
 hall:{name:'The banking hall',floor:0,x0:-15,x1:-4,blurb:'Where every payment is counted in.'},
 rotunda:{name:'The rotunda',floor:0,x0:-4,x1:4,blurb:'Where every result comes in through the front door.'},
 vault:{name:'The vault',floor:0,x0:4,x1:15,blurb:'Where the money is kept safe.'},
 results:{name:'The results room',floor:1,x0:-15,x1:-4,blurb:'Where the whole launch is read, start to finish.'},
 office:{name:'The manager’s lounge',floor:1,x0:4,x1:15,blurb:'Where the next launch gets planned.'}};
const GOLD='#D9B45A',INK='#1E1C1E',STONE='#EFE9DD',MAHOG='#5A2E1E',GREENM='#2F5A48';
const glowM=(c,k=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const lbl=(text,{bg='#1C1B1F',fg=GOLD,w=1024,h=128,size=74,font=BOD,weight=500,space=14,border=null}={})=>canvas(w,h,(c,W2,H)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,W2,H);}else c.clearRect(0,0,W2,H);if(border){c.strokeStyle=border;c.lineWidth=5;c.strokeRect(10,10,W2-20,H-20);}c.fillStyle=fg;c.font=`${weight} ${size}px ${font}`;c.letterSpacing=space+'px';c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2+space/2,H/2+4);});
// a clock face; hands set to a pleasant 10 past 10
const clockTex=(roman=true)=>canvas(256,256,(c,w,h)=>{c.fillStyle='#FBF8F0';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#2A2420';c.lineWidth=6;c.stroke();c.fillStyle='#2A2420';c.textAlign='center';c.textBaseline='middle';c.font=`600 26px ${BOD}`;
 const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];for(let i=0;i<12;i++){const a=i/12*Math.PI*2-Math.PI/2;if(roman)c.fillText(R[i],128+Math.cos(a)*94,128+Math.sin(a)*94);else{c.fillRect(128+Math.cos(a)*100-3,128+Math.sin(a)*100-3,6,6);}}
 c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-2.2)*55,128+Math.sin(-2.2)*55);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-1.05)*85,128+Math.sin(-1.05)*85);c.stroke();c.beginPath();c.arc(128,128,7,0,7);c.fill();});
function clock(p,x,y,z,r,ry=0,{rim=GOLD,roman=true}={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const t=clockTex(roman);
 add(g,new THREE.CylinderGeometry(r,r,.14,40),mat(rim,{rough:.25,metalness:.75}),0,0,0,false).rotation.x=Math.PI/2;const f=add(g,new THREE.CircleGeometry(r*.88,40),new THREE.MeshStandardMaterial({map:t,roughness:.4,emissive:'#FFF6E0',emissiveMap:t,emissiveIntensity:.25}),0,0,.075,false);return g;}

export function buildBank(B){const X=tx();const A={};
 const ink=mat(INK,{rough:.4,metalness:.4}),gold=mat(GOLD,{rough:.25,metalness:.8}),brass=mat('#C9A24B',{rough:.25,metalness:.8}),bronze=mat('#7A5A34',{rough:.35,metalness:.7}),
  steel=mat('#B9BEC4',{rough:.28,metalness:.85}),mahog=mat('#fff',{map:woodTex(MAHOG,3,'mahog'),rough:.35}),walnut=mat('#fff',{map:woodTex('#6E4630',3,'bnkwal'),rough:.4}),
  cream=mat('#F6F1E6',{rough:.55}),greenM=mat('#fff',{map:canvas(128,256,(c,w,h)=>{c.fillStyle=GREENM;c.fillRect(0,0,w,h);c.strokeStyle='rgba(220,235,220,.35)';for(let i=0;i<12;i++){c.lineWidth=1+rnd()*2;c.beginPath();c.moveTo(rnd()*w,0);c.bezierCurveTo(rnd()*w,h*.3,rnd()*w,h*.7,rnd()*w,h);c.stroke();}}),rough:.15,metalness:.1}),
  marble=mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#F3EFE8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,120,130,.3)';for(let i=0;i<16;i++){c.lineWidth=.8+rnd()*2.2;c.beginPath();c.moveTo(rnd()*w,0);c.bezierCurveTo(rnd()*w,h*.3,rnd()*w,h*.6,rnd()*w,h);c.stroke();}}),rough:.18}),
  velG=mat('#4E6A3A',{rough:.95}),velR=mat('#A8322E',{rough:.95}),leather=mat('#6B3A22',{rough:.55});
 const stoneT=canvas(256,256,(c,w,h)=>{c.fillStyle='#EEE8DC';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='rgba(150,135,110,.25)';c.fillRect(0,y,w,2);for(let x=((y/32)%2)*64;x<w;x+=128)c.fillRect(x,y,2,32);}for(let i=0;i<500;i++){c.fillStyle='rgba(140,125,100,.07)';c.fillRect(rnd()*w,rnd()*h,2,2);}});
 const stone=mat('#fff',{map:stoneT,rough:.75,bump:.1});
 /* ===== shell: floors, slab with a round opening over the rotunda, back and side walls ===== */
 box(B,W+1.3,.28,D+1.3,'#CFC6B6',0,-.78,0,.08);box(B,W+.7,.5,D+.7,'#E3DCCD',0,-.5,0,.16);
 const terr=canvas(512,256,(c,w,h)=>{c.fillStyle='#D8D0C2';c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.fillStyle=['#B9AE9C','#F3EEE4','#8E8576','#CDB79A'][i%4];c.fillRect(rnd()*w,rnd()*h,2,2);}c.strokeStyle='#7A2E2A';c.lineWidth=10;c.strokeRect(20,20,w-40,h-40);c.strokeStyle='#C9A24B';c.lineWidth=3;c.strokeRect(34,34,w-68,h-68);});
 add(B,rbox(11-.02,.08,D-.02,.02),mat('#fff',{map:terr,rough:.55}),-9.5,.04,0,false);
 const star=canvas(512,512,(c,w,h)=>{c.fillStyle='#E9E3D8';c.fillRect(0,0,w,h);const cx=256,cy=256;c.fillStyle='#F6F2EA';for(let y=0;y<h;y+=64)for(let x=(y/64%2)*64;x<w;x+=128)c.fillRect(x,y,64,64);
  c.fillStyle='#7A2E2A';c.beginPath();c.arc(cx,cy,210,0,7);c.fill();c.fillStyle='#EDE7DC';c.beginPath();c.arc(cx,cy,196,0,7);c.fill();c.fillStyle='#8C8579';c.beginPath();c.arc(cx,cy,150,0,7);c.fill();c.fillStyle='#F4F0E8';c.beginPath();c.arc(cx,cy,138,0,7);c.fill();
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,l=i%2?100:135,wd=i%2?.12:.18;c.fillStyle=i%2?'#7A2E2A':'#3A3530';c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a-wd)*30,cy+Math.sin(a-wd)*30);c.lineTo(cx+Math.cos(a)*l,cy+Math.sin(a)*l);c.lineTo(cx+Math.cos(a+wd)*30,cy+Math.sin(a+wd)*30);c.fill();}
  c.fillStyle='#C9A24B';c.beginPath();c.arc(cx,cy,14,0,7);c.fill();for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;c.fillStyle='#7A2E2A';c.beginPath();c.arc(cx+Math.cos(a)*230,cy+Math.sin(a)*230,22,0,7);c.fill();}});
 add(B,rbox(8-.02,.08,D-.02,.02),mat('#fff',{map:star,rough:.2}),0,.04,0,false);
 add(B,rbox(11-.02,.08,D-.02,.02),mat('#fff',{map:X.marble||star,rough:.25}),9.5,.04,0,false);
 // the upper floor: a slab each side, a gallery ring round the rotunda opening
 const sl='#F1EBE0';box(B,11,.42,D,sl,-9.5,F-.42,0,.05);box(B,11,.42,D,sl,9.5,F-.42,0,.05);box(B,8,.42,2.0,sl,0,F-.42,BACK+1.0,.05);
 add(B,rbox(11-.02,.08,D-.02,.02),mat('#fff',{map:X.herring||X.oak,rough:.45}),-9.5,F+.04,0,false);
 const crp=canvas(256,256,(c,w,h)=>{c.fillStyle='#7A1E24';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){const x=rnd()*w,y=rnd()*h;c.fillStyle=['#D9A23A','#B23A2E','#E8C45A','#3A2A22'][i%4];for(let k=0;k<6;k++){c.beginPath();c.ellipse(x+Math.cos(k)*9,y+Math.sin(k)*9,10,5,k,0,7);c.fill();}}},{rep:[5,5]});
 add(B,rbox(11-.02,.08,D-.02,.02),mat('#fff',{map:crp,rough:.95}),9.5,F+.04,0,false);
 add(B,rbox(8-.02,.08,2-.02,.02),mat('#fff',{map:X.herring||X.oak,rough:.45}),0,F+.04,BACK+1.0,false);
 for(const x of [-4,4])box(B,.5,.5,D,'#E8DFD0',x,F-.46,0,.04);
 const shell=mat('#F4EFE6',{map:plasterTex('#F4EFE6'),bump:.05});box(B,W,TOP,.3,shell,0,0,BACK+.15,.04);box(B,.3,TOP,D,shell,-W/2+.15,0,0,.04);box(B,.3,TOP,D,shell,W/2-.15,0,0,.04);
 // the roof: a slab with a round hole for the glass dome
 {const sh=new THREE.Shape();sh.moveTo(-W/2-.25,-D/2-.25);sh.lineTo(W/2+.25,-D/2-.25);sh.lineTo(W/2+.25,D/2+.25);sh.lineTo(-W/2-.25,D/2+.25);sh.closePath();const hole=new THREE.Path();hole.absarc(0,-.4,3.4,0,Math.PI*2,true);sh.holes.push(hole);
  const rg=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:32});rg.rotateX(Math.PI/2);add(B,rg,mat('#F1EAE0',{rough:.8}),0,TOP+.5,0,false);}

 /* ===== OUTSIDE: granite side facades with giant columns, a dark fascia in gold letters, a balustrade ===== */
 const rust=canvas(256,256,(c,w,h)=>{c.fillStyle='#EFE9DD';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=42){c.fillStyle='rgba(120,105,85,.35)';c.fillRect(0,y,w,4);for(let x=((y/42)%2)*80;x<w;x+=160)c.fillRect(x,y,3,42);}for(let i=0;i<500;i++){c.fillStyle='rgba(140,125,100,.08)';c.fillRect(rnd()*w,rnd()*h,2,2);}});
 const rustM=mat('#fff',{map:rust,rough:.8,bump:.12});
 const fluteT=canvas(128,64,(c,w,h)=>{c.fillStyle='#F2EDE3';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const g=c.createLinearGradient(x,0,x+16,0);g.addColorStop(0,'rgba(120,105,85,.32)');g.addColorStop(.5,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(120,105,85,.32)');c.fillStyle=g;c.fillRect(x,0,16,h);}},{rep:[2,1]});
 const fluted=mat('#fff',{map:fluteT,rough:.6});
 const column=(p,x,y,z,h,r=.42)=>{add(p,new THREE.CylinderGeometry(r*.92,r,h,24),fluted,x,y+.35+h/2,z);box(p,r*2.5,.35,r*2.5,stone,x,y,z,.03);const cap=new THREE.Group();cap.position.set(x,y+.35+h,z);p.add(cap);box(cap,r*2.6,.22,r*2.6,stone,0,0,0,.03);for(const s of [-1,1]){const v=add(cap,new THREE.TorusGeometry(r*.38,r*.13,8,16),stone,s*r*1.05,-.05,0,false);v.rotation.y=Math.PI/2;}box(cap,r*2.2,.18,r*2.2,stone,0,-.18,0,.03);};
 for(const s of [-1,1]){const xo=s*(W/2+.3),ry=s*Math.PI/2,Lz=D+.6;const g=new THREE.Group();g.position.set(xo,0,0);g.rotation.y=ry;B.add(g);
  // ground floor: rusticated granite with a bronze grid door; upper floor: smooth stone with tall arched windows
  add(g,new THREE.PlaneGeometry(Lz,F),rustM,0,F/2,.01,false);add(g,new THREE.PlaneGeometry(Lz,TOP-F),stone,0,F+(TOP-F)/2,.01,false);
  for(const z of [-4.2,-1.4,1.4,4.2])column(g,z,0,.55,TOP-1.5);
  box(g,Lz+.6,.5,1.1,stone,0,0,.4,.04);for(let k=0;k<3;k++)box(g,3.2-k*.4,.16,.5+k*.2,stone,0,.5-(k+1)*.16,1.0+k*.2,.02);
  {const dg=new THREE.Group();dg.position.set(0,.5,.12);g.add(dg);box(dg,2.0,3.1,.12,bronze,0,0,0,.02);const dt=canvas(128,192,(c,w,h)=>{c.fillStyle='#3A2A18';c.fillRect(0,0,w,h);c.strokeStyle='#E8C66E';c.lineWidth=5;for(let x=8;x<w;x+=24){c.strokeRect(x,8,16,h-16);}c.fillStyle='rgba(255,210,120,.65)';for(let x=12;x<w;x+=24)c.fillRect(x,12,8,h-24);});
   add(dg,new THREE.PlaneGeometry(1.7,2.8),new THREE.MeshStandardMaterial({map:dt,emissive:'#FFC878',emissiveMap:dt,emissiveIntensity:.8,roughness:.3,metalness:.5}),0,1.5,.07,false);
   box(dg,2.6,.5,.4,stone,0,3.1,.05,.03);add(dg,new THREE.PlaneGeometry(2.3,.3),mat('#fff',{map:lbl('RESULTS BANK',{bg:'#EDE6D8',fg:'#8A6A20',size:62,w:1024,h:128,space:16})}),0,3.35,.26,false);}
  // bronze lamp standards with a cluster of white globes either side of the door (ref 2)
  for(const k of [-1,1]){const lg=new THREE.Group();lg.position.set(k*2.6,.5,1.25);g.add(lg);box(lg,.7,.6,.7,stone,0,0,0,.03);add(lg,new THREE.CylinderGeometry(.09,.14,2.6,12),bronze,0,1.9,0);add(lg,new THREE.CylinderGeometry(.22,.18,.3,12),bronze,0,.75,0);
   for(let i=0;i<5;i++){const a=i/4*Math.PI*2;const px=i===4?0:Math.cos(a)*.42,pz=i===4?0:Math.sin(a)*.42,py=i===4?3.55:3.25;if(i<4)add(lg,new THREE.CylinderGeometry(.025,.025,.45,6),bronze,px/2,3.15,pz/2,false).rotation.z=-Math.cos(a)*.9;add(lg,geo('globe',()=>new THREE.SphereGeometry(.2,16,12)),glowM('#FFF6E4',1.8),px,py,pz,false);}}
  // upper arched windows, warm inside
  for(const z of [-2.8,0,2.8]){const wg=new THREE.Group();wg.position.set(z,F+.6,.08);g.add(wg);const wt=canvas(128,256,(c,w,h)=>{c.fillStyle='#2E2A26';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,214,150,.85)';c.fillRect(8,8,w-16,h-16);c.strokeStyle='#2E2A26';c.lineWidth=6;for(let x=0;x<w;x+=w/3){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=h/5){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}});
   const sh=new THREE.Shape();sh.moveTo(-.7,0);sh.lineTo(.7,0);sh.lineTo(.7,2.2);sh.absarc(0,2.2,.7,0,Math.PI,false);sh.lineTo(-.7,0);const sg=new THREE.ShapeGeometry(sh,20);const uv=sg.attributes.uv,ps=sg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+.7)/1.4,ps.getY(i)/2.9);
   add(wg,sg,new THREE.MeshStandardMaterial({map:wt,emissive:'#FFD9A0',emissiveMap:wt,emissiveIntensity:.5,roughness:.2}),0,0,0,false);const ar=add(wg,new THREE.TorusGeometry(.78,.08,8,24,Math.PI),stone,0,2.2,.02,false);box(wg,1.8,.14,.3,stone,0,-.1,.08,.02);box(wg,.36,.3,.12,stone,0,2.92,.06,.02);}
  // the dark fascia with gold letters, the cornice, a balustrade with medallions on top
  box(g,Lz+.8,.9,.6,stone,0,TOP-1.4,.3,.03);add(g,new THREE.PlaneGeometry(Lz-.4,.7),mat('#fff',{map:lbl('RESULTS  BANK',{bg:'#1E2A26',fg:GOLD,size:78,w:2048,h:128,space:30}),rough:.3,metalness:.3}),0,TOP-.95,.61,false);
  box(g,Lz+1.2,.22,.95,stone,0,TOP-.5,.4,.03);for(let i=0;i<22;i++){const z=-Lz/2+.6+i*(Lz-1.2)/21;box(g,.18,.14,.12,stone,z,TOP-.62,.86,.01);}
  box(g,Lz+.8,.18,.6,stone,0,TOP+.5,.3,.02);for(let i=0;i<26;i++){const z=-Lz/2+.6+i*(Lz-1.2)/25;add(g,geo('bal',()=>new THREE.CylinderGeometry(.07,.09,.6,10)),stone,z,TOP+.98,.3,false);}box(g,Lz+.8,.14,.5,stone,0,TOP+1.28,.3,.02);
  for(const z of [-3,0,3]){box(g,.8,.8,.3,stone,z,TOP+.68,.35,.04);add(g,new THREE.TorusGeometry(.24,.05,8,20),gold,z,TOP+1.08,.52,false);}
  // iron railings and box planters at the pavement
  for(const k of [-1,1]){for(let i=0;i<9;i++)box(g,.04,.8,.04,ink,k*(3.4+i*.2),0,1.4,.01);box(g,1.9,.05,.05,ink,k*4.2,.78,1.4,.01);}}
 // the front: two granite piers and a pediment band across the top, so the open front is framed
 for(const x of [-W/2-.1,W/2+.1])box(B,.9,TOP+.5,.9,stone,x,0,D/2+.05,.04);
 box(B,W+1.8,.9,.7,stone,0,TOP-.1,D/2+.1,.03);add(B,new THREE.PlaneGeometry(W-2,.68),mat('#fff',{map:lbl('THE RESULTS BANK',{bg:'#1E2A26',fg:GOLD,size:80,w:2048,h:128,space:34}),rough:.3,metalness:.3}),0,TOP+.35,D/2+.46,false);
 box(B,W+2.2,.22,1.0,stone,0,TOP+.8,D/2+.2,.03);box(B,W+1.0,.12,.4,stone,0,F-.4,D/2+.12,.02);
 // a carved cartouche with a gold coin over the centre of the front (ref 1)
 {const cg=new THREE.Group();cg.position.set(0,TOP+1.0,D/2+.1);B.add(cg);const sh=new THREE.Shape();sh.moveTo(-1.4,0);sh.quadraticCurveTo(-1.6,1.0,-.9,1.3);sh.quadraticCurveTo(0,2.0,.9,1.3);sh.quadraticCurveTo(1.6,1.0,1.4,0);sh.lineTo(-1.4,0);
  add(cg,new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:2}),stone,0,0,-.15,false);add(cg,new THREE.CylinderGeometry(.5,.5,.1,32),gold,0,.85,.25,false).rotation.x=Math.PI/2;
  const ct=lbl('R',{bg:null,fg:'#7A5A1E',size:90,w:128,h:128,space:0});add(cg,new THREE.CircleGeometry(.42,32),new THREE.MeshStandardMaterial({map:ct,transparent:true,roughness:.3,metalness:.6,color:'#F2CF6E'}),0,.85,.31,false);}
 // the roof: a balustrade all round, the glass dome over the rotunda, the corner clock tower with a copper dome (ref 4)
 for(const [x0,x1,z,y] of [[-W/2,W/2,D/2-.25,TOP+1.55],[-W/2,W/2,BACK+.1,TOP+1.3]]){const n=Math.round((x1-x0)/.42);for(let i=0;i<=n;i++)add(B,geo('bal',()=>null),stone,x0+i*(x1-x0)/n,y,z,false);box(B,x1-x0+.4,.14,.42,stone,(x0+x1)/2,y+.3,z,.02);}
 {const dg=new THREE.Group();dg.position.set(0,TOP+1.0,-.4);B.add(dg);add(dg,new THREE.CylinderGeometry(3.6,3.7,.9,48),stone,0,0,0,false);for(let i=0;i<24;i++){const a=i/24*Math.PI*2;box(dg,.18,.5,.14,stone,Math.cos(a)*3.62,.45,Math.sin(a)*3.62,.02).rotation.y=-a;}
  const glass=new THREE.MeshPhysicalMaterial({color:'#DDEFF2',roughness:.05,metalness:.1,transparent:true,opacity:.42,side:DS,depthWrite:false});add(dg,new THREE.SphereGeometry(3.5,40,16,0,Math.PI*2,0,Math.PI/2),glass,0,.45,0,false).scale.y=.72;
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2,rib=add(dg,new THREE.TorusGeometry(3.52,.05,6,24,Math.PI/2),gold,0,.45,0,false);rib.rotation.set(0,-a,Math.PI/2);rib.scale.set(.72,1,1);}
  add(dg,new THREE.TorusGeometry(3.4,.07,6,40),gold,0,1.6,0,false).rotation.x=Math.PI/2;add(dg,new THREE.CylinderGeometry(.6,.7,.5,20),stone,0,2.85,0,false);add(dg,new THREE.SphereGeometry(.3,16,12),gold,0,3.35,0,false);}
 {const tg=new THREE.Group();tg.position.set(-W/2+2.2,TOP+.5,BACK+2.2);B.add(tg);box(tg,3.6,4.2,3.6,stone,0,0,0,.05);box(tg,3.9,.3,3.9,stone,0,4.2,0,.03);for(const [x,z,ry] of [[0,1.82,0],[1.82,0,Math.PI/2],[0,-1.82,Math.PI],[-1.82,0,-Math.PI/2]])clock(tg,x,2.6,z,1.05,ry);
  add(tg,new THREE.CylinderGeometry(1.6,1.75,1.4,24),stone,0,5.2,0,false);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(tg,new THREE.CylinderGeometry(.1,.12,1.4,10),stone,Math.cos(a)*1.62,5.2,Math.sin(a)*1.62,false);}
  const cu=mat('#6FA48E',{rough:.45,metalness:.35});add(tg,new THREE.SphereGeometry(1.75,32,16,0,Math.PI*2,0,Math.PI/2),cu,0,5.9,0,false).scale.y=1.25;add(tg,new THREE.CylinderGeometry(.35,.45,.8,16),cu,0,8.3,0,false);add(tg,new THREE.ConeGeometry(.12,1.2,10),gold,0,9.3,0,false);add(tg,new THREE.SphereGeometry(.2,12,10),gold,0,8.9,0,false);
  for(const [x,z] of [[1.7,1.7],[-1.7,1.7],[1.7,-1.7],[-1.7,-1.7]]){const f=new THREE.Group();f.position.set(x,4.5,z);tg.add(f);add(f,new THREE.CylinderGeometry(.18,.22,.8,12),gold,0,.4,0);add(f,new THREE.SphereGeometry(.16,12,10),gold,0,.95,0);for(const s of [-1,1])box(f,.08,.5,.35,gold,s*.22,.5,0,.03).rotation.z=s*.6;}}

 /* ================= THE BANKING HALL (refs 11, 12, 13, 5) ================= */
 const hl=new THREE.Group();hl.position.set(-9.5,0,0);B.add(hl);
 {const pan=canvas(256,256,(c,w,h)=>{c.fillStyle='#4E2618';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=128){c.fillStyle='#5E2E1C';c.fillRect(x+8,y+10,48,108);c.strokeStyle='rgba(20,8,4,.55)';c.lineWidth=3;c.strokeRect(x+8,y+10,48,108);c.strokeStyle='rgba(255,210,160,.2)';c.strokeRect(x+11,y+13,42,102);}},{rep:[5,1]});
  add(hl,new THREE.PlaneGeometry(11-.6,3.2),mat('#fff',{map:pan,rough:.4}),0,1.69,BACK+.31,false);
  const orn=canvas(512,128,(c,w,h)=>{c.fillStyle='#F4EEE2';c.fillRect(0,0,w,h);c.strokeStyle='#C9A24B';c.lineWidth=3;for(let x=0;x<w;x+=64){c.beginPath();c.arc(x+32,h/2,22,0,7);c.stroke();c.beginPath();c.moveTo(x,h/2);c.bezierCurveTo(x+16,10,x+48,h-10,x+64,h/2);c.stroke();}},{rep:[3,1]});
  add(hl,new THREE.PlaneGeometry(11-.6,F-3.6),mat('#fff',{map:orn,rough:.6}),0,3.3+(F-3.6)/2-.15,BACK+.31,false);box(hl,11-.6,.12,.14,gold,0,3.25,BACK+.34,.01);
  clock(hl,0,2.6,BACK+.38,.42,0,{rim:'#3A2418'});
  // the long carved counter with teller cages: marble columns, wrought-iron grilles, a plaque and a number badge each (ref 12)
  const cz=-1.4;box(hl,9.6,1.05,.9,mahog,-.3,.09,cz,.03);box(hl,9.8,.08,1.05,marble,-.3,1.14,cz,.01);for(let i=0;i<8;i++)box(hl,.9,.6,.04,mat('#4A2416',{rough:.4}),-4.4+i*1.17,.35,cz+.46,.02);
  const grille=canvas(128,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#2A2420';c.lineWidth=5;for(let x=8;x<w;x+=20){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}c.lineWidth=4;for(const y of [20,h-20]){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}for(let x=18;x<w;x+=40){c.beginPath();c.arc(x,40,10,0,7);c.stroke();}});
  const gm=new THREE.MeshStandardMaterial({map:grille,transparent:true,alphaTest:.4,side:DS,metalness:.6,roughness:.4});
  for(let i=0;i<4;i++){const x=-4.1+i*2.6;for(const k of [-1,1])add(hl,new THREE.CylinderGeometry(.09,.11,1.3,14),greenM,x+k*1.0,1.85,cz,false);
   add(hl,new THREE.PlaneGeometry(1.8,1.1),gm,x,1.78,cz+.02,false);box(hl,2.3,.16,.3,greenM,x,2.5,cz,.02);add(hl,new THREE.PlaneGeometry(1.4,.22),mat('#fff',{map:lbl('TELLER',{bg:'#2A3A4A',fg:'#E8E0C8',size:70,w:512,h:96,space:20,border:'#C9A24B'})}),x,2.6,cz+.16,false);
   const nb=add(hl,new THREE.CylinderGeometry(.22,.22,.06,24),brass,x,3.0,cz,false);nb.rotation.x=Math.PI/2;add(hl,new THREE.CircleGeometry(.18,24),mat('#fff',{map:lbl(String(i+1),{bg:'#F4E6C4',fg:'#2A2420',size:90,w:128,h:128,space:0,font:BOD})}),x,3.0,cz+.04,false);
   // behind each window: a clerk's desk with a green banker's lamp and an open ledger
   box(hl,1.3,.75,.6,walnut,x,.09,cz-1.5,.02);add(hl,new THREE.CylinderGeometry(.04,.06,.32,8),brass,x+.35,.99,cz-1.6);const sh=add(hl,new THREE.CylinderGeometry(.08,.16,.12,12,1,true,0,Math.PI),new THREE.MeshStandardMaterial({color:'#2F6A48',emissive:'#5FBF7A',emissiveIntensity:.35,side:DS,roughness:.3}),x+.35,1.18,cz-1.6,false);sh.rotation.z=Math.PI/2;
   box(hl,.5,.03,.36,'#F7F1E3',x-.25,.84,cz-1.5,.003);officeChair(hl,x,.09,cz-2.1,0,'#5A2E1E');}
  // brass rail along the customer side, ledger books, a bell
  {const r=add(hl,new THREE.CylinderGeometry(.035,.035,9.6,8),brass,-.3,1.0,cz+.6,false);r.rotation.z=Math.PI/2;for(let i=0;i<6;i++)box(hl,.06,.14,.12,brass,-4.8+i*1.9,.92,cz+.55,.01);add(hl,new THREE.SphereGeometry(.1,14,10,0,Math.PI*2,0,Math.PI/2),brass,3.9,1.18,cz+.2,false);}
  // the bowed teller booth (ref 13): dark wood, scrolled brass grilles, frosted glass, a fringed lamp inside
  {const g=new THREE.Group();g.position.set(-3.9,.09,2.6);g.rotation.y=.5;hl.add(g);const R0=1.1;for(let i=0;i<5;i++){const a=-1.0+i*.5;const sx=Math.sin(a)*R0,sz=Math.cos(a)*R0;const pn=new THREE.Group();pn.position.set(sx,0,sz);pn.rotation.y=a;g.add(pn);box(pn,.6,1.0,.08,walnut,0,0,0,.01);
    if(i===2){box(pn,.6,.06,.2,walnut,0,1.0,.06,.01);add(pn,new THREE.PlaneGeometry(.5,.8),gm,0,1.5,.02,false);}else{add(pn,new THREE.PlaneGeometry(.5,.7),new THREE.MeshStandardMaterial({color:'#EDF3F4',roughness:.6,transparent:true,opacity:.75}),0,1.45,.02,false);add(pn,new THREE.PlaneGeometry(.5,.35),gm,0,1.98,.03,false);}box(pn,.66,.14,.14,walnut,0,2.2,0,.02);}
   const lp=add(g,new THREE.CylinderGeometry(.18,.3,.3,16,1,true),new THREE.MeshStandardMaterial({color:'#F4C46A',emissive:'#FFC870',emissiveIntensity:.9,side:DS}),0,1.7,0,false);add(g,new THREE.TorusGeometry(1.25,.12,6,24,2.4),walnut,0,2.3,0,false).rotation.set(Math.PI/2,0,-Math.PI/2-1.2);}
  // a marble writing desk for customers with brass pens, velvet ropes, a bench, a rug border, brass lantern chandeliers
  {const g=new THREE.Group();g.position.set(1.4,.09,2.6);hl.add(g);box(g,1.8,.9,.7,mahog,0,0,0,.03);box(g,1.9,.06,.8,marble,0,.9,0,.01);for(const k of [-1,1]){add(g,new THREE.CylinderGeometry(.03,.03,.3,6),brass,k*.5,1.08,0).rotation.z=k*.4;box(g,.3,.02,.2,'#F7F1E3',k*.2,.94,.1,.003);}}
  for(let i=0;i<5;i++){const x=-4.4+i*1.6;add(hl,new THREE.CylinderGeometry(.04,.05,.9,10),brass,x,.54,.4);add(hl,new THREE.SphereGeometry(.07,10,8),brass,x,1.0,.4);if(i<4){const r=add(hl,new THREE.TorusGeometry(.8,.025,6,16,Math.PI),mat('#8E1E2A',{rough:.9}),x+.8,.95,.4,false);r.rotation.z=Math.PI;r.scale.y=.35;}}
  for(const x of [-2.6,2.6]){const c=new THREE.Group();c.position.set(x,F-1.4,0);hl.add(c);add(c,new THREE.CylinderGeometry(.012,.012,1.3,4),brass,0,.65,0,false);const cage=new THREE.Group();c.add(cage);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;add(cage,new THREE.CylinderGeometry(.015,.015,.9,4),brass,Math.cos(a)*.45,-.2,Math.sin(a)*.45,false);}
   add(cage,new THREE.TorusGeometry(.45,.03,6,24),brass,0,.25,0,false).rotation.x=Math.PI/2;add(cage,new THREE.TorusGeometry(.45,.03,6,24),brass,0,-.65,0,false).rotation.x=Math.PI/2;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;add(cage,geo('bulb',()=>new THREE.SphereGeometry(.07,10,8)),glowM('#FFE2A8',2.2),Math.cos(a)*.3,-.3,Math.sin(a)*.3,false);}}
  cityWindow(hl,-5.18,.9,-2.8,1.6,3.0,Math.PI/2,{arch:true,cols:3,rows:4,frame:'#3A2418',seed:51});cityWindow(hl,-5.18,.9,2.8,1.6,3.0,Math.PI/2,{arch:true,cols:3,rows:4,frame:'#3A2418',seed:53});
  PL.pot(hl,4.8,.09,4.4,.32,.55,'cream');PL.fiddle(hl,4.8,.64,4.4,1.8);PL.pot(hl,-4.9,.09,4.5,.3,.5,'terracotta');PL.fern(hl,-4.9,.6,4.5,1.0);
  const hll=new THREE.PointLight('#FFE0B8',1.7,13,1.3);hll.position.set(0,3.0,.6);hl.add(hll);}

 /* ================= THE ROTUNDA (refs 6, 7, 3): double height, compass floor, green columns, a hanging clock ================= */
 {const ro=new THREE.Group();B.add(ro);
  for(const [x,z] of [[-3.2,-3.2],[3.2,-3.2],[-3.2,2.6],[3.2,2.6]]){box(ro,.8,.7,.8,mat('#2A2A26',{rough:.3}),x,.09,z,.03);add(ro,new THREE.CylinderGeometry(.28,.32,TOP-1.3,20),greenM,x,.79+(TOP-1.3)/2,z);box(ro,.8,.3,.8,gold,x,TOP-.5,z,.02);}
  // the gallery ring upstairs with a turned balustrade
  for(const [x0,x1,z] of [[-3.8,3.8,BACK+2.05]]){for(let i=0;i<20;i++){const x=x0+i*(x1-x0)/19;add(ro,geo('bal2',()=>new THREE.CylinderGeometry(.05,.07,.8,10)),cream,x,F+.48,z,false);}box(ro,x1-x0+.2,.1,.18,walnut,0,F+.9,z,.02);}
  // the curved marble customer-service booth with a brass grille window and a pendant lamp (ref 3)
  {const g=new THREE.Group();g.position.set(0,.09,BACK+1.1);ro.add(g);const sh=new THREE.Shape();sh.absarc(0,0,1.6,Math.PI,0,true);sh.lineTo(1.2,0);sh.absarc(0,0,1.2,0,Math.PI,false);sh.lineTo(-1.6,0);
   const bk=add(g,new THREE.ExtrudeGeometry(sh,{depth:1.0,bevelEnabled:false,curveSegments:24}),marble,0,1.0,0,false);bk.rotation.x=Math.PI/2;const top=add(g,new THREE.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:false,curveSegments:24}),mat('#F7F3EC',{rough:.15}),0,1.08,0,false);top.rotation.x=Math.PI/2;
   const r=add(g,new THREE.TorusGeometry(1.72,.03,6,24,Math.PI),brass,0,.75,0,false);r.rotation.x=-Math.PI/2;
   for(const x of [-1.0,1.0])add(g,new THREE.CylinderGeometry(.1,.12,1.6,12),marble,x,1.9,.6,false);add(g,new THREE.PlaneGeometry(1.7,1.4),gm2(),0,1.8,.62,false);box(g,2.4,.35,.3,marble,0,2.75,.55,.03);
   add(g,new THREE.PlaneGeometry(1.9,.24),mat('#fff',{map:lbl('CUSTOMER SERVICE',{bg:'#F4EEE2',fg:'#2A2420',size:58,w:1024,h:128,space:10,border:'#C9A24B'})}),0,2.93,.71,false);
   const pl=add(g,new THREE.CylinderGeometry(.16,.24,.14,16,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.8,side:DS}),0,2.4,.3,false);}
  // two navy velvet wing chairs and a little table, a gilt-framed painting
  for(const [px,pz,pr] of [[-2.3,.2,.5],[-1.0,1.7,2.4]]){const g=new THREE.Group();g.position.set(px,.09,pz);g.rotation.y=pr;ro.add(g);const nv=mat('#24304E',{rough:.95});box(g,.8,.45,.75,nv,0,.12,0,.12);box(g,.8,.85,.18,nv,0,.5,-.3,.08);for(const k of [-1,1])box(g,.16,.5,.65,nv,k*.36,.45,-.02,.06);for(const k of [-1,1])for(const j of [-1,1])box(g,.05,.14,.05,'#3A2418',k*.32,0,j*.3,.01);}
  {add(ro,new THREE.CylinderGeometry(.35,.35,.04,24),marble,-1.9,.62,1.2);add(ro,new THREE.CylinderGeometry(.05,.07,.55,10),brass,-1.9,.34,1.2);}
  // the hanging two-faced clock on a brass bar across the rotunda (ref 6)
  {const g=new THREE.Group();g.position.set(0,F+2.2,.2);ro.add(g);const bar=add(g,new THREE.CylinderGeometry(.04,.04,7.2,8),brass,0,.9,0,false);bar.rotation.z=Math.PI/2;add(g,new THREE.CylinderGeometry(.03,.03,.9,6),brass,0,.45,0,false);
   clock(g,0,0,0,.75,0);clock(g,0,0,0,.75,Math.PI);add(g,new THREE.TorusGeometry(.8,.06,8,32),gold,0,0,0,false);A.clockG=g;}
  // the giant crystal chandelier hanging from the dome
  {const ch=new THREE.Group();ch.position.set(0,TOP-.6,-.4);ro.add(ch);A.chand=ch;add(ch,new THREE.CylinderGeometry(.015,.015,1.2,4),brass,0,.3,0,false);const cr=new THREE.MeshStandardMaterial({color:'#F4F8FA',emissive:'#FFF2D8',emissiveIntensity:.6,roughness:.05,metalness:.2,transparent:true,opacity:.85});
   [[1.2,-.4,18],[.9,-.85,14],[.6,-1.25,10],[.3,-1.6,6]].forEach(([r,y,n])=>{add(ch,new THREE.TorusGeometry(r,.03,6,32),brass,0,y,0,false).rotation.x=Math.PI/2;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;add(ch,geo('drop',()=>{const q=new THREE.OctahedronGeometry(.07);q.scale(1,2,1);return q;}),cr,Math.cos(a)*r,y-.18,Math.sin(a)*r,false);add(ch,geo('bulb',()=>null),glowM('#FFE7B8',2.2),Math.cos(a)*r,y+.06,Math.sin(a)*r,false);}});
   add(ch,new THREE.SphereGeometry(.18,14,10),cr,0,-1.95,0,false);}
  // a skylight shaft through the glass dome, two palms in brass urns
  {const sh=add(ro,new THREE.CylinderGeometry(2.4,3.4,TOP-.2,24,1,true),new THREE.MeshBasicMaterial({color:'#FFF3D2',transparent:true,opacity:.07,depthWrite:false,side:DS,blending:THREE.AdditiveBlending}),0,(TOP-.2)/2,-.4,false);}
  PL.pot(ro,-3.2,.09,-1.6,.36,.6,'cream');PL.palm2(ro,-3.2,.68,-1.6,3.0);
  const rol=new THREE.PointLight('#FFEFD6',1.8,14,1.3);rol.position.set(0,3.4,.2);ro.add(rol);}

 /* ================= THE VAULT (refs 9, 10): a round steel door swung open, a wall of safe-deposit boxes ================= */
 const vt=new THREE.Group();vt.position.set(9.5,0,0);B.add(vt);
 {// the walls: brushed steel safe-deposit boxes with brass hinges and numbers, a few red boxes pulled out
  const sdb=canvas(512,512,(c,w,h)=>{const gr=c.createLinearGradient(0,0,w,h);gr.addColorStop(0,'#A8ADB2');gr.addColorStop(.5,'#D4D8DB');gr.addColorStop(1,'#9CA1A6');c.fillStyle=gr;c.fillRect(0,0,w,h);let n=1101;
   for(let y=0;y<h;y+=42)for(let x=0;x<w;x+=64){c.strokeStyle='rgba(60,60,60,.55)';c.lineWidth=2;c.strokeRect(x+1,y+1,62,40);c.fillStyle='#B8933A';c.fillRect(x+2,y+8,4,8);c.fillRect(x+2,y+26,4,8);c.beginPath();c.arc(x+40,y+26,4,0,7);c.fill();c.fillStyle='#2A2A2A';c.font='600 10px sans-serif';c.fillText(String(n++),x+28,y+14);}},{rep:[2,1]});
  const sdm=mat('#fff',{map:sdb,rough:.35,metalness:.6});add(vt,new THREE.PlaneGeometry(11-.6,F-.5),sdm,0,(F-.5)/2+.09,BACK+.31,false);
  for(const [x,y,d] of [[-4.2,1.3,.45],[-3.0,2.6,.3],[-1.6,.8,.6],[2.6,2.2,.5],[3.8,1.1,.35],[4.4,3.2,.4],[-2.4,3.4,.55]]){box(vt,.9,.38,d,mat('#8E2A22',{rough:.6,metalness:.2}),x,y,BACK+.3+d/2,.03);box(vt,.4,.05,.04,brass,x,y+.17,BACK+.3+d+.01,.005);}
  // the round vault door, open, with its bolt work, and the glowing room of gold bars behind it
  const vx=0;{const fr=new THREE.Group();fr.position.set(vx,2.1,BACK+.45);vt.add(fr);add(fr,new THREE.TorusGeometry(1.9,.35,16,48),steel,0,0,0,false);add(fr,new THREE.TorusGeometry(1.55,.08,8,48),mat('#C98A5A',{rough:.3,metalness:.8}),0,0,.2,false);
   const inner=add(fr,new THREE.CircleGeometry(1.55,40),new THREE.MeshBasicMaterial({map:canvas(256,256,(c,w,h)=>{const g=c.createRadialGradient(128,140,10,128,128,128);g.addColorStop(0,'#FFE6A8');g.addColorStop(1,'#B07A2A');c.fillStyle=g;c.fillRect(0,0,w,h);for(let r=0;r<5;r++)for(let i=0;i<8;i++){c.fillStyle=(r+i)%2?'#E8B84A':'#F6D27A';c.fillRect(40+i*22,170-r*24,20,20);c.strokeStyle='rgba(120,80,20,.5)';c.strokeRect(40+i*22,170-r*24,20,20);}})}),0,0,-.05,false);
   // the door itself, swung open to the right on its hinge
   const dr=new THREE.Group();dr.position.set(1.9,0,.3);fr.add(dr);dr.rotation.y=1.35;const d=new THREE.Group();d.position.set(-1.7,0,0);dr.add(d);
   add(d,new THREE.CylinderGeometry(1.65,1.65,.7,48),steel,0,0,0,false).rotation.x=Math.PI/2;add(d,new THREE.CylinderGeometry(1.1,1.1,.12,40),mat('#C9A24B',{rough:.2,metalness:.9}),0,0,.42,false).rotation.x=Math.PI/2;
   for(let i=0;i<10;i++){const a=i/10*Math.PI*2;add(d,new THREE.CylinderGeometry(.09,.09,.5,10),steel,Math.cos(a)*1.4,Math.sin(a)*1.4,-.1,false).rotation.x=Math.PI/2;}
   for(let i=0;i<4;i++){const s=box(d,1.6,.08,.08,steel,0,0,.5,.02);s.rotation.z=i*Math.PI/4;}add(d,new THREE.TorusGeometry(.35,.05,8,24),steel,0,0,.55,false);
   const pl=lbl('RESULTS',{bg:null,fg:'#5A3A10',size:48,w:256,h:128,space:6,font:BOD});add(d,new THREE.CircleGeometry(.6,32),new THREE.MeshStandardMaterial({map:pl,color:'#F2D37E',roughness:.25,metalness:.7}),0,0,.49,false);
   box(fr,.5,3.6,.6,steel,2.15,-1.8,.1,.05);}
  // carpeted steps up to the door, gold bars on a trolley, coin sacks, a counting desk with a leather chair (ref 10)
  for(let k=0;k<2;k++)box(vt,2.4-k*.4,.2,.7-k*.2,mat('#C9A27A',{rough:.95}),vx,.09+k*.2,BACK+1.0-k*.1,.05);
  {const g=new THREE.Group();g.position.set(-3.4,.09,.6);vt.add(g);box(g,1.6,.06,.9,steel,0,.7,0,.01);for(const a of [-1,1])for(const b of [-1,1])box(g,.05,.7,.05,steel,a*.72,0,b*.38,.005);
   const gb=geo('gbar',()=>{const q=new THREE.CylinderGeometry(.11,.15,.12,4,1);q.rotateY(Math.PI/4);q.scale(1.9,1,1);return q;});const gm3=mat('#E3B84E',{rough:.2,metalness:.9});for(let r=0;r<3;r++)for(let i=0;i<5-r;i++)for(let j=0;j<3;j++)add(g,gb,gm3,-.5+i*.3+r*.15,.82+r*.13,-.25+j*.25,false);}
  for(const [x,z] of [[-4.6,2.6],[-4.0,3.3],[-4.7,3.6]]){const s=add(vt,new THREE.SphereGeometry(.36,14,10),mat('#C9B48E',{rough:.95}),x,.42,z);s.scale.set(1,1.15,1);add(vt,new THREE.CylinderGeometry(.08,.14,.2,8),mat('#8E7A5A'),x,.84,z);}
  {const g=new THREE.Group();g.position.set(2.8,.09,1.6);vt.add(g);box(g,2.2,.06,1.0,marble,0,.78,0,.01);for(const a of [-1,1])box(g,.1,.78,.9,ink,a*1.0,0,0,.01);box(g,.6,.35,.45,mat('#3A3A3E',{rough:.4,metalness:.4}),-.5,.84,-.1,.03);add(g,new THREE.PlaneGeometry(.4,.12),glowM('#7FE0A8',1.4),-.5,1.05,.13,false);
   for(let i=0;i<4;i++)box(g,.32,.03+i*.008,.16,'#7FA86A',.3+(i%2)*.1,.82+i*.035,.1,.003);officeChair(vt,2.8,.09,2.5,Math.PI,'#8C8578');}
  // brass stanchions with a red rope guarding the door, lights
  for(let i=0;i<4;i++){const x=-1.8+i*1.2;add(vt,new THREE.CylinderGeometry(.04,.05,.9,10),brass,x,.54,BACK+2.2);add(vt,new THREE.SphereGeometry(.07,10,8),brass,x,1.0,BACK+2.2);if(i<3){const r=add(vt,new THREE.TorusGeometry(.6,.025,6,16,Math.PI),mat('#8E1E2A',{rough:.9}),x+.6,.95,BACK+2.2,false);r.rotation.z=Math.PI;r.scale.y=.35;}}
  cityWindow(vt,5.18,.9,2.6,1.4,3.0,-Math.PI/2,{arch:true,cols:2,rows:4,frame:'#3A3A3E',seed:57});
  for(const x of [-3,3]){const c=new THREE.Group();c.position.set(x,F-.6,.8);vt.add(c);add(c,new THREE.CylinderGeometry(.012,.012,.6,4),ink,0,.3,0,false);add(c,new THREE.CylinderGeometry(.3,.42,.3,20,1,true),new THREE.MeshStandardMaterial({color:'#C9A24B',metalness:.8,roughness:.3,side:DS}),0,-.1,0,false);add(c,geo('bulb',()=>null),glowM('#FFE7B8',2.4),0,-.2,0,false);}
  const vtl=new THREE.PointLight('#FFE2B0',1.8,13,1.3);vtl.position.set(0,3.0,.6);vt.add(vtl);}

 /* ================= THE RESULTS ROOM (refs 14, 15, 16): a split-flap board of the launch, a row of clocks, a trading post ================= */
 const rr=new THREE.Group();rr.position.set(-9.5,F,0);B.add(rr);const H1=TOP-F;
 {add(rr,new THREE.PlaneGeometry(11-.6,H1-.1),mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#3A2418';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='rgba(255,220,170,.06)';c.fillRect(x,0,2,h);}}),rough:.5}),0,H1/2,BACK+.31,false);
  // a gilt fretwork fanlight across the top, the clocks (one per stage) with their names in gold
  const fan=canvas(1024,128,(c,w,h)=>{c.fillStyle='#F6E7C4';c.fillRect(0,0,w,h);c.strokeStyle='#B8902E';c.lineWidth=3;for(let i=0;i<=24;i++){const a=Math.PI+i/24*Math.PI;c.beginPath();c.moveTo(w/2,h*2.2);c.lineTo(w/2+Math.cos(a)*w,h*2.2+Math.sin(a)*w*.3);c.stroke();}for(let x=20;x<w;x+=60){c.beginPath();c.arc(x,h*.55,16,0,7);c.stroke();}});
  add(rr,new THREE.PlaneGeometry(10.2,.5),new THREE.MeshStandardMaterial({map:fan,emissive:'#FFE6B0',emissiveMap:fan,emissiveIntensity:.5}),0,H1-.3,BACK+.34,false);
  ['KICKOFF','OFFER','BUILD','PROMOTION','LIVE'].forEach((n,i)=>{const x=-4.0+i*2.0;clock(rr,x,3.72,BACK+.4,.28,0,{rim:'#3A2418',roman:false});add(rr,new THREE.PlaneGeometry(1.4,.18),mat('#fff',{map:lbl(n,{bg:'#3A2418',fg:'#E8C66E',size:60,w:512,h:72,space:8})}),x,3.3,BACK+.36,false);});
  // the split-flap board: every stage of the launch and its status (the words only, no figures)
  const brd=canvas(1024,384,(c,w,h)=>{c.fillStyle='#14181C';c.fillRect(0,0,w,h);const rows=[['KICKOFF','PLAN SET','DONE'],['OFFER','SHAPED','DONE'],['BUILD','PAGES + EMAILS','DONE'],['PROMOTION','SIGN-UPS IN','DONE'],['LIVE','3 DAYS TAUGHT','DONE'],['CART','CLOSED','DONE'],['RESULTS','COUNTING IN','NOW']];
   c.font="700 30px ui-monospace,Menlo,monospace";c.textBaseline='middle';c.fillStyle='#8FB0C8';c.fillText('STAGE',30,26);c.fillText('WHAT HAPPENED',320,26);c.fillText('STATUS',800,26);
   rows.forEach((r,k)=>{const y=70+k*44;[[r[0],30,10],[r[1],320,14],[r[2],800,5]].forEach(([t,x,n])=>{for(let i=0;i<n;i++){c.fillStyle='#22282E';c.fillRect(x+i*24,y-18,22,36);c.fillStyle='#0A0C0E';c.fillRect(x+i*24,y-1,22,2);}c.fillStyle=r[2]==='NOW'&&x===800?'#F2C14E':'#EDEFF0';[...t].forEach((ch,i)=>{if(i<n)c.fillText(ch,x+i*24+3,y+2);});});});});
  const bm=new THREE.MeshBasicMaterial({map:brd,color:new THREE.Color(1.05,1.05,1.05)});box(rr,8.4,2.6,.14,'#2A2A2E',0,.2,BACK+.42,.03);add(rr,new THREE.PlaneGeometry(8.2,2.4),bm,0,1.5,BACK+.5,false);
  add(rr,new THREE.PlaneGeometry(4.6,.32),mat('#fff',{map:lbl('YOUR LAUNCH, START TO FINISH',{bg:null,fg:'#E8C66E',size:52,w:1024,h:96,space:8})}),0,2.98,BACK+.4,false);
  // the round trading post in the middle: a ring of little screens, a red rail, a cluster of speakers
  {const g=new THREE.Group();g.position.set(-.4,.09,1.4);rr.add(g);add(g,new THREE.CylinderGeometry(1.3,1.4,1.0,24),mat('#3A3A3E',{rough:.4}),0,.5,0);add(g,new THREE.TorusGeometry(1.55,.05,6,32),mat('#C0392B',{rough:.4}),0,.95,0,false).rotation.x=Math.PI/2;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;add(g,new THREE.CylinderGeometry(.04,.04,.9,6),mat('#C0392B'),Math.cos(a)*1.55,.5,Math.sin(a)*1.55,false);}
   for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const s=new THREE.Group();s.position.set(Math.cos(a)*1.0,1.45,Math.sin(a)*1.0);s.rotation.y=-a+Math.PI/2;g.add(s);box(s,.6,.42,.08,'#1E1E22',0,0,0,.02);add(s,new THREE.PlaneGeometry(.54,.36),glowM(['#3FC27A','#E0503C','#F2C14E'][i%3],1.1),0,.21,.045,false);}
   add(g,new THREE.CylinderGeometry(.06,.06,1.6,8),ink,0,1.9,0);for(let i=0;i<4;i++){const a=i/4*Math.PI*2;box(g,.36,.44,.3,'#F2F2EE',Math.cos(a)*.3,2.6,Math.sin(a)*.3,.05).rotation.y=-a;}}
  // two desks with monitors along the window wall, tickers
  for(const z of [-1.4,1.8]){const g=new THREE.Group();g.position.set(-4.4,.09,z);rr.add(g);box(g,1.0,.75,1.8,walnut,0,0,0,.02);macbook(g,0,.79,-.4,Math.PI/2,SCR.sheet||SCR.mail);macbook(g,0,.79,.45,Math.PI/2,SCR.web||SCR.mail);officeChair(rr,-3.5,.09,z,-Math.PI/2,'#6B3A22');}
  cityWindow(rr,-5.18,.4,-3.6,1.4,3.2,Math.PI/2,{arch:true,cols:2,rows:5,frame:'#3A2418',seed:61});cityWindow(rr,-5.18,.4,3.6,1.4,3.2,Math.PI/2,{arch:true,cols:2,rows:5,frame:'#3A2418',seed:63});
  rug(rr,-.4,.09,1.4,5.2,3.4,X.persian);PL.pot(rr,4.6,.09,4.4,.3,.5,'cream');PL.monstera2(rr,4.6,.55,4.4,1.0);hangingPlant(rr,3.8,H1-.1,3.0,.8);
  const rrl=new THREE.PointLight('#FFE6C4',1.6,12,1.3);rrl.position.set(0,2.8,1);rr.add(rrl);}

 /* ================= THE MANAGER'S LOUNGE (refs 17, 18, 19, 20) ================= */
 const of=new THREE.Group();of.position.set(9.5,F,0);B.add(of);
 {// a white coffered ceiling, gold-leaf bookcases lit from inside, a crystal chandelier
  const cof=canvas(256,256,(c,w,h)=>{c.fillStyle='#F7F4EE';c.fillRect(0,0,w,h);c.strokeStyle='#D8D2C6';c.lineWidth=10;for(let i=0;i<=w;i+=64){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke();}},{rep:[3,2]});
  const cl=add(of,new THREE.PlaneGeometry(11-.6,D-.6),mat('#fff',{map:cof,rough:.8}),0,H1-.05,0,false);cl.rotation.x=Math.PI/2;
  add(of,new THREE.PlaneGeometry(11-.6,H1-.1),mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#3E2416';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){c.fillStyle='#4A2C1A';c.fillRect(x+6,6,52,h-12);}}),rough:.45}),0,H1/2,BACK+.31,false);
  for(const x of [-3.4,0,3.4]){const g=new THREE.Group();g.position.set(x,.09,BACK+.55);of.add(g);box(g,2.6,3.6,.45,mat('#3A2416',{rough:.4}),0,0,0,.02);add(g,new THREE.PlaneGeometry(2.3,3.3),new THREE.MeshStandardMaterial({color:'#D9A84A',emissive:'#E8B860',emissiveIntensity:.35,roughness:.4,metalness:.4}),0,1.8,-.19,false);
   for(let k=0;k<4;k++){box(g,2.4,.05,.42,mat('#3A2416'),0,.3+k*.85,0,.005);add(g,new THREE.BoxGeometry(2.2,.012,.02),glowM('#FFE0A8',1.8),0,1.08+k*.85,.18,false);for(let i=0;i<4;i++){const xx=-.85+i*.56,t=(i+k+Math.round(x))%4;if(t===3){add(g,new THREE.SphereGeometry(.12,12,10),mat('#F2EEE6'),xx,.47+k*.85,0);}else if(t===2){add(g,new THREE.CylinderGeometry(.08,.11,.3,12),mat(['#2E4A6A','#8E2A22','#C9A24B'][k%3],{rough:.3}),xx,.48+k*.85,0);}else bookStack(g,xx,.33+k*.85,0,4+((i+k)%3),.8);}}}
  {const ch=new THREE.Group();ch.position.set(0,H1-.6,.6);of.add(ch);A.chand2=ch;add(ch,new THREE.CylinderGeometry(.012,.012,.6,4),brass,0,.3,0,false);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const arm=add(ch,new THREE.TorusGeometry(.4,.025,6,12,Math.PI/2),brass,Math.cos(a)*.3,-.3,Math.sin(a)*.3,false);arm.rotation.y=-a;add(ch,new THREE.CylinderGeometry(.03,.03,.16,8),mat('#FBF6EC'),Math.cos(a)*.7,-.1,Math.sin(a)*.7,false);add(ch,geo('bulb',()=>null),glowM('#FFE7B8',2.4),Math.cos(a)*.7,.03,Math.sin(a)*.7,false);for(let k=0;k<3;k++)add(ch,geo('drop',()=>null),new THREE.MeshStandardMaterial({color:'#F4F8FA',emissive:'#FFF2D8',emissiveIntensity:.5,transparent:true,opacity:.85}),Math.cos(a)*(.55-k*.12),-.4-k*.12,Math.sin(a)*(.55-k*.12),false);}}
  // the manager's glossy dark desk with tufted leather chairs, a shaded lamp, a gold horse statuette
  {const g=new THREE.Group();g.position.set(2.6,.09,-1.6);of.add(g);box(g,2.8,.85,1.3,mat('#2A1A12',{rough:.15,metalness:.1}),0,0,0,.03);box(g,2.9,.06,1.4,mat('#1E120C',{rough:.05,metalness:.2}),0,.85,0,.01);
   add(g,new THREE.CylinderGeometry(.06,.08,.5,10),brass,-1.0,1.15,-.3);add(g,new THREE.CylinderGeometry(.18,.24,.22,16,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.7,side:DS}),-1.0,1.45,-.3,false);macbook(g,.2,.9,-.1,0,SCR.sheet||SCR.mail);
   const hs=new THREE.Group();hs.position.set(.95,.95,.15);g.add(hs);box(hs,.32,.12,.1,gold,0,.12,0,.03);box(hs,.08,.2,.06,gold,.1,0,0,.01);box(hs,.08,.2,.06,gold,-.1,0,0,.01);box(hs,.08,.14,.06,gold,.18,.24,0,.01).rotation.z=-.6;}
  const tuft=(x,z,ry,col)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;of.add(g);const m=mat(col,{rough:.55});box(g,.8,.45,.75,m,0,.12,0,.12);box(g,.8,.75,.16,m,0,.5,-.32,.08);for(const k of [-1,1])box(g,.14,.4,.7,m,k*.37,.45,0,.06);for(let i=0;i<6;i++)add(g,geo('tbtn',()=>new THREE.SphereGeometry(.025,6,4)),mat('#3A1A0C'),-.24+(i%3)*.24,.75+Math.floor(i/3)*.22,-.23,false);};
  tuft(2.6,-2.75,0,'#5A2E1A');tuft(1.9,-.3,Math.PI+.25,'#5A2E1A');tuft(3.3,-.3,Math.PI-.25,'#5A2E1A');
  // the lounge corner: a green velvet sofa with mustard cushions, red velvet chairs, a round marble table, a fringed lamp, a floral rug
  {const g=new THREE.Group();g.position.set(-3.0,.09,1.0);of.add(g);box(g,2.4,.5,.9,velG,0,.12,0,.14);box(g,2.4,.6,.25,velG,0,.5,-.38,.12);for(const k of [-1,1])box(g,.3,.55,.9,mat('#8E3A2E',{rough:.9}),k*1.15,.35,0,.1);for(const k of [-1,1])box(g,.45,.4,.14,mat('#E8B83A',{rough:.9}),k*.65,.7,-.22,.08);}
  for(const [x,z,ry] of [[-4.2,2.8,.9],[-1.6,3.0,-.8]])tuft(x,z,ry+Math.PI,'#A8322E');
  {add(of,new THREE.CylinderGeometry(.55,.55,.06,28),marble,-2.9,.6,2.6);add(of,new THREE.CylinderGeometry(.28,.36,.56,16),walnut,-2.9,.3,2.6);add(of,new THREE.CylinderGeometry(.07,.08,.08,10),glowM('#FFB060',1.6),-2.9,.68,2.6,false);}
  {add(of,new THREE.CylinderGeometry(.04,.06,1.6,10),brass,-4.8,.9,.2);add(of,new THREE.CylinderGeometry(.3,.4,.4,16,1,true),new THREE.MeshStandardMaterial({color:'#B8863A',emissive:'#FFC878',emissiveIntensity:.6,side:DS}),-4.8,1.75,.2,false);}
  rug(of,-2.9,.09,1.6,4.2,3.4,X.persian);
  cityWindow(of,5.18,.4,-3.4,1.4,3.2,-Math.PI/2,{arch:true,cols:2,rows:5,frame:'#3A2418',seed:65});cityWindow(of,5.18,.4,3.2,1.4,3.2,-Math.PI/2,{arch:true,cols:2,rows:5,frame:'#3A2418',seed:67});
  PL.pot(of,4.6,.09,4.4,.3,.5,'cream');PL.fiddle(of,4.6,.6,4.4,1.8);
  const ofl=new THREE.PointLight('#FFE2BC',1.6,12,1.3);ofl.position.set(0,2.8,.8);of.add(ofl);}
 // the front railings upstairs, a sky lantern shaft through the dome
 for(const [x0,x1] of [[-14.6,-4.3],[4.3,14.6]]){const n=Math.round((x1-x0)/.9);for(let i=0;i<=n;i++)box(B,.045,.95,.045,BLACK,x0+i*(x1-x0)/n,F,D/2-.18,.015);box(B,x1-x0,.05,.06,BLACK,(x0+x1)/2,F+.95,D/2-.18,.02);}
 // a stair from the rotunda up to the gallery (ref 7): a gentle curve up the right side, a red-wood handrail
 {const N=16,z0=2.0,z1=-3.3;const pt=k=>{const t=k/N;return [2.35+Math.sin(t*Math.PI)*.35,t*F,z0+(z1-z0)*t];};for(let i=0;i<N;i++){const [x,y,z]=pt(i+1);const g=new THREE.Group();g.position.set(x,y,z);B.add(g);box(g,1.1,.06,.36,marble,0,-.06,0,.01);add(g,geo('stb',()=>new THREE.CylinderGeometry(.015,.015,.9,5)),brass,-.5,.45,0,false);}
  const pts=[];for(let i=0;i<=24;i++){const [x,y,z]=pt(i*N/24);pts.push(new THREE.Vector3(x-.5,y+.95,z));}add(B,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),40,.05,8),mat('#6E2A1A',{rough:.35}),0,0,0,false);
  const st=[];for(let i=0;i<=24;i++){const [x,y,z]=pt(i*N/24);st.push(new THREE.Vector3(x+.55,y-.1,z));}add(B,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(st),40,.09,6),marble,0,0,0,false);}
 A.spots={
  wren:{x:-13.6,y:.09,z:-3.5,ry:0,room:'hall',seat:.55,shot:'desk'},
  remy:{x:-11.0,y:.09,z:-3.5,ry:0,room:'hall',seat:.55,shot:'desk'},
  ines:{x:-13.4,y:.09,z:2.6,ry:.5,room:'hall',shot:'front'},
  gus:{x:0,y:.09,z:-4.6,ry:0,room:'rotunda',shot:'front'},
  pip:{x:.6,y:.09,z:3.0,ry:-.3,room:'rotunda',shot:'front'},
  clem:{x:8.0,y:.09,z:-2.2,ry:Math.PI,room:'vault',shot:'board'},
  otis:{x:12.3,y:.09,z:2.5,ry:Math.PI,room:'vault',seat:.55,shot:'desk'},
  noor:{x:-9.4,y:F+.09,z:-2.4,ry:Math.PI,room:'results',shot:'board'},
  dash:{x:-7.6,y:F+.09,z:3.4,ry:Math.PI*.95,room:'results',shot:'front'},
  suki:{x:12.1,y:F+.09,z:-2.75,ry:0,room:'office',seat:.55,shot:'desk'},
  bodhi:{x:6.5,y:F+.09,z:1.0,ry:0,room:'office',seat:.55,shot:'side'},
  you:{x:11.5,y:F+.09,z:-.3,ry:Math.PI+.25,room:'office',seat:.55,shot:'front'}};
 return A;}
function W0half(){return -W/2+.32;}
function gm2(){return new THREE.MeshStandardMaterial({map:canvas(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#B8902E';c.lineWidth=4;for(let x=8;x<w;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){c.beginPath();c.arc(x+16,y+16,10,0,7);c.stroke();}}),transparent:true,alphaTest:.4,side:DS,metalness:.7,roughness:.3});}
export function stepBank(A,t){if(A.chand)A.chand.rotation.y=Math.sin(t*.2)*.1;if(A.chand2)A.chand2.rotation.y=Math.sin(t*.3)*.12;if(A.clockG)A.clockG.rotation.y=Math.sin(t*.15)*.06;}
