// The Content studio, renovated (Thea's refs, inspo/studio/REFS.md): a new wing makes the building an L, with a curved
// glass end, modern-classical white render with fluted pilasters, arched black-steel windows, a glass barrel-vault skylight
// and a glass dome. Inside: a short-form studio (paper backdrop rolls, ring lights, a sequin wall, a pink-stripe podcast
// corner), a reception cafe (a round slatted desk, big letters, a brick corner with a script neon and club chairs), a design
// studio (a sculpted desk, pink horseshoe chairs, a wave wall, a pinned-up wall of thumbnails) and a games lounge (arcade
// cabinets, air hockey, a bulb ring chandelier, velvet swivel chairs). The main building gets a lighting truss and a
// skylight lantern. Everything is in B-local units, like building.js. The wing's open side faces right (+x).
import * as THREE from 'three';
import {rnd,canvas,woodTex,plasterTex,mat,geo,rbox,add,box} from './kit.js?v=1203061636';
import * as PL from './plants.js?v=1203061636';
import {tx,F,W,D,BLACK,plantPot,rug,pendant,softbox,camera,books,screenMat,monitor} from './building.js?v=1203061636';
import {framed,hangingPlant,officeChair,macbook,bookStack} from './planning_in.js?v=1203061636';

const X0=15.3,X1=25.3,CX=20.3,ZB=-1.5,ZS=9,R=5,ZP=4;
const FONT="'Hanken Grotesk',system-ui,sans-serif",SERIF="'Fraunces',Georgia,serif";const DS=THREE.DoubleSide;
export const WROOMS={
 reels:{name:'Short-form studio',floor:0,x0:X0,x1:X1+1,z0:ZB,z1:ZP,blurb:'Reels, shorts and live-selling, filmed every day.',cam:{t:[19.4,1.4,1.0],c:[31.5,5.2,8.5]}},
 cafe:{name:'Reception and cafe',floor:0,x0:X0,x1:X1+1,z0:ZP,z1:ZS+R+1,blurb:'Where guests sign in and the coffee never stops.',cam:{t:[19.6,1.4,7.4],c:[33,6.5,9.0]}},
 design:{name:'Design studio',floor:1,x0:X0,x1:X1+1,z0:ZB,z1:ZP,blurb:'Your thumbnails, page designs and every graphic.',cam:{t:[19.4,1.4,1.0],c:[31.5,5.0,8.5]}},
 games:{name:'Games lounge',floor:1,x0:X0,x1:X1+1,z0:ZP,z1:ZS+R+1,blurb:'A quick round, then back to it.',cam:{t:[19.6,1.4,7.4],c:[33,6.0,9.0]}}};
const glowM=(c,k=1.8)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const neon=(text,col,{w=1024,h=256,size=150,font=`italic 700 ${150}px 'Caveat','Fraunces',cursive`}={})=>{const t=canvas(w,h,(c,W2,H)=>{c.clearRect(0,0,W2,H);c.font=font.replace('150px',size+'px');c.textAlign='center';c.textBaseline='middle';c.shadowColor=col;c.shadowBlur=26;c.fillStyle=col;c.fillText(text,W2/2,H/2);c.shadowBlur=0;c.fillStyle='#FFFFFF';c.globalAlpha=.75;c.fillText(text,W2/2,H/2);});return new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:new THREE.Color(1.6,1.6,1.6)});};
function footprint(i=0){const s=new THREE.Shape();s.moveTo(X0+i,ZB+i);s.lineTo(X1-i,ZB+i);s.lineTo(X1-i,ZS);s.absarc(CX,ZS,R-i,0,Math.PI,false);s.lineTo(X0+i,ZB+i);return s;}
function slab(p,shape,top,th,m){const g=new THREE.ExtrudeGeometry(shape,{depth:th,bevelEnabled:false,curveSegments:40});g.rotateX(Math.PI/2);return add(p,g,m,0,top,0,false);}

export function buildWing(B,A){const X=tx();
 const render=mat('#F6F1E8',{map:plasterTex('#F6F1E8'),bump:.04,rough:.7}),stone=mat('#EDE6DA',{rough:.6}),ink=mat(BLACK,{rough:.35,metalness:.5}),brass=mat('#C9A24B',{rough:.25,metalness:.8}),
  sage=mat('#9DB397',{rough:.6}),blush=mat('#E8B4B0',{rough:.8}),oakL=mat('#fff',{map:woodTex('#D2AE84',6,'wgoak'),rough:.5}),walnut=mat('#fff',{map:woodTex('#6E4630',4,'wgwal'),rough:.45});
 const glass=new THREE.MeshPhysicalMaterial({color:'#D8EAEE',roughness:.04,metalness:.1,transparent:true,opacity:.28,side:DS,depthWrite:false});
 /* ===== floors and slabs ===== */
 box(B,X1-X0+.7,.5,ZS-ZB+.7,'#DCD0BE',CX,-.5,(ZB+ZS)/2,.16);{const g=new THREE.CylinderGeometry(R+.35,R+.35,.5,48,1,false,-Math.PI/2,Math.PI);add(B,g,mat('#DCD0BE'),CX,-.25,ZS,false);}
 slab(B,footprint(.02),.08,.08,mat('#fff',{map:X.terrazzo,rough:.35}));
 add(B,new THREE.PlaneGeometry(X1-X0-.4,ZP-ZB-.3),mat('#fff',{map:X.concrete,rough:.45}),CX,.086,(ZB+ZP)/2,false).rotation.x=-Math.PI/2;
 {const sh=footprint(0);const hole=new THREE.Path();hole.absarc(17.4,6.9,1.35,0,Math.PI*2,true);sh.holes.push(hole);slab(B,sh,F,.42,mat('#EDE6D8'));
  const s2=footprint(.02);const h2=new THREE.Path();h2.absarc(17.4,6.9,1.35,0,Math.PI*2,true);s2.holes.push(h2);slab(B,s2,F+.08,.08,mat('#fff',{map:X.oak,rough:.5}));}
 // the roof: a slab with an opening for the barrel vault and one for the dome
 {const sh=footprint(-.25);const r1=new THREE.Path();r1.moveTo(CX-3.8,ZB+.8);r1.lineTo(CX-3.8,ZS-2.2);r1.lineTo(CX+3.8,ZS-2.2);r1.lineTo(CX+3.8,ZB+.8);r1.lineTo(CX-3.8,ZB+.8);sh.holes.push(r1);
  const r2=new THREE.Path();r2.absarc(CX,ZS+1.1,2.8,0,Math.PI*2,true);sh.holes.push(r2);slab(B,sh,2*F+.45,.45,mat('#F1EAE0',{rough:.8}));}
 /* ===== walls: back and left in white render, the curved end in glass, the right side open ===== */
 box(B,X1-X0,2*F,.3,render,CX,0,ZB+.15,.03);box(B,.3,2*F,ZS-ZB,render,X0+.15,0,(ZB+ZS)/2,.03);
 // inner finishes: the left wall on each floor, the back wall on each floor
 const pinkStripe=canvas(256,256,(c,w,h)=>{for(let x=0;x<w;x+=32){c.fillStyle=(x/32)%2?'#F6B9CB':'#EE8FAE';c.fillRect(x,0,32,h);}},{rep:[3,1]});
 {const p=add(B,new THREE.PlaneGeometry(ZP-ZB-.3,F-.45),mat('#fff',{map:pinkStripe,rough:.8}),X0+.31,(F-.45)/2+.08,(ZB+ZP)/2,false);p.rotation.y=Math.PI/2;}
 const brick=canvas(512,256,(c,w,h)=>{c.fillStyle='#E9E1D6';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=22)for(let x=((y/22)%2)*28;x<w;x+=56){if(x>w*.72&&rnd()<.6)continue;const r=150+rnd()*40;c.fillStyle=`rgb(${r},${70+rnd()*20},${50+rnd()*15})`;c.fillRect(x+2,y+2,52,18);}},{rep:[1,1]});
 {const p=add(B,new THREE.PlaneGeometry(ZS-ZP-.3,F-.45),mat('#fff',{map:brick,rough:.85,bump:.1}),X0+.31,(F-.45)/2+.08,(ZP+ZS)/2,false);p.rotation.y=Math.PI/2;}
 // the design studio's carved wave wall (ref 15)
 const wave=canvas(512,256,(c,w,h)=>{c.fillStyle='#93A8C8';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){const y=i*12;c.strokeStyle=i%2?'rgba(255,255,255,.35)':'rgba(40,60,100,.3)';c.lineWidth=5;c.beginPath();for(let x=0;x<=w;x+=8)c.lineTo(x,y+Math.sin(x*.018+i*.5)*18+Math.sin(x*.05)*4);c.stroke();}});
 add(B,new THREE.PlaneGeometry(X1-X0-.4,F-.5),mat('#fff',{map:wave,bumpMap:wave,bumpScale:.12,rough:.8}),CX,F+.08+(F-.5)/2,ZB+.31,false);
 // partitions between the back and front rooms, with a wide arched opening
 for(const y of [0,F]){const h=F-.42;box(B,3.0,h,.24,render,X0+1.5,y+.08,ZP,.02);box(B,3.0,h,.24,render,X1-1.5,y+.08,ZP,.02);box(B,4.0,1.0,.24,render,CX,y+h-.92,ZP,.02);
  const ar=add(B,new THREE.TorusGeometry(2.0,.12,8,24,Math.PI),brass,CX,y+h-.92,ZP+.13,false);}
 // the curved end: two storeys of glass with thin black mullions, stone bands, a revolving door
 for(const y of [0,F]){add(B,new THREE.CylinderGeometry(R-.05,R-.05,F-.5,48,1,true,-Math.PI/2,Math.PI),glass,CX,y+.08+(F-.5)/2,ZS,false);
  for(let i=0;i<=12;i++){const a=-Math.PI/2+i/12*Math.PI;box(B,.08,F-.5,.08,ink,CX+Math.sin(a)*R,y+.08,ZS+Math.cos(a)*R,.01);}
  for(const yy of [y+.5,y+F-.6]){const t=add(B,new THREE.TorusGeometry(R,.04,6,48,Math.PI),ink,CX,yy,ZS,false);t.rotation.set(Math.PI/2,0,Math.PI);}}
 {const band=new THREE.CylinderGeometry(R+.12,R+.12,.62,48,1,true,-Math.PI/2,Math.PI);add(B,band,stone,CX,F-.15,ZS,false);add(B,new THREE.CylinderGeometry(R+.2,R+.2,.5,48,1,true,-Math.PI/2,Math.PI),stone,CX,.25,ZS,false);
  for(let i=0;i<40;i++){const a=-Math.PI/2+(i+.5)/40*Math.PI;box(B,.1,.1,.12,stone,CX+Math.sin(a)*(R+.18),F+.08,ZS+Math.cos(a)*(R+.18),.01);}}
 {const rd=new THREE.Group();rd.position.set(CX,0,ZS+R+.55);B.add(rd);add(rd,new THREE.CylinderGeometry(1.1,1.1,2.8,24,1,true),glass,0,1.5,0,false);add(rd,new THREE.CylinderGeometry(1.25,1.25,.3,24),brass,0,3.0,0);add(rd,new THREE.CylinderGeometry(1.2,1.2,.08,24),stone,0,.12,0);
  for(let i=0;i<4;i++){const w=box(rd,2.1,2.6,.04,glass,0,.15,0,.005);w.rotation.y=i*Math.PI/4;}add(rd,new THREE.CylinderGeometry(.05,.05,2.6,8),brass,0,1.45,0);
  const cn=add(rd,new THREE.CylinderGeometry(1.8,1.8,.18,24,1,false,-Math.PI/2,Math.PI),ink,0,3.3,-.4,false);}
 // the left face: a tall arched black-steel window over both floors, fluted pilasters, planters
 const flute=canvas(64,64,(c,w,h)=>{c.fillStyle='#F6F1E8';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const g=c.createLinearGradient(x,0,x+16,0);g.addColorStop(0,'rgba(120,105,85,.3)');g.addColorStop(.5,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(120,105,85,.3)');c.fillStyle=g;c.fillRect(x,0,16,h);}});
 const fl=mat('#fff',{map:flute,rough:.6});
 const archWin=(p,x,y,z,ry,w,h,cols,rows)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h-w/2);sh.absarc(0,h-w/2,w/2,0,Math.PI,false);sh.lineTo(-w/2,0);
  const wt=canvas(128,256,(c,W2,H)=>{const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#FFE6BC');gr.addColorStop(1,'#F6C892');c.fillStyle=gr;c.fillRect(0,0,W2,H);c.strokeStyle='#211E1B';c.lineWidth=4;for(let i=1;i<cols;i++){c.beginPath();c.moveTo(i*W2/cols,0);c.lineTo(i*W2/cols,H);c.stroke();}for(let i=1;i<rows;i++){c.beginPath();c.moveTo(0,i*H/rows);c.lineTo(W2,i*H/rows);c.stroke();}});
  const sg=new THREE.ShapeGeometry(sh,24);const uv=sg.attributes.uv,ps=sg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+w/2)/w,ps.getY(i)/h);
  add(g,sg,new THREE.MeshStandardMaterial({map:wt,emissive:'#FFD9A0',emissiveMap:wt,emissiveIntensity:.55,roughness:.15,metalness:.2}),0,0,.02,false);
  const fr=add(g,new THREE.TorusGeometry(w/2+.06,.07,8,24,Math.PI),ink,0,h-w/2,.05,false);for(const s of [-1,1])box(g,.12,h-w/2,.12,ink,s*(w/2+.06),0,.05,.01);box(g,w+.3,.14,.4,stone,0,-.12,.15,.02);return g;};
 archWin(B,X0-.02,.6,7.2,-Math.PI/2,2.4,7.2,4,9);
 for(const z of [5.75,8.65]){box(B,.2,2*F-.4,.5,fl,X0-.08,.2,z,.02);box(B,.34,.3,.62,stone,X0-.1,2*F-.32,z,.02);box(B,.34,.3,.62,stone,X0-.1,.0,z,.02);}
 // the back face: arched windows on both floors
 for(const y of [.6,F+.4])for(const x of [17.6,23.0])archWin(B,x,y,ZB-.02,Math.PI,1.6,3.0,3,5);
 // cornice, a curved parapet carrying the name, and the roof lights
 {const cw=footprint(-.35);const hole=footprint(-.05);cw.holes.push(new THREE.Path(hole.getPoints(48).reverse()));const cg=new THREE.ExtrudeGeometry(cw,{depth:.3,bevelEnabled:false,curveSegments:40});cg.rotateX(Math.PI/2);add(B,cg,stone,0,2*F+.75,0,false);}
 {const tt=canvas(2048,128,(c,w,h)=>{c.fillStyle='#F6F1E8';c.fillRect(0,0,w,h);c.fillStyle='#2F4A3E';c.font=`600 78px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.letterSpacing='38px';c.fillText('AFTERHARVEST  STUDIOS',w/2+19,h/2+4);});
  add(B,new THREE.CylinderGeometry(R+.3,R+.3,1.0,48,1,true,-Math.PI/2,Math.PI),new THREE.MeshStandardMaterial({map:tt,roughness:.6}),CX,2*F+1.25,ZS,false);
  for(const [x0,x1,z] of [[X0-.3,X1+.3,ZB-.2]])box(B,x1-x0,1.0,.3,render,(x0+x1)/2,2*F+.75,z,.02);box(B,.3,1.0,ZS-ZB+.2,render,X0-.15,2*F+.75,(ZB+ZS)/2-.1,.02);}
 // the glass barrel vault over the design studio, the glass dome over the lounge, gold ribs
 {const vg=new THREE.CylinderGeometry(3.9,3.9,ZS-2.2-(ZB+.8),32,1,true,Math.PI/2,Math.PI);vg.rotateX(Math.PI/2);const v=add(B,vg,glass,CX,2*F+.9,(ZB+.8+ZS-2.2)/2,false);v.scale.y=.55;
  for(let i=0;i<=6;i++){const z=ZB+.8+i*(ZS-3-ZB)/6;const rb=add(B,new THREE.TorusGeometry(3.9,.06,6,24,Math.PI),brass,CX,2*F+.9,z,false);rb.scale.y=.55;}
  box(B,7.9,.3,ZS-3-ZB,stone,CX,2*F+.75,(ZB+.8+ZS-2.2)/2,.02).scale.set(1,1,1);
  const dm=add(B,new THREE.SphereGeometry(2.9,32,12,0,Math.PI*2,0,Math.PI/2),glass,CX,2*F+.9,ZS+1.1,false);dm.scale.y=.6;for(let i=0;i<8;i++){const rb=add(B,new THREE.TorusGeometry(2.9,.05,6,24,Math.PI),brass,CX,2*F+.9,ZS+1.1,false);rb.rotation.y=i/8*Math.PI;rb.scale.y=.6;}
  add(B,new THREE.SphereGeometry(.22,12,10),brass,CX,2*F+.9+1.75,ZS+1.1,false);}
 // edge posts and a railing along the open right side upstairs
 box(B,.3,2*F,.3,render,X1-.15,0,ZB+.15,.02);
 for(let z=ZB+.4;z<ZS;z+=.9)box(B,.045,.95,.045,BLACK,X1-.25,F+.08,z,.015);box(B,.06,.05,ZS-ZB-.4,BLACK,X1-.25,F+1.03,(ZB+ZS)/2+.2,.02);

 /* ===== SHORT-FORM STUDIO (ground, back): paper rolls, a sweep, ring lights, a sequin wall, a pink-stripe podcast corner ===== */
 {const g=new THREE.Group();g.position.set(17.9,0,ZB+.4);B.add(g);const cols=['#262119','#9A958E','#E4CFA8','#F6B9CB','#BFD8C2','#FBF8F2'];
  for(let i=0;i<cols.length;i++){const r=add(g,new THREE.CylinderGeometry(.14,.14,3.6,14),mat(cols[i],{rough:.9}),0,3.55-i*.18,.05+i*.05,false);r.rotation.z=Math.PI/2;}
  box(g,.1,3.8,.1,mat('#C0392B'),1.95,.0,.0,.01);box(g,.1,3.8,.1,ink,-1.95,0,0,.01);
  const sw=mat('#F2E4C8',{rough:.95,side:DS});add(g,new THREE.PlaneGeometry(3.4,3.3),sw,0,1.85,.18,false);const cv=add(g,new THREE.CylinderGeometry(.6,.6,3.4,16,1,true,Math.PI,Math.PI/2),sw,0,.72,.78,false);cv.rotation.z=Math.PI/2;
  const fl=add(g,new THREE.PlaneGeometry(3.4,1.8),sw,0,.115,2.27,false);fl.rotation.x=-Math.PI/2;
  const st=new THREE.Group();st.position.set(.4,.12,1.9);g.add(st);add(st,new THREE.CylinderGeometry(.22,.22,.05,16),oakL,0,.72,0);for(let k=0;k<4;k++){const a=k*Math.PI/2+.7;const lg=add(st,new THREE.CylinderGeometry(.025,.03,.72,6),oakL,Math.cos(a)*.15,.36,Math.sin(a)*.15,false);lg.rotation.set(Math.sin(a)*.12,0,-Math.cos(a)*.12);}}
 // an octa softbox, a reflector disc, a cart, a director's chair
 {const g=new THREE.Group();g.position.set(15.9,0,1.6);B.add(g);for(let k=0;k<3;k++){const l=add(g,new THREE.CylinderGeometry(.02,.02,1.6,5),mat('#C9CCD0',{metalness:.6}),Math.cos(k*2.1)*.35,.75,Math.sin(k*2.1)*.35,false);l.rotation.set(Math.sin(k*2.1)*.22,0,-Math.cos(k*2.1)*.22);}
  add(g,new THREE.CylinderGeometry(.025,.025,1.4,6),mat('#C9CCD0',{metalness:.6}),0,2.0,0,false);const ob=add(g,new THREE.CylinderGeometry(.85,.3,.5,8),mat('#262119',{rough:.6}),.2,2.7,.3,false);ob.rotation.set(-1.2,0,-.5);const of=add(g,new THREE.CircleGeometry(.84,8),glowM('#FFF6E8',1.5),.38,2.95,.5,false);of.rotation.set(-1.2+Math.PI/2,0,-.5);}
 // the live-selling desk (ref 10): ring lights, a monitor showing the creator, a gold sequin disc wall, a clothes rail
 {const sq=canvas(256,256,(c,w,h)=>{c.fillStyle='#B88A3A';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=(y/16%2)*8;x<w;x+=16){const gr=c.createRadialGradient(x+8,y+6,1,x+8,y+8,9);gr.addColorStop(0,'#FFF0B8');gr.addColorStop(1,'#B8862A');c.fillStyle=gr;c.beginPath();c.arc(x+8,y+8,7.5,0,7);c.fill();}},{rep:[2,2]});
  add(B,new THREE.PlaneGeometry(3.4,3.2),new THREE.MeshStandardMaterial({map:sq,metalness:.75,roughness:.25,emissive:'#6A4A10',emissiveIntensity:.25}),23.2,1.85,ZB+.33,false);
  const d=new THREE.Group();d.position.set(23.2,0,1.0);B.add(d);box(d,2.2,.78,.8,mat('#F7F5F1'),0,0,0,.02);monitor(d,0,.8,-.15,0,(c,w,h)=>{c.fillStyle='#F3E6DE';c.fillRect(0,0,w,h);c.fillStyle='#E9A0AE';c.beginPath();c.arc(w/2,h*.45,h*.2,0,7);c.fill();c.fillStyle='#262119';c.fillRect(w*.38,h*.62,w*.24,h*.38);c.fillStyle='#C0392B';c.fillRect(10,10,52,18);c.fillStyle='#fff';c.font='700 12px sans-serif';c.fillText('LIVE',18,24);},{w:1.0,h:.62});
  for(const k of [-1,1]){add(d,new THREE.CylinderGeometry(.015,.015,1.1,6),ink,k*.9,1.35,-.1,false);const rl=add(d,new THREE.TorusGeometry(.32,.045,10,32),glowM('#FFF8EE',1.9),k*.9,1.95,-.1,false);}
  for(let i=0;i<8;i++)add(d,geo('btl',()=>new THREE.CylinderGeometry(.04,.05,.18,10)),mat(['#F4B6C2','#F2D27A','#BFE3EA','#F7F3EA'][i%4],{rough:.3}),-.8+i*.12,.87,.25);
  officeChair(B,23.2,.09,2.0,Math.PI,'#F4B6C2');
  const rl=new THREE.Group();rl.position.set(24.7,0,-.2);rl.rotation.y=Math.PI/2;B.add(rl);for(const k of [-1,1])box(rl,.06,1.8,.06,ink,k*1.2,0,0,.01);const bar=add(rl,new THREE.CylinderGeometry(.025,.025,2.5,8),ink,0,1.75,0,false);bar.rotation.z=Math.PI/2;
  for(let i=0;i<9;i++){const g=box(rl,.06,.8,.45,mat(['#F4B6C2','#F7F3EA','#262119','#BFD8C2','#E8C66E'][i%5],{rough:.9}),-1.0+i*.25,.9,0,.04);g.rotation.y=.3;}}
 // the pink-stripe podcast corner (ref 8): a desk, a mic, a laptop, cameras on red tripods, smiley discs, a script neon, posters
 {const d=new THREE.Group();d.position.set(16.8,0,2.6);d.rotation.y=Math.PI/2;B.add(d);box(d,1.7,.78,.75,oakL,0,0,0,.02);macbook(d,-.2,.8,0,0);add(d,new THREE.CylinderGeometry(.05,.05,.3,10),ink,.4,.95,-.1).rotation.z=.4;add(d,new THREE.SphereGeometry(.08,10,8),ink,.48,1.12,-.1);
  officeChair(B,16.25,.09,2.6,Math.PI/2,'#3A3842');
  for(const k of [-1,1]){const tg=new THREE.Group();tg.position.set(18.4,0,2.6+k*.9);B.add(tg);for(let i=0;i<3;i++){const a=i*2.1;const l=add(tg,new THREE.CylinderGeometry(.015,.015,1.2,5),mat('#C0392B'),Math.cos(a)*.18,.58,Math.sin(a)*.18,false);l.rotation.set(Math.sin(a)*.15,0,-Math.cos(a)*.15);}box(tg,.3,.2,.16,ink,0,1.18,0,.03);}
  const sm=canvas(128,128,(c,w,h)=>{c.fillStyle='#F05A94';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle='#262119';c.beginPath();c.arc(44,52,7,0,7);c.arc(84,52,7,0,7);c.fill();c.lineWidth=7;c.strokeStyle='#262119';c.beginPath();c.arc(64,66,30,.2,Math.PI-.2);c.stroke();});
  for(const [z,y,s] of [[.4,2.6,.5],[3.1,1.9,.36]]){const m=add(B,new THREE.CircleGeometry(s,24),mat('#fff',{map:sm}),X0+.33,y,z,false);m.rotation.y=Math.PI/2;}
  const ne=add(B,new THREE.PlaneGeometry(1.8,.5),neon('trending','#FF5FA2'),X0+.34,3.0,1.7,false);ne.rotation.y=Math.PI/2;
  for(const [z,y,c1] of [[-.6,1.9,'#BFD8C2'],[1.0,1.7,'#F2D27A'],[3.4,2.9,'#7FB3D5']])framed(B,X0+.34,y,z,.8,.65,Math.PI/2,canvas(128,96,(c,w,h)=>{c.fillStyle=c1;c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font='700 18px sans-serif';c.fillText('EP. '+(1+rnd()*40|0),10,30);c.beginPath();c.arc(90,60,18,0,7);c.fill();}),'#262119');
  rug(B,17.0,.09,2.6,2.4,1.8,canvas(128,128,(c,w,h)=>{c.fillStyle='#C9CF8E';c.fillRect(0,0,w,h);for(let i=0;i<2000;i++){c.fillStyle=rnd()<.5?'#B6BC7A':'#D8DDA2';c.fillRect(rnd()*w,rnd()*h,2,4);}}));}
 // a disco ball and lights
 {add(B,new THREE.CylinderGeometry(.01,.01,.8,4),ink,20.6,F-.8,1.6,false);const db=add(B,new THREE.IcosahedronGeometry(.32,2),mat('#E4E8EE',{rough:.15,metalness:.95,flatShading:true}),20.6,F-1.3,1.6,false);A.disco=db;}
 {const l=new THREE.PointLight('#FFE6D2',1.4,11,1.4);l.position.set(20.3,3.0,1.2);B.add(l);}

 /* ===== RECEPTION AND CAFE (ground, front): a round slatted desk, raised letters, a brick corner, a coffee bar ===== */
 {const dg=new THREE.Group();dg.position.set(CX+.6,.09,7.8);B.add(dg);const rr=1.25;
  for(let i=0;i<36;i++){const a=-Math.PI*.15+i/35*Math.PI*1.3;box(dg,.09,1.02,.12,mat('#F6F1E8',{rough:.55}),Math.sin(a)*rr,0,Math.cos(a)*rr,.02).rotation.y=a;}
  add(dg,new THREE.TorusGeometry(rr+.02,.12,8,40,Math.PI*1.35),mat('#F2EEE8',{rough:.2}),0,1.08,0,false).rotation.set(Math.PI/2,0,Math.PI/2-Math.PI*.15+Math.PI);
  add(dg,new THREE.CylinderGeometry(rr+.14,rr+.14,.06,40,1,false,Math.PI/2-Math.PI*.66,Math.PI*1.32),mat('#F2EEE8',{rough:.15}),0,1.04,0,false);
  macbook(dg,-.3,1.08,-.4,Math.PI+.3);add(dg,new THREE.CylinderGeometry(.18,.15,.3,14),mat('#DDE6EA',{transparent:true,opacity:.6}),.5,1.2,-.6);for(let i=0;i<8;i++)add(dg,geo('blos',()=>new THREE.SphereGeometry(.08,8,6)),mat(i%3?'#F4B6C2':'#7F9A62'),.5+(rnd()-.5)*.3,1.45+rnd()*.25,-.6+(rnd()-.5)*.3,false);
  // the curved slatted screen behind
  for(let i=0;i<30;i++){const a=Math.PI*.6+i/29*Math.PI*.8;box(dg,.06,2.2,.1,mat('#F1EADF',{rough:.6}),Math.sin(a)*2.4,0,Math.cos(a)*2.4,.02).rotation.y=a;}}
 // raised letters on the partition, over the opening
 {const t=canvas(1024,160,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#2F4A3E';c.font=`600 112px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.letterSpacing='18px';c.fillText('AFTERHARVEST',w/2+9,h/2+6);});
  add(B,new THREE.PlaneGeometry(5.6,.88),new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.3,roughness:.4,metalness:.3}),CX,3.25,ZP+.14,false);}
 // the brick corner (ref 7): a warm script neon, two leather club chairs, a record player on crates, a mic stand, a ukulele, bulb pendants
 {const ne=add(B,new THREE.PlaneGeometry(2.2,.62),neon('stay curious','#FFC46A'),X0+.34,2.5,6.9,false);ne.rotation.y=Math.PI/2;
  const club=(z,ry)=>{const g=new THREE.Group();g.position.set(16.3,.09,z);g.rotation.y=ry;B.add(g);const lm=mat('#6B4A2A',{rough:.55});box(g,.85,.42,.8,lm,0,.12,0,.12);box(g,.85,.75,.22,lm,0,.4,-.3,.14);for(const k of [-1,1])box(g,.2,.55,.78,lm,k*.4,.12,0,.1);for(const k of [-1,1])for(const j of [-1,1])box(g,.06,.12,.06,'#3A2418',k*.32,0,j*.3,.01);};
  club(5.6,Math.PI/2+.25);club(8.2,Math.PI/2-.25);
  {const g=new THREE.Group();g.position.set(15.9,.09,6.9);B.add(g);for(let k=0;k<2;k++)box(g,.6,.4,.6,mat('#fff',{map:woodTex('#B98A5E',2,'crt')}),0,k*.4,0,.02);box(g,.55,.12,.5,mat('#3A3A3E'),0,.8,0,.02);add(g,new THREE.CylinderGeometry(.2,.2,.02,24),ink,0,.93,0);}
  {add(B,new THREE.CylinderGeometry(.02,.02,1.5,6),mat('#C9CCD0',{metalness:.7}),17.0,.84,9.2);add(B,new THREE.CylinderGeometry(.06,.05,.18,10),mat('#C9CCD0',{metalness:.7}),17.0,1.65,9.2);}
  for(const z of [5.9,7.9]){add(B,new THREE.CylinderGeometry(.008,.008,1.2,4),ink,16.9,F-.95,z,false);add(B,geo('pbulb',()=>new THREE.SphereGeometry(.09,10,8)),glowM('#FFD8A0',2.2),16.9,F-1.6,z,false);}}
 // the coffee bar along the right of the partition, with pastel cups and a menu board
 {const g=new THREE.Group();g.position.set(23.6,.09,ZP+.55);B.add(g);box(g,2.8,.95,.6,sage,0,0,0,.03);box(g,2.9,.06,.7,mat('#F2EEE8',{rough:.15}),0,.95,0,.01);box(g,.55,.5,.4,mat('#C9CCD0',{metalness:.7,rough:.3}),-.8,1.0,-.05,.04);
  for(let i=0;i<5;i++)add(g,geo('cup2',()=>new THREE.CylinderGeometry(.06,.05,.12,12)),mat(['#F4B6C2','#BFD8C2','#F2D27A','#C7B8E0','#F7F3EA'][i]),.1+i*.2,1.07,.1);
  const mb=canvas(256,160,(c,w,h)=>{c.fillStyle='#262119';c.fillRect(0,0,w,h);c.fillStyle='#F7F3EA';c.font=`600 22px ${SERIF}`;c.fillText('Today',18,34);c.font='16px sans-serif';['iced matcha','oat flat white','brown sugar latte','cold brew'].forEach((t,i)=>c.fillText(t,18,64+i*24));});add(g,new THREE.PlaneGeometry(1.4,.9),mat('#fff',{map:mb}),.4,2.1,-.28,false);}
 // banana plants in big urns by the glass, a cloud sofa along the curve, bubble pendants
 for(const [x,z] of [[16.4,10.6],[24.2,10.6]]){add(B,new THREE.CylinderGeometry(.42,.3,.75,16),mat('#C9B79C',{rough:.9}),x,.45,z);PL.palm2(B,x,.8,z,2.6);}
 {const s=new THREE.Group();s.position.set(CX,.09,ZS);B.add(s);const bm=mat('#F3EDE3',{map:X.boucle,rough:1});for(let i=0;i<7;i++){const a=-Math.PI*.38+i/6*Math.PI*.76;const p=new THREE.Group();p.position.set(Math.sin(a)*(R-.75),0,Math.cos(a)*(R-.75));p.rotation.y=a+Math.PI;s.add(p);box(p,.9,.45,.8,bm,0,.08,0,.2);box(p,.9,.55,.25,bm,0,.4,-.32,.12);}
  for(let i=0;i<5;i++){const a=-Math.PI*.3+i/4*Math.PI*.6,r=R-2.0;add(s,new THREE.CylinderGeometry(.008,.008,1.3,4),ink,Math.sin(a)*r,F-.75,Math.cos(a)*r,false);add(s,geo('bubl',()=>new THREE.SphereGeometry(.22,14,10)),new THREE.MeshStandardMaterial({color:'#FFF6E8',emissive:'#FFE0B0',emissiveIntensity:.9,transparent:true,opacity:.92}),Math.sin(a)*r,F-1.5-(i%2)*.25,Math.cos(a)*r,false);}}
 {const l=new THREE.PointLight('#FFE2BC',1.5,12,1.4);l.position.set(20.3,3.0,9.0);B.add(l);}
 // a spiral stair up to the lounge
 {const cx=17.4,cz=6.9,N=15;add(B,new THREE.CylinderGeometry(.07,.07,F+.9,10),ink,cx,(F+.9)/2,cz);for(let i=0;i<N;i++){const a=i*.42+.6,g=new THREE.Group();g.position.set(cx,.09+(i+1)*(F/N),cz);g.rotation.y=a;B.add(g);box(g,.34,.05,1.15,oakL,0,0,.6,.01);add(g,geo('spb2',()=>new THREE.CylinderGeometry(.012,.012,.85,5)),ink,0,.45,1.15,false);}}

 /* ===== DESIGN STUDIO (upper, back): a sculpted desk, pink chairs, pendants, a table of swatches, pinned thumbnails ===== */
 const y1=F+.08;
 {const pins=canvas(1024,256,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<22;i++){const x=10+(i%11)*92,y=10+Math.floor(i/11)*120;c.fillStyle='#FBF8F2';c.fillRect(x,y,84,104);const hue=['#F4B6C2','#BFD8C2','#F2D27A','#7FB3D5','#E86A9A','#C7B8E0','#262119'][i%7];c.fillStyle=hue;c.fillRect(x+6,y+6,72,46);c.fillStyle='#262119';c.fillRect(x+6,y+60,60,6);c.fillRect(x+6,y+72,40,6);c.fillStyle='#C0392B';c.beginPath();c.arc(x+42,y+4,4,0,7);c.fill();}});
  add(B,new THREE.PlaneGeometry(8.4,2.1),new THREE.MeshStandardMaterial({map:pins,transparent:true,alphaTest:.3,roughness:.8}),CX,y1+2.6,ZB+.33,false);}
 // the sculpted curving desk (ref 15) with a pink leather swivel chair
 {const g=new THREE.Group();g.position.set(17.6,y1,.2);B.add(g);const cm=mat('#D8C2A4',{rough:.6});const sh=new THREE.Shape();sh.moveTo(-1.3,-.4);sh.bezierCurveTo(-.4,-.7,.6,-.2,1.4,-.5);sh.lineTo(1.5,.2);sh.bezierCurveTo(.6,.5,-.4,0,-1.3,.35);sh.lineTo(-1.3,-.4);
  const tg=new THREE.ExtrudeGeometry(sh,{depth:.1,bevelEnabled:true,bevelSize:.04,bevelThickness:.03,bevelSegments:3});tg.rotateX(Math.PI/2);add(g,tg,cm,0,.82,0,false);
  const lg=add(g,new THREE.TorusGeometry(.4,.12,10,24,Math.PI),cm,-1.0,.4,0,false);lg.rotation.y=Math.PI/2;box(g,.24,.82,.5,cm,1.2,0,-.15,.1);
  macbook(g,.0,.86,-.1,0);add(g,new THREE.CylinderGeometry(.03,.05,.4,8),brass,.9,1.05,-.2);const ls=add(g,new THREE.ConeGeometry(.14,.18,14,1,true),brass,.9,1.28,-.12,false);ls.rotation.x=.6;
  officeChair(B,17.6,y1,1.15,Math.PI,'#E8A0A8');}
 // pendant cluster in pink and cream over the desk
 for(const [x,z,h,c] of [[17.0,.3,1.1,'#E8A0A8'],[17.7,-.2,1.5,'#F3E6D2'],[18.3,.5,.9,'#D9A08A'],[17.4,.9,1.8,'#F6D3CC']]){add(B,new THREE.CylinderGeometry(.008,.008,h,4),ink,x,2*F-h/2,z,false);add(B,new THREE.ConeGeometry(.26,.32,16,1,true),new THREE.MeshStandardMaterial({color:c,side:DS,roughness:.6,emissive:'#FFE0C0',emissiveIntensity:.25}),x,2*F-h-.1,z,false);add(B,geo('pbulb',()=>null),glowM('#FFE2B0',2.0),x,2*F-h-.2,z,false);}
 // the swatch table with pink horseshoe chairs and a ribbed pouf (ref 3)
 {const g=new THREE.Group();g.position.set(22.3,y1,.6);B.add(g);box(g,2.4,.06,1.3,oakL,0,.78,0,.02);for(const a of [-1,1])for(const b of [-1,1])box(g,.08,.78,.08,oakL,a*1.1,0,b*.55,.01);
  for(let i=0;i<4;i++){const sw=canvas(64,128,(c,w,h)=>{for(let k=0;k<8;k++){c.fillStyle=`hsl(${(i*90+k*40)%360},60%,${55+k*3}%)`;c.fillRect(0,k*16,w,16);}});add(g,new THREE.PlaneGeometry(.3,.5),mat('#fff',{map:sw}),-.8+i*.5,.82,(i%2-.5)*.4,false).rotation.set(-Math.PI/2,0,(rnd()-.5)*.6);}
  const hs=(x,z,ry)=>{const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry;g.add(c);const pv=mat('#D98A92',{rough:.95});box(c,.6,.4,.55,pv,0,.05,0,.14);const bk=add(c,new THREE.TorusGeometry(.3,.1,10,20,Math.PI*1.2),pv,0,.6,-.05,false);bk.rotation.set(Math.PI/2,0,-Math.PI*.1-Math.PI/2+Math.PI);};
  hs(-.7,-.95,0);hs(.7,-.95,0);hs(-.7,.95,Math.PI);hs(.7,.95,Math.PI);
  for(let i=0;i<4;i++)add(g,new THREE.CylinderGeometry(.32-i*.01,.32,.12,20),mat('#E8B4B0',{rough:.95}),1.6,.06+i*.12,.0);}
 // a corkboard on an easel with sketches, a wavy mirror, a credenza of material samples, a fluffy rug, plants
 {const g=new THREE.Group();g.position.set(24.4,y1,2.6);g.rotation.y=-Math.PI/2-.3;B.add(g);for(const k of [-1,1]){const l=box(g,.05,1.9,.05,oakL,k*.6,0,0,.01);l.rotation.z=k*-.05;}const cb=canvas(256,192,(c,w,h)=>{c.fillStyle='#C9A27A';c.fillRect(0,0,w,h);for(let i=0;i<10;i++){c.fillStyle=['#FBF8F2','#F4B6C2','#BFD8C2'][i%3];const x=10+(i%5)*48,y=10+Math.floor(i/5)*90;c.fillRect(x,y,40,74);c.strokeStyle='#262119';c.beginPath();c.moveTo(x+8,y+20);c.bezierCurveTo(x+30,y+10,x+10,y+50,x+30,y+60);c.stroke();}});add(g,new THREE.PlaneGeometry(1.3,1.0),mat('#fff',{map:cb}),0,1.45,.04,false);}
 {const mr=canvas(128,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#F2EEF4';c.beginPath();for(let y=0;y<=h;y+=4)c.lineTo(10+Math.sin(y*.08)*8,y);for(let y=h;y>=0;y-=4)c.lineTo(w-10+Math.sin(y*.08)*8,y);c.fill();c.fillStyle='#DCE4EA';c.beginPath();for(let y=10;y<=h-10;y+=4)c.lineTo(24+Math.sin(y*.08)*8,y);for(let y=h-10;y>=10;y-=4)c.lineTo(w-24+Math.sin(y*.08)*8,y);c.fill();});
  const m=add(B,new THREE.PlaneGeometry(.9,2.0),new THREE.MeshStandardMaterial({map:mr,transparent:true,alphaTest:.3,metalness:.5,roughness:.1}),X0+.34,y1+1.15,2.6,false);m.rotation.y=Math.PI/2;}
 {const g=new THREE.Group();g.position.set(X0+.65,y1,-.6);g.rotation.y=Math.PI/2;B.add(g);box(g,2.0,.7,.5,walnut,0,0,0,.02);for(let i=0;i<5;i++)box(g,.3,.4,.04,['#F2EEE8','#262119','#B98A5E','#9DB397','#E8B4B0'][i],-.7+i*.34,.72,.05,.005).rotation.x=-.25;}
 rug(B,22.3,y1+.01,.6,3.4,2.4,canvas(128,128,(c,w,h)=>{c.fillStyle='#F2E4DE';c.fillRect(0,0,w,h);for(let i=0;i<3000;i++){c.fillStyle=rnd()<.5?'#FBF2EE':'#E6D2CA';c.fillRect(rnd()*w,rnd()*h,2,3);}}));
 hangingPlant(B,24.4,2*F-.05,-.8,1.0);PL.pot(B,15.9,y1,3.4,.26,.42,'cream');PL.monstera2(B,15.9,y1+.42,3.4,.9);
 {const l=new THREE.PointLight('#FFF0DC',1.4,11,1.4);l.position.set(20.3,F+3.0,1.2);B.add(l);}

 /* ===== GAMES LOUNGE (upper, front, under the dome): arcade cabinets, air hockey, a bulb ring chandelier, velvet chairs ===== */
 const arcade=(x,col,scr)=>{const g=new THREE.Group();g.position.set(x,y1,ZP+.55);B.add(g);const cm=mat(col,{rough:.5});box(g,.8,1.9,.7,cm,0,0,0,.05);const sc=add(g,new THREE.PlaneGeometry(.6,.48),new THREE.MeshBasicMaterial({map:canvas(128,96,(c,w,h)=>{c.fillStyle='#14102A';c.fillRect(0,0,w,h);c.fillStyle=scr;for(let i=0;i<12;i++)c.fillRect(rnd()*w,rnd()*h,8,8);c.fillStyle='#FFF';c.font='700 14px monospace';c.fillText('1UP',8,16);}),color:new THREE.Color(1.4,1.4,1.4)}),0,1.35,.36,false);sc.rotation.x=-.15;
  box(g,.82,.3,.5,cm,0,1.0,.3,.04).rotation.x=.5;add(g,new THREE.PlaneGeometry(.8,.22),glowM(scr,1.6),0,1.82,.36,false);for(const k of [-1,1])add(g,new THREE.SphereGeometry(.04,8,6),glowM(k<0?'#FF4060':'#40C0FF',1.6),k*.15,1.2,.48,false);};
 arcade(16.2,'#3A55C8','#FFD23A');arcade(17.1,'#E8403A','#3AE8C8');arcade(23.5,'#F2C14E','#FF5FA2');arcade(24.4,'#2F8A5A','#FFFFFF');
 {const g=new THREE.Group();g.position.set(CX,y1,8.6);g.rotation.y=Math.PI/2;B.add(g);box(g,2.4,.75,1.3,mat('#2A2A30'),0,0,0,.04);add(g,new THREE.PlaneGeometry(2.2,1.1),mat('#fff',{map:canvas(256,128,(c,w,h)=>{c.fillStyle='#EAF4FA';c.fillRect(0,0,w,h);c.strokeStyle='#E8403A';c.lineWidth=4;c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.beginPath();c.arc(w/2,h/2,24,0,7);c.stroke();c.strokeStyle='#3A55C8';c.strokeRect(0,h/2-22,10,44);c.strokeRect(w-10,h/2-22,10,44);}),rough:.1}),0,.77,0,false).rotation.x=-Math.PI/2;
  for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.09,.09,.08,16),mat(k<0?'#E8403A':'#3A55C8'),k*.7,.82,0);add(g,new THREE.CylinderGeometry(.06,.06,.02,16),mat('#262119'),.2,.79,.1);for(const a of [-1,1])for(const b of [-1,1])box(g,.12,.7,.12,mat('#1E1E22'),a*1.05,0,b*.5,.02);}
 // velvet swivel chairs and a ribbed peach sofa round the curve, an amber acrylic screen, an acrylic table on white blocks
 const swivel=(x,z,ry,col)=>{const g=new THREE.Group();g.position.set(x,y1,z);g.rotation.y=ry;B.add(g);const vm=mat(col,{rough:.95});add(g,new THREE.CylinderGeometry(.42,.38,.4,20),vm,0,.4,0);const bk=add(g,new THREE.CylinderGeometry(.44,.44,.5,20,1,true,Math.PI*.6,Math.PI*.8),new THREE.MeshStandardMaterial({color:col,roughness:.95,side:DS}),0,.82,0,false);add(g,new THREE.CylinderGeometry(.05,.05,.2,8),brass,0,.1,0);add(g,new THREE.CylinderGeometry(.3,.3,.03,16),brass,0,.02,0);};
 swivel(17.6,10.4,.8,'#D9506A');swivel(23.0,10.4,-.8,'#E88AA0');swivel(18.4,12.4,2.4,'#2E5A4A');
 {const s=new THREE.Group();s.position.set(CX+1.4,y1,ZS+2.4);s.rotation.y=-.3;B.add(s);const pm=mat('#F0B48E',{rough:.9});for(let i=0;i<7;i++){add(s,new THREE.CylinderGeometry(.17,.17,.75,14),pm,-1.05+i*.35,.32,0,false).rotation.x=Math.PI/2;}box(s,2.5,.5,.25,pm,0,.35,-.4,.12);}
 {const sc=add(B,new THREE.PlaneGeometry(1.8,1.7),new THREE.MeshPhysicalMaterial({color:'#F2A93A',transparent:true,opacity:.55,roughness:.05,side:DS,depthWrite:false}),24.2,y1+.95,7.6,false);sc.rotation.y=-Math.PI/2+.4;}
 {const g=new THREE.Group();g.position.set(20.4,y1,11.0);B.add(g);for(const k of [-1,1])box(g,.35,.4,.7,mat('#F7F5F1'),k*.55,0,0,.03);add(g,new THREE.BoxGeometry(1.6,.05,.9),new THREE.MeshPhysicalMaterial({color:'#EAF6F8',transparent:true,opacity:.4,roughness:.02}),0,.43,0,false);
  add(g,new THREE.TorusKnotGeometry(.09,.03,48,8),mat('#C77EE0',{metalness:.6,rough:.2}),-.3,.55,.1,false);box(g,.3,.08,.08,mat('#3A9AE8',{metalness:.5}),.3,.47,-.1,.03);}
 rug(B,CX,y1+.01,9.0,5.0,4.0,canvas(128,128,(c,w,h)=>{for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){c.fillStyle=((x+y)/8)%2?'#262119':'#F3EDE3';c.fillRect(x,y,8,8);c.fillStyle=((x+y)/8)%2?'#F3EDE3':'#262119';c.beginPath();c.moveTo(x,y+4);c.lineTo(x+4,y);c.lineTo(x+8,y);c.fill();}},{rep:[3,3]}),{shape:'round'});
 // the ring chandelier of bulbs under the dome (ref 14)
 {const ch=new THREE.Group();ch.position.set(CX,2*F+.3,ZS+1.1);B.add(ch);A.ring=ch;add(ch,new THREE.CylinderGeometry(.01,.01,1.0,4),ink,0,.5,0,false);for(const [r,y,n] of [[1.4,-.5,18],[.9,-.8,12]]){add(ch,new THREE.TorusGeometry(r,.03,6,40),brass,0,y,0,false).rotation.x=Math.PI/2;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;add(ch,new THREE.CylinderGeometry(.006,.006,.25,4),ink,Math.cos(a)*r,y-.12,Math.sin(a)*r,false);add(ch,geo('rbulb2',()=>new THREE.SphereGeometry(.07,10,8)),glowM('#FFE6B0',2.4),Math.cos(a)*r,y-.28,Math.sin(a)*r,false);}}}
 {const tv=add(B,new THREE.PlaneGeometry(2.4,1.35),new THREE.MeshBasicMaterial({map:canvas(256,144,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#1E4A3A');g.addColorStop(1,'#3A8A5A');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#F2D27A';c.font='700 22px sans-serif';c.fillText('LIVE IN 3 DAYS',20,40);c.fillStyle='#fff';c.font='16px sans-serif';c.fillText('the watch party',20,70);})}),CX,y1+2.6,ZP+.14,false);box(B,2.5,1.45,.06,ink,CX,y1+1.9,ZP+.1,.02);}
 {const l=new THREE.PointLight('#FFE4C8',1.5,12,1.4);l.position.set(20.3,F+3.0,9.0);B.add(l);}

 /* ===== the main building: a lighting truss over the filming studio, an ON AIR box, a skylight lantern on the roof ===== */
 {const g=new THREE.Group();g.position.set(-9.8,F-1.15,0);B.add(g);const al=mat('#D4D8DC',{metalness:.7,rough:.3});const truss=(len,x,z,ry)=>{const t=new THREE.Group();t.position.set(x,0,z);t.rotation.y=ry;g.add(t);for(const a of [-1,1])for(const b of [-1,1]){const r=add(t,geo('trs'+len,()=>new THREE.CylinderGeometry(.025,.025,len,5)),al,0,a*.14,b*.14,false);r.rotation.z=Math.PI/2;}for(let i=0;i<len/.3;i++){const d=add(t,geo('trd',()=>new THREE.CylinderGeometry(.012,.012,.4,4)),al,-len/2+i*.3,0,.14,false);d.rotation.z=.8*(i%2?1:-1);}};
  truss(9,0,-2.6,0);truss(9,0,2.2,0);truss(4.8,-4.4,-.2,Math.PI/2);truss(4.8,4.4,-.2,Math.PI/2);
  for(const [x,z] of [[-3,-2.6],[0,-2.6],[3,-2.6],[-2,2.2],[2,2.2]]){const f=new THREE.Group();f.position.set(x,-.25,z);g.add(f);box(f,.3,.36,.42,mat('#2A2A2E',{rough:.5}),0,-.18,0,.04);add(f,new THREE.CircleGeometry(.14,16),glowM('#FFF2D8',1.8),0,-.02,.22,false);f.rotation.x=z<0?.5:-.5;}
  for(const z of [-2.6,2.2])add(g,new THREE.CylinderGeometry(.008,.008,1.0,4),ink,0,.6,z,false);}
 {const ob=new THREE.Group();ob.position.set(-4.95,2.6,1.2);ob.rotation.y=-Math.PI/2;B.add(ob);box(ob,.9,.34,.12,mat('#2A2A2E'),0,0,0,.03);add(ob,new THREE.PlaneGeometry(.8,.26),new THREE.MeshBasicMaterial({map:canvas(256,80,(c,w,h)=>{c.fillStyle='#E8403A';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='800 46px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ON AIR',w/2,h/2+2);}),color:new THREE.Color(1.6,1.6,1.6)}),0,.17,.065,false);}
 {const R0=new THREE.Group();R0.position.set(-1.0,2*F+.45,-2.4);B.add(R0);box(R0,9.0,.4,2.6,mat('#F4EFE6'),0,0,0,.04);const lg=new THREE.CylinderGeometry(1.25,1.25,8.6,24,1,true,Math.PI/2,Math.PI);lg.rotateZ(Math.PI/2);const L=add(R0,lg,glass,0,.4,0,false);L.scale.set(1,.7,1);
  for(let i=0;i<=8;i++){const rb=add(R0,new THREE.TorusGeometry(1.25,.04,6,16,Math.PI),ink,-4.3+i*1.075,.4,0,false);rb.rotation.y=Math.PI/2;rb.scale.set(1,.7,1);}
  for(const y of [F-.06])add(B,new THREE.PlaneGeometry(8.6,2.0),glowM('#F4F8FB',1.25),-1.0,2*F-.06,-2.4,false).rotation.x=Math.PI/2;}

 A.wingSpots={
  juno:{x:17.9,y:.09,z:.9,ry:Math.PI*.1,room:'reels',shot:'right'},
  tia:{x:CX+.6,y:.09,z:7.3,ry:-Math.PI/2-.4,room:'cafe',stand:1,shot:'right'},
  mika:{x:17.6,y:F+.09,z:1.15,ry:Math.PI,room:'design',seat:.6,shot:'right'},
  zed:{x:16.65,y:F+.09,z:5.5,ry:Math.PI,room:'games',stand:1,shot:'right'}};
 return A;}
export function stepWing(A,t){if(A.disco)A.disco.rotation.y=t*.6;if(A.ring)A.ring.rotation.y=t*.08;}
// a little parked car for the lot, after Thea's watercolour cars: a rounded body, a glass cabin, white-wall tyres
export function car(p,x,z,ry,col,kind='beetle'){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;p.add(g);const cm=mat(col,{rough:.3,metalness:.2}),gl=mat('#A9C8D8',{rough:.05,metalness:.3}),tyre=mat('#2A2624',{rough:.8}),chrome=mat('#E4E6E8',{metalness:.9,rough:.2});
 if(kind==='van'){box(g,1.7,1.5,3.6,cm,0,.42,0,.35);box(g,1.72,.55,3.0,gl,0,1.25,-.1,.15);box(g,1.74,.1,3.62,mat('#FBF8F2'),0,1.15,0,.05);box(g,1.6,.18,3.4,mat('#FBF8F2'),0,1.92,0,.08);}
 else if(kind==='pickup'){box(g,1.6,.75,3.8,cm,0,.42,0,.25);box(g,1.5,.75,1.3,cm,0,1.1,.55,.22);box(g,1.52,.5,1.0,gl,0,1.2,.55,.12);box(g,1.5,.3,1.6,mat('#3A3530'),0,1.0,-1.0,.05);}
 else{const sh=new THREE.SphereGeometry(1,24,14);sh.scale(.85,.62,1.75);add(g,sh,cm,0,.82,0,false);const cb=new THREE.SphereGeometry(1,20,12,0,Math.PI*2,0,Math.PI/2);cb.scale(.72,.62,1.0);add(g,cb,gl,0,1.08,-.12,false);box(g,1.6,.45,3.1,cm,0,.42,0,.22);}
 for(const [a,b] of [[-1,1],[1,1],[-1,-1],[1,-1]]){const w=add(g,geo('tyre',()=>new THREE.CylinderGeometry(.36,.36,.26,18)),tyre,a*.8,.36,b*1.15,false);w.rotation.z=Math.PI/2;const h=add(g,geo('hub',()=>new THREE.CylinderGeometry(.18,.18,.27,14)),mat('#F4F1EA'),a*.8,.36,b*1.15,false);h.rotation.z=Math.PI/2;}
 for(const s of [-1,1]){add(g,geo('hl',()=>new THREE.SphereGeometry(.12,10,8)),mat('#FFF6DC',{emissive:'#FFE9B0',emissiveIntensity:.5}),s*.48,.72,kind==='van'?1.82:1.72,false);}box(g,1.5,.1,.12,chrome,0,.36,kind==='van'?1.84:1.78,.04);box(g,1.5,.1,.12,chrome,0,.36,-1.8,.04);return g;}
