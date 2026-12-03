// The Content studio's main building, renovated to match the new wing (Thea 12-03: "really renovate the main building").
// Outside: white render, fluted pilasters, a stone base and cornice, arched black-steel windows, stone corner piers, a curved
// glass bay on the left end over both floors, and a carved pediment with the name in place of the black sign.
// Inside, from her refs (inspo/studio/REFS.md): the filming studio becomes a soundstage with a sitcom living-room set and a
// bookcase podcast set (refs 1, 2); the lounge gets a ribbed peach sofa, rose boucle chairs and banana plants (refs 4, 5);
// the tech lab gets hex acoustic panels and a ping-pong table; the slides room gets a workshop table facing a big screen
// (ref 11); the email room gets candles, pleated lamps and bird prints (ref 16); the strategy room gets a wall of pinned
// concept prints and a table buried in papers (ref 17). Everything is in B-local units, like building.js.
import * as THREE from 'three';
import {rnd,canvas,woodTex,plasterTex,mat,geo,rbox,add,box} from './kit.js?v=1203031339';
import * as PL from './plants.js?v=1203031339';
import {tx,F,W,D,BLACK,chair,rug,pendant,plantPot,smallPlant,books,camera,softbox} from './building.js?v=1203031339';
import {cityWindow,framed,hangingPlant,officeChair,bookStack} from './planning_in.js?v=1203031339';

const BACK=-D/2,SERIF="'Fraunces',Georgia,serif";const DS=THREE.DoubleSide;
const glowM=(c,k=1.8)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const neon=(text,col,size=150)=>{const t=canvas(1024,256,(c,W2,H)=>{c.clearRect(0,0,W2,H);c.font=`italic 700 ${size}px 'Caveat','Fraunces',cursive`;c.textAlign='center';c.textBaseline='middle';c.shadowColor=col;c.shadowBlur=26;c.fillStyle=col;c.fillText(text,W2/2,H/2);c.shadowBlur=0;c.fillStyle='#FFFFFF';c.globalAlpha=.75;c.fillText(text,W2/2,H/2);});return new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,color:new THREE.Color(1.6,1.6,1.6)});};
export const BAY={z:1.9,r:2.0};

export function renovateMain(B,A){const X=tx();
 const render=mat('#F6F1E8',{map:plasterTex('#F6F1E8'),bump:.04,rough:.7}),stone=mat('#EDE6DA',{rough:.6}),ink=mat(BLACK,{rough:.35,metalness:.5}),brass=mat('#C9A24B',{rough:.25,metalness:.8}),
  walnut=mat('#fff',{map:woodTex('#6E4630',4,'rnwal'),rough:.45}),oakL=mat('#fff',{map:woodTex('#D2AE84',6,'rnoak'),rough:.5});
 const glass=new THREE.MeshPhysicalMaterial({color:'#D8EAEE',roughness:.04,metalness:.1,transparent:true,opacity:.28,side:DS,depthWrite:false});
 /* ===== OUTSIDE ===== */
 // render skins on the left (split for the bay), right and back, a rusticated stone base, belt courses
 const H=2*F+.45,X0=-W/2-.05,Z0=BAY.z-BAY.r,Z1=BAY.z+BAY.r;
 box(B,.14,H,Z0-(BACK-.17),render,X0,0,(Z0+BACK-.17)/2,.03);box(B,.14,H,(D/2+.17)-Z1,render,X0,0,(Z1+D/2+.17)/2,.03);
 box(B,.14,H,D+.35,render,W/2+.05,0,0,.03);box(B,W+.35,H,.14,render,0,0,BACK-.06,.03);
 const rust=canvas(256,64,(c,w,h)=>{c.fillStyle='#E9E1D3';c.fillRect(0,0,w,h);c.fillStyle='rgba(120,105,85,.4)';for(let y=0;y<h;y+=21){c.fillRect(0,y,w,3);for(let x=((y/21)%2)*40;x<w;x+=80)c.fillRect(x,y,3,21);}},{rep:[8,1]});
 const rm=mat('#fff',{map:rust,rough:.8,bump:.1});
 box(B,W+.6,1.0,.2,rm,0,0,BACK-.18,.02);box(B,.2,1.0,Z0-BACK+.3,rm,X0-.12,0,(Z0+BACK)/2-.15,.02);box(B,.2,1.0,D/2-Z1+.3,rm,X0-.12,0,(Z1+D/2)/2+.15,.02);box(B,.2,1.0,D+.6,rm,W/2+.17,0,0,.02);
 box(B,W+.6,.26,.24,stone,0,F-.2,BACK-.2,.03);
 // a cornice with dentils all round the roof edge, and stone corner piers at the front
 for(const [w,d,x,z] of [[W+1.1,.5,0,BACK-.25],[.5,D+1.1,-W/2-.25,0],[.5,D+1.1,W/2+.25,0]]){box(B,w,.32,d,stone,x,2*F+.05,z,.03);}
 for(let i=0;i<60;i++){const x=-W/2+.2+i*(W-.4)/59;box(B,.12,.12,.14,stone,x,2*F-.08,BACK-.32,.01);}
 for(const x of [-W/2-.1,W/2+.1]){box(B,.9,H+.1,.9,stone,x,0,D/2+.05,.04);box(B,1.05,.3,1.05,stone,x,H+.1,D/2+.05,.03);for(let k=0;k<6;k++)box(B,.94,.04,.94,mat('#DCD3C4'),x,.6+k*1.4,D/2+.05,.005);}
 // fluted pilasters
 const flute=canvas(64,64,(c,w,h)=>{c.fillStyle='#F6F1E8';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const g=c.createLinearGradient(x,0,x+16,0);g.addColorStop(0,'rgba(120,105,85,.3)');g.addColorStop(.5,'rgba(255,255,255,.3)');g.addColorStop(1,'rgba(120,105,85,.3)');c.fillStyle=g;c.fillRect(x,0,16,h);}});
 const fl=mat('#fff',{map:flute,rough:.6});
 const pil=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;B.add(g);box(g,.5,2*F-.4,.2,fl,0,1.0,0,.02);box(g,.66,.3,.32,stone,0,2*F-.4,0,.02);box(g,.66,.2,.32,stone,0,.8,0,.02);};
 for(const x of [-12.8,-7,-1.2,4.6,10.4])pil(x,BACK-.27,Math.PI);
 for(const z of [-5.0,Z0-.35,Z1+.35])pil(X0-.17,z,-Math.PI/2);for(const z of [-5.0,-2.2])pil(W/2+.17,z,Math.PI/2);
 // arched black-steel windows: on the back between the pilasters, on the left and right ends
 const archWin=(x,y,z,ry,w,h,cols,rows)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;B.add(g);const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(w/2,0);sh.lineTo(w/2,h-w/2);sh.absarc(0,h-w/2,w/2,0,Math.PI,false);sh.lineTo(-w/2,0);
  const wt=canvas(128,256,(c,W2,H2)=>{const gr=c.createLinearGradient(0,0,0,H2);gr.addColorStop(0,'#FFE6BC');gr.addColorStop(1,'#F6C892');c.fillStyle=gr;c.fillRect(0,0,W2,H2);c.strokeStyle='#211E1B';c.lineWidth=4;for(let i=1;i<cols;i++){c.beginPath();c.moveTo(i*W2/cols,0);c.lineTo(i*W2/cols,H2);c.stroke();}for(let i=1;i<rows;i++){c.beginPath();c.moveTo(0,i*H2/rows);c.lineTo(W2,i*H2/rows);c.stroke();}});
  const sg=new THREE.ShapeGeometry(sh,24);const uv=sg.attributes.uv,ps=sg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+w/2)/w,ps.getY(i)/h);
  add(g,sg,new THREE.MeshStandardMaterial({map:wt,emissive:'#FFD9A0',emissiveMap:wt,emissiveIntensity:.55,roughness:.15,metalness:.2}),0,0,.02,false);
  add(g,new THREE.TorusGeometry(w/2+.06,.07,8,24,Math.PI),ink,0,h-w/2,.05,false);for(const s of [-1,1])box(g,.12,h-w/2,.12,ink,s*(w/2+.06),0,.05,.01);box(g,w+.3,.14,.4,stone,0,-.12,.15,.02);box(g,.4,.34,.16,stone,0,h+.04,.06,.02);return g;};
 for(const [x0,x1] of [[-15,-12.8],[-12.8,-7],[-7,-1.2],[-1.2,4.6],[4.6,10.4],[10.4,15]]){const x=(x0+x1)/2;if(x1-x0<3)continue;for(const y of [1.2,F+.5])archWin(x,y,BACK-.14,Math.PI,1.4,2.6,3,5);}
 for(const y of [1.2,F+.5])archWin(X0-.08,y,-3.2,-Math.PI/2,1.4,2.6,3,5);
 for(const y of [1.2,F+.5])archWin(W/2+.13,y,-3.7,Math.PI/2,1.2,2.6,3,5);
 // the same windows from inside, with their views
 cityWindow(B,-W/2+.32,.9,-3.2,1.3,2.5,Math.PI/2,{arch:true,cols:3,rows:4,frame:BLACK,seed:71});
 cityWindow(B,W/2-.32,F+.9,-3.7,1.2,2.5,-Math.PI/2,{arch:true,cols:2,rows:4,frame:BLACK,seed:73});
 // the curved glass bay on the left end, over both floors, with a glass half-dome
 {const g=new THREE.Group();g.position.set(-W/2,0,BAY.z);B.add(g);const r=BAY.r;const half=(rad,h,y,m,open=false)=>add(g,new THREE.CylinderGeometry(rad,rad,h,40,1,open,Math.PI,Math.PI),m,0,y,0,false);
  half(r+.2,.5,-.25,mat('#DCD0BE'));half(r-.02,.08,.04,mat('#fff',{map:X.herring,rough:.6}));half(r+.05,.42,F-.21,mat('#EDE6D8'));half(r-.02,.08,F+.04,mat('#fff',{map:X.herringDark||X.oak,rough:.5}));half(r+.25,.45,2*F+.22,stone);
  for(const y of [0,F]){half(r-.05,F-.5,y+.08+(F-.5)/2,glass,true);for(let i=0;i<=10;i++){const a=Math.PI+i/10*Math.PI;box(g,.08,F-.5,.08,ink,Math.sin(a)*r,y+.08,Math.cos(a)*r,.01);}
   for(const yy of [y+.5,y+F-.6]){const t=add(g,new THREE.TorusGeometry(r,.04,6,32,Math.PI),ink,0,yy,0,false);t.rotation.set(Math.PI/2,0,Math.PI/2);}}
  half(r+.12,.5,F-.17,stone,true);
  const dm=add(g,new THREE.SphereGeometry(r,24,10,-Math.PI/2,Math.PI,0,Math.PI/2),glass,0,2*F+.45,0,false);dm.rotation.y=Math.PI;dm.scale.y=.7;
  for(let i=0;i<=6;i++){const rb=add(g,new THREE.TorusGeometry(r,.04,6,20,Math.PI/2),brass,0,2*F+.45,0,false);rb.rotation.set(0,Math.PI/2+i/6*Math.PI,0);rb.scale.y=.7;}
  add(g,new THREE.SphereGeometry(.16,12,10),brass,0,2*F+.45+r*.7,0,false);
  // inside, ground: a makeup and wardrobe nook (ref 10): a bulb mirror, a director's chair, a rail
  {const v=new THREE.Group();v.position.set(-1.4,.08,0);v.rotation.y=Math.PI/2;g.add(v);box(v,1.2,.75,.5,mat('#F7F5F1'),0,0,0,.03);box(v,1.0,1.1,.06,mat('#F7F5F1'),0,.8,-.2,.03);add(v,new THREE.PlaneGeometry(.8,.9),mat('#DCE6EA',{metalness:.7,rough:.05}),0,1.35,-.16,false);
   for(let i=0;i<5;i++)for(const s of [-1,1])add(v,geo('vbulb',()=>new THREE.SphereGeometry(.05,8,6)),glowM('#FFF2D8',2.2),s*.47,.95+i*.2,-.15,false);
   for(let i=0;i<6;i++)add(v,geo('mku',()=>new THREE.CylinderGeometry(.03,.035,.14,8)),mat(['#E86A9A','#F2D27A','#F7F3EA','#262119','#C77E82','#BFE3EA'][i]),-.45+i*.17,.82,.12);}
  {const dc=new THREE.Group();dc.position.set(-.6,.08,.7);dc.rotation.y=-Math.PI/2;g.add(dc);for(const s of [-1,1])box(dc,.05,.9,.5,ink,s*.25,0,0,.01);add(dc,new THREE.PlaneGeometry(.5,.4),mat('#262119',{side:DS}),0,.55,0,false).rotation.x=-Math.PI/2;add(dc,new THREE.PlaneGeometry(.5,.3),mat('#262119',{side:DS}),0,1.05,-.25,false);}
  // inside, upstairs: a reading nook with a curved banquette following the glass
  {const bm=mat('#E8B4B0',{rough:.95});for(let i=0;i<5;i++){const a=Math.PI*1.15+i/4*Math.PI*.7;const p=new THREE.Group();p.position.set(Math.sin(a)*(r-.5),F+.08,Math.cos(a)*(r-.5));p.rotation.y=a+Math.PI;g.add(p);box(p,.85,.42,.6,bm,0,.05,0,.15);box(p,.85,.5,.2,bm,0,.4,-.24,.1);}
   add(g,new THREE.CylinderGeometry(.4,.4,.05,24),mat('#F2EEE8',{rough:.2}),-.6,F+.62,0);add(g,new THREE.CylinderGeometry(.06,.1,.55,10),brass,-.6,F+.35,0);PL.pot(g,-.5,F+.08,1.2,.22,.36,'cream');PL.fern(g,-.5,F+.44,1.2,.7);}}
 // a carved pediment over the front of the roof, with the name and a clock
 {const g=new THREE.Group();g.position.set(0,2*F+.45,D/2+.26);B.add(g);const sh=new THREE.Shape();sh.moveTo(-4.4,0);sh.lineTo(4.4,0);sh.lineTo(4.4,.55);sh.quadraticCurveTo(0,2.6,-4.4,.55);sh.lineTo(-4.4,0);
  add(g,new THREE.ExtrudeGeometry(sh,{depth:.34,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),stone,0,0,-.2,false);
  const arc=new THREE.CatmullRomCurve3(Array.from({length:21},(_,i)=>{const t=i/20,x=-4.4+t*8.8;return new THREE.Vector3(x,.55+(1-((x/4.4)**2))*1.03+.05,.16);}));add(g,new THREE.TubeGeometry(arc,40,.06,6),brass,0,0,0,false);
  const tt=canvas(1024,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#2F4A3E';c.font=`600 56px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.letterSpacing='12px';c.fillText('THE CONTENT STUDIO',w/2+6,h/2+4);});
  add(g,new THREE.PlaneGeometry(6.6,.82),new THREE.MeshStandardMaterial({map:tt,transparent:true,alphaTest:.3,roughness:.4}),0,.5,.2,false);
  const ck=canvas(256,256,(c,w,h)=>{c.fillStyle='#FBF8F0';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#2A2420';c.lineWidth=6;c.stroke();c.fillStyle='#2A2420';for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.fillRect(128+Math.cos(a)*100-4,128+Math.sin(a)*100-4,8,8);}c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-2.2)*55,128+Math.sin(-2.2)*55);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-1.05)*85,128+Math.sin(-1.05)*85);c.stroke();});
  add(g,new THREE.CylinderGeometry(.5,.5,.12,32),brass,0,1.45,.18,false).rotation.x=Math.PI/2;add(g,new THREE.CircleGeometry(.42,32),mat('#fff',{map:ck}),0,1.45,.25,false);
  for(const s of [-1,1]){add(g,new THREE.CylinderGeometry(.18,.24,.5,14),stone,s*4.6,.25,0);add(g,new THREE.SphereGeometry(.2,12,10),brass,s*4.6,.66,0);}}
 // gold pinstripes along the front edges of each floor
 for(const y of [F-.25,2*F-.05])box(B,W,.04,.04,brass,0,y,D/2+.05,.01);

 /* ===== FILMING STUDIO: a soundstage with a sitcom living-room set (ref 1) and a bookcase podcast set (ref 2) ===== */
 {const g=new THREE.Group();g.position.set(-10.8,.08,0);B.add(g);const cream=mat('#F1E6D2',{rough:.8}),trim=mat('#FBF6EC',{rough:.6});
  // the flats: a back wall with a window and curtains, two angled side walls
  box(g,5.8,2.8,.14,cream,0,0,-4.3,.02);box(g,5.9,.14,.2,trim,0,2.8,-4.25,.02);box(g,5.8,.3,.08,trim,0,0,-4.2,.01);
  for(const s of [-1,1]){const f=box(g,2.4,2.8,.14,cream,s*3.3,0,-3.4,.02);f.rotation.y=s*.7;}
  {const wv=canvas(128,128,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#BFD8EE');gr.addColorStop(1,'#F2E6D2');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#8DB06A';c.fillRect(0,h*.7,w,h*.3);c.strokeStyle='#F6F0E4';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke();});
   add(g,new THREE.PlaneGeometry(1.4,1.2),glowM('#ffffff',1.05).clone(),0,1.7,-4.21,false).material.map=wv;
   for(const s of [-1,1])box(g,.5,1.8,.08,mat('#E9D6BA',{rough:.95}),s*.95,.8,-4.15,.04);box(g,2.6,.06,.06,brass,0,2.5,-4.1,.01);}
  // the sofa, coffee table, a lamp on a side table, a bookshelf, framed pictures, a dining nook
  {const s=new THREE.Group();s.position.set(0,0,-3.3);g.add(s);const sm=mat('#D8C6A8',{rough:.95});box(s,2.6,.42,.9,sm,0,.1,0,.14);box(s,2.6,.6,.25,sm,0,.45,-.35,.12);for(const k of [-1,1])box(s,.25,.55,.9,sm,k*1.25,.1,0,.1);for(let i=0;i<3;i++)box(s,.45,.4,.12,mat(['#E8B4B0','#9DB397','#E8C66E'][i],{rough:.9}),-.7+i*.7,.62,-.2,.06);}
  box(g,1.4,.4,.7,oakL,0,0,-1.9,.03);add(g,new THREE.CylinderGeometry(.1,.08,.2,12),mat('#DDE6EA',{transparent:true,opacity:.6}),.2,.5,-1.9);for(let i=0;i<6;i++)add(g,geo('fls2',()=>new THREE.SphereGeometry(.07,8,6)),mat(['#F2D27A','#F7F3EA'][i%2]),.2+(rnd()-.5)*.2,.68+rnd()*.12,-1.9+(rnd()-.5)*.2,false);
  box(g,.55,.6,.55,oakL,-1.9,0,-3.4,.03);add(g,new THREE.CylinderGeometry(.06,.1,.5,10),mat('#EDE6DA'),-1.9,.85,-3.4);add(g,new THREE.CylinderGeometry(.18,.26,.3,16,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.8,side:DS}),-1.9,1.25,-3.4,false);
  {const b=new THREE.Group();b.position.set(1.95,0,-3.9);g.add(b);box(b,1.0,2.0,.35,oakL,0,0,0,.02);for(let k=0;k<4;k++){box(b,.94,.03,.32,oakL,0,.3+k*.45,.02,.005);bookStack(b,-.2,.34+k*.45,0,4+k%2,.6);}}
  framed(g,-1.8,1.9,-4.2,.5,.6,0,canvas(64,80,(c,w,h)=>{c.fillStyle='#E9DCC2';c.fillRect(0,0,w,h);c.fillStyle='#8E9A4E';c.beginPath();c.arc(32,44,18,0,7);c.fill();}),'#B98A5E');
  rug(g,0,0,-2.6,3.6,2.4,canvas(128,128,(c,w,h)=>{c.fillStyle='#E9DCC4';c.fillRect(0,0,w,h);c.strokeStyle='#B06A4A';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);}));
  // hazard tape where the set meets the stage floor, a boom mic over the set
  {const hz=canvas(256,16,(c,w,h)=>{for(let x=-16;x<w;x+=16){c.fillStyle='#F2C14E';c.beginPath();c.moveTo(x,h);c.lineTo(x+8,0);c.lineTo(x+16,0);c.lineTo(x+8,h);c.fill();c.fillStyle='#262119';c.beginPath();c.moveTo(x+8,h);c.lineTo(x+16,0);c.lineTo(x+24,0);c.lineTo(x+16,h);c.fill();}});add(g,new THREE.PlaneGeometry(6.4,.14),mat('#fff',{map:hz}),0,.012,-1.0,false).rotation.x=-Math.PI/2;}
  {const bm=new THREE.Group();bm.position.set(2.8,0,-.6);g.add(bm);add(bm,new THREE.CylinderGeometry(.03,.03,2.6,8),ink,0,1.3,0);const arm=add(bm,new THREE.CylinderGeometry(.02,.02,3.0,6),ink,-1.3,2.7,-1.0,false);arm.rotation.set(.55,0,1.15);add(bm,new THREE.CylinderGeometry(.07,.07,.4,10),mat('#3A3842'),-2.55,2.15,-1.85,false).rotation.z=1.4;}}
 // the bookcase podcast set: a walnut bookcase wall with plants, acoustic panels, a red neon, a round table, two chairs, mics, a giant octa softbox, a kilim rug, a slatted wall
 {const g=new THREE.Group();g.position.set(-6.6,.08,BACK+.5);B.add(g);box(g,3.8,3.0,.45,walnut,0,0,0,.02);
  for(let k=0;k<5;k++){box(g,3.7,.04,.42,walnut,0,.3+k*.6,.02,.005);for(let i=0;i<5;i++){const xx=-1.5+i*.75;if((i+k)%3===2)smallPlant(g,xx,.34+k*.6,0,.6);else bookStack(g,xx,.34+k*.6,0,4+((i+k)%3),.7);}}
  for(let i=0;i<3;i++)box(g,1.1,.8,.12,mat('#4A4A50',{rough:.95}),-1.25+i*1.25,3.15,-.05,.04);
  add(g,new THREE.PlaneGeometry(2.4,.6),neon('go live','#FF4A6A',140),0,2.62,.26,false);
  hangingPlant(g,1.6,3.0,.15,.8);}
 {const g=new THREE.Group();g.position.set(-6.4,.08,-1.9);B.add(g);add(g,new THREE.CylinderGeometry(.75,.75,.06,28),oakL,0,.76,0);for(let i=0;i<2;i++){const l=box(g,1.3,.06,.08,ink,0,.38,0,.01);l.rotation.set(0,i*Math.PI/2,0);const a=box(g,.08,.76,.08,ink,0,0,0,.01);}
  for(const s of [-1,1]){const m=new THREE.Group();m.position.set(0,.8,s*.42);g.add(m);add(m,new THREE.CylinderGeometry(.02,.02,.3,6),ink,0,.15,0);const mc=add(m,new THREE.CapsuleGeometry(.05,.1,4,8),ink,0,.35,-s*.12,false);mc.rotation.x=s*1.1;}
  add(g,new THREE.CylinderGeometry(.04,.05,.12,10),mat('#F2D27A',{transparent:true,opacity:.8}),.3,.85,-.1);add(g,new THREE.CylinderGeometry(.04,.05,.12,10),mat('#DDE6EA',{transparent:true,opacity:.6}),-.3,.85,.1);}
 chair(B,-6.4,.08,-3.0,0,'#3A3842',{type:'office'});chair(B,-6.4,.08,-.8,Math.PI,'#3A3842',{type:'office'});
 {const ob=new THREE.Group();ob.position.set(-6.4,3.0,-1.9);B.add(ob);const oc=add(ob,new THREE.CylinderGeometry(1.1,.35,.6,8,1,true),new THREE.MeshStandardMaterial({color:'#1E1C1E',side:DS,roughness:.6}),0,.2,0,false);add(ob,new THREE.CircleGeometry(1.08,8),glowM('#FFF6E8',1.4),0,-.1,0,false).rotation.x=Math.PI/2;
  const arm=add(B,new THREE.CylinderGeometry(.025,.025,3.4,6),mat('#C9CCD0',{metalness:.6}),-5.0,3.3,-1.9,false);arm.rotation.z=Math.PI/2;add(B,new THREE.CylinderGeometry(.03,.03,3.3,6),mat('#C9CCD0',{metalness:.6}),-4.9,1.7,-1.9);}
 rug(B,-6.4,.09,-1.9,3.0,2.4,canvas(256,128,(c,w,h)=>{const cs=['#B23A2E','#E8D8B8','#2E4A6A','#D98A4A','#E8D8B8','#3A6A4A'];for(let i=0;i<12;i++){c.fillStyle=cs[i%6];c.fillRect(0,i*h/12,w,h/12+1);}for(let i=0;i<10;i++){c.fillStyle='#262119';c.beginPath();const x=i*w/10;c.moveTo(x,h*.4);c.lineTo(x+12,h*.5);c.lineTo(x,h*.6);c.lineTo(x-12,h*.5);c.fill();}}));
 {const sl=canvas(256,256,(c,w,h)=>{c.fillStyle='#4A3022';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const g=c.createLinearGradient(x,0,x+16,0);g.addColorStop(0,'#7A5236');g.addColorStop(.6,'#9A6A44');g.addColorStop(1,'#4A3022');c.fillStyle=g;c.fillRect(x+2,0,12,h);}},{rep:[3,1]});
  const p=add(B,new THREE.PlaneGeometry(3.2,F-.5),mat('#fff',{map:sl,rough:.6,bump:.2}),-4.64,(F-.5)/2+.08,-3.7,false);p.rotation.y=-Math.PI/2;}

 /* ===== LOUNGE: a ribbed peach sofa, rose boucle chairs, an acrylic table, an orange rug, banana plants, a coral niche ===== */
 {const s=new THREE.Group();s.position.set(-3.4,.08,2.4);s.rotation.y=Math.PI/2-.1;B.add(s);const pm=mat('#F0B48E',{rough:.9});for(let i=0;i<7;i++)add(s,new THREE.CylinderGeometry(.17,.17,.8,14),pm,-1.02+i*.34,.32,0,false).rotation.x=Math.PI/2;box(s,2.4,.55,.25,pm,0,.35,-.42,.12);}
 const bouc=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,.08,z);g.rotation.y=ry;B.add(g);const bm=mat('#C98478',{rough:1});add(g,new THREE.CylinderGeometry(.42,.4,.42,20),bm,0,.24,0);const bk=add(g,new THREE.TorusGeometry(.36,.16,10,20,Math.PI*1.3),bm,0,.55,0,false);bk.rotation.set(Math.PI/2,0,Math.PI*.85);};
 bouc(-.6,1.4,-1.9);bouc(-.4,3.3,-1.3);
 {const g=new THREE.Group();g.position.set(-1.9,.08,2.4);B.add(g);for(const k of [-1,1])box(g,.3,.38,.6,mat('#F7F5F1'),k*.45,0,0,.03);add(g,new THREE.BoxGeometry(1.3,.05,.8),new THREE.MeshPhysicalMaterial({color:'#EAF6F8',transparent:true,opacity:.4,roughness:.02}),0,.41,0,false);
  add(g,new THREE.TorusKnotGeometry(.08,.025,40,8),mat('#C77EE0',{metalness:.6,rough:.2}),-.25,.52,.1,false);box(g,.26,.07,.07,mat('#3AB89A',{metalness:.5}),.25,.45,-.1,.03);}
 rug(B,-1.9,.09,2.4,3.6,2.6,canvas(64,64,(c,w,h)=>{c.fillStyle='#E0703E';c.fillRect(0,0,w,h);for(let i=0;i<400;i++){c.fillStyle=rnd()<.5?'#E8804E':'#D0602E';c.fillRect(rnd()*w,rnd()*h,2,2);}}));
 for(const [x,z] of [[-4.0,4.3]]){add(B,new THREE.CylinderGeometry(.4,.28,.7,16),mat('#C9A882',{rough:.95}),x,.43,z);PL.palm2(B,x,.78,z,2.4);}
 for(const z of [3.6,4.6]){add(B,new THREE.CylinderGeometry(.24,.2,.42,14),mat('#E0703E',{rough:.9}),.4,.29,z-1.2);}
 kitchen(B,X);

 /* ===== TECH LAB: colour hex acoustic panels, a ping-pong table, a vending fridge, a skateboard on the wall ===== */
 {const hx=new THREE.CylinderGeometry(.34,.34,.08,6);hx.rotateX(Math.PI/2);const cs=['#F4B6C2','#BFD8C2','#F2D27A','#7FB3D5','#E86A9A','#C7B8E0'];
  for(let i=0;i<16;i++){const col=i%8,row=Math.floor(i/8);add(B,hx,mat(cs[(i*3)%6],{rough:.95}),5.6+col*.62+(row%2)*.31,2.85+row*.54,BACK+.36,false).rotation.z=Math.PI/2;}
  for(let i=0;i<10;i++){const col=i%5,row=Math.floor(i/5);add(B,hx,mat(cs[(i*5+2)%6],{rough:.95}),10.6+col*.62+(row%2)*.31,2.85+row*.54,BACK+.36,false).rotation.z=Math.PI/2;}}
 {const g=new THREE.Group();g.position.set(8.4,.08,3.0);B.add(g);box(g,2.7,.08,1.5,mat('#2E5A9A',{rough:.4}),0,.72,0,.02);box(g,2.72,.02,.04,mat('#fff'),0,.81,0,.003);box(g,.02,.02,1.5,mat('#fff'),0,.81,0,.003);box(g,.04,.16,1.6,mat('#F7F5F1',{transparent:true,opacity:.8}),0,.8,0,.003);
  for(const a of [-1,1])for(const b of [-1,1])box(g,.07,.72,.07,ink,a*1.2,0,b*.6,.01);add(g,new THREE.SphereGeometry(.035,8,6),mat('#F2A93A'),.6,.86,.2);for(const s of [-1,1])add(g,new THREE.CylinderGeometry(.1,.1,.02,14),mat('#C0392B'),s*1.1,.84,s*.3).rotation.x=Math.PI/2;}
 {const g=new THREE.Group();g.position.set(5.4,.08,1.6);g.rotation.y=Math.PI/2;B.add(g);box(g,.9,1.9,.7,mat('#BFD8C2',{rough:.4}),0,0,0,.08);add(g,new THREE.PlaneGeometry(.66,1.2),new THREE.MeshPhysicalMaterial({color:'#EAF4F6',roughness:.05,transparent:true,opacity:.5}),0,1.1,.36,false);for(let r=0;r<4;r++)for(let i=0;i<3;i++)add(g,geo('can',()=>new THREE.CylinderGeometry(.05,.05,.14,10)),mat(['#E86A9A','#F2C14E','#3A9AE8','#7FD6A8'][(r+i)%4]),-.2+i*.2,.62+r*.28,.15);}
 {const sk=box(B,.24,.06,.9,mat('#E86A9A',{rough:.5}),14.62,2.3,0,.03);sk.rotation.set(0,0,Math.PI/2);for(const s of [-1,1])add(B,new THREE.CylinderGeometry(.05,.05,.05,10),mat('#F2D27A'),14.55,2.3,s*.3).rotation.z=Math.PI/2;}

 /* ===== SLIDES: a workshop table facing a big screen (ref 11), pink tumblers, sparkling water, notebooks, a flip chart ===== */
 {const Y=F+.08;const g=new THREE.Group();g.position.set(-9.6,Y,1.0);B.add(g);const dk=mat('#3A2A20',{rough:.25,metalness:.1}),inl=mat('#C9A24B',{rough:.3,metalness:.6});
  for(const z of [-1.0,1.4]){box(g,4.4,.06,.8,dk,.2,.74,z,.02);box(g,4.4,.02,.1,inl,.2,.8,z,.005);box(g,4.2,.74,.06,dk,.2,0,z,.01);}
  box(g,.8,.06,3.2,dk,-2.3,.74,.2,.02);box(g,.06,.74,3.0,dk,-2.3,0,.2,.01);
  const seat=(x,z,ry)=>chair(B,-9.6+x,Y,1.0+z,ry,'#E8B4B0',{type:'velvet'});[-1.2,0,1.2].forEach(x=>{seat(x,-1.8,0);seat(x,2.2,Math.PI);});
  for(const [x,z] of [[-1.2,-.8],[0,-.8],[1.2,-.8],[-1.2,1.2],[0,1.2],[1.2,1.2]]){add(g,geo('tumb',()=>new THREE.CylinderGeometry(.06,.05,.24,12)),mat('#F2B6C4',{rough:.3}),x-.2,.9,z);add(g,geo('wtr',()=>new THREE.CylinderGeometry(.04,.045,.26,10)),mat('#3A7A4A',{rough:.2,transparent:true,opacity:.85}),x+.1,.9,z);box(g,.3,.02,.22,'#262119',x-.05,.78,z+(z<0?-.15:.15),.005);}
  add(g,new THREE.SphereGeometry(.14,14,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhysicalMaterial({color:'#EAF4F6',transparent:true,opacity:.5,roughness:.05}),-2.3,.78,.2,false);}
 {const sc=new THREE.Group();sc.position.set(-4.66,F+1.0,-.1);sc.rotation.y=-Math.PI/2;B.add(sc);box(sc,2.9,1.7,.08,ink,0,0,0,.03);add(sc,new THREE.PlaneGeometry(2.8,1.6),new THREE.MeshBasicMaterial({map:canvas(512,292,(c,w,h)=>{const g2=c.createLinearGradient(0,0,w,h);g2.addColorStop(0,'#1E2A44');g2.addColorStop(1,'#2E4A6A');c.fillStyle=g2;c.fillRect(0,0,w,h);c.fillStyle='#E8C66E';c.font=`600 46px ${SERIF}`;c.textAlign='center';c.fillText('Day 1',w/2,h*.42);c.fillStyle='#F7F3EA';c.font='22px sans-serif';c.fillText('the training deck',w/2,h*.58);})}),0,.85,.045,false);box(sc,1.6,.06,.3,ink,0,-.03,.1,.01);}
 {const fc=new THREE.Group();fc.position.set(-5.7,F+.08,2.8);fc.rotation.y=-Math.PI/2-.4;B.add(fc);for(const s of [-1,1]){const l=box(fc,.04,1.8,.04,ink,s*.35,0,0,.005);l.rotation.z=s*-.06;}add(fc,new THREE.PlaneGeometry(.75,1.0),mat('#fff',{map:canvas(96,128,(c,w,h)=>{c.fillStyle='#FBFAF7';c.fillRect(0,0,w,h);c.strokeStyle='#2E5A9A';c.lineWidth=3;for(let i=0;i<5;i++){c.beginPath();c.moveTo(10,20+i*20);c.lineTo(60+(i*13)%30,20+i*20);c.stroke();}})}),0,1.35,.04,false);}
 /* ===== EMAIL: candles, pleated lamps, bird prints, magazines, totes, slippers (ref 16) ===== */
 {const Y=F+.08;for(const x of [-2.6,.2,3.0]){const d=new THREE.Group();d.position.set(x,Y,-4.1);B.add(d);add(d,new THREE.CylinderGeometry(.03,.05,.36,8),brass,-.75,1.25,-.25);const sh=add(d,new THREE.CylinderGeometry(.14,.22,.22,14,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.7,side:DS}),-.75,1.5,-.25,false);
   for(let i=0;i<3;i++){add(d,geo('cndl',()=>new THREE.CylinderGeometry(.025,.025,.3,8)),mat('#FBF6EC'),.55+i*.08,1.2,-.2);add(d,geo('flm',()=>new THREE.SphereGeometry(.02,6,5)),glowM('#FFC060',2.6),.55+i*.08,1.37,-.2,false);}
   for(let i=0;i<4;i++)box(d,.36,.025,.26,['#F2EEE8','#262119','#E8B4B0','#9DB397'][i],-.4,1.04+i*.027,.15,.003);}
  for(const [z,y] of [[.6,F+1.7],[1.5,F+1.7],[.6,F+2.5],[1.5,F+2.5]])framed(B,-4.36,y,z,.6,.7,Math.PI/2,canvas(96,112,(c,w,h)=>{c.fillStyle='#F4EBD8';c.fillRect(0,0,w,h);c.fillStyle='#5A6A7A';c.beginPath();c.ellipse(48,60,22,12,-.3,0,7);c.fill();c.beginPath();c.arc(68,48,8,0,7);c.fill();c.strokeStyle='#7A5A3A';c.lineWidth=3;c.beginPath();c.moveTo(20,80);c.lineTo(80,74);c.stroke();}),'#2A2420');
  for(const x of [-1.8,1.0]){const t=new THREE.Group();t.position.set(x,Y,-3.0);B.add(t);box(t,.5,.55,.25,mat('#F4EDE0',{rough:.9}),0,0,0,.06);add(t,new THREE.TorusGeometry(.16,.02,6,14,Math.PI),mat('#2F6A4A'),0,.55,0,false);}}
 /* ===== STRATEGY: a wall of pinned concept prints, a table buried in papers and swatches, task lamps, roses, a gold clock (ref 17) ===== */
 {const Y=F+.08;const wall=canvas(1024,320,(c,w,h)=>{c.fillStyle='#F7F5F1';c.fillRect(0,0,w,h);for(let i=0;i<34;i++){const x=10+(i%12)*84+rnd()*8,y=8+Math.floor(i/12)*104+rnd()*10,ww=70+rnd()*20,hh=58+rnd()*30;c.save();c.translate(x,y);c.rotate((rnd()-.5)*.08);c.fillStyle='#FFFFFF';c.fillRect(0,0,ww,hh);
   const pal=[['#F4B6C2','#E86A9A'],['#BFD8C2','#3E6A5A'],['#F6D39A','#E0703E'],['#9AB6CF','#2E4A6A'],['#262119','#E8C66E']][i%5];const gr=c.createLinearGradient(0,0,ww,hh);gr.addColorStop(0,pal[0]);gr.addColorStop(1,pal[1]);c.fillStyle=gr;c.fillRect(4,4,ww-8,hh*.6);c.fillStyle='#262119';c.fillRect(4,hh*.7,ww*.6,4);c.fillStyle='#C0392B';c.beginPath();c.arc(ww/2,2,3,0,7);c.fill();c.restore();}
   c.fillStyle='#F05A94';c.font="italic 700 34px 'Caveat',cursive";c.fillText('launch PD',820,300);});
  add(B,new THREE.PlaneGeometry(9.2,2.6),mat('#fff',{map:wall,rough:.8}),10,Y+1.85,BACK+.36,false);
  const g=new THREE.Group();g.position.set(10,Y+1.1,-1.9);B.add(g);add(g,new THREE.PlaneGeometry(5.1,1.45),mat('#FBFAF7',{rough:.6}),0,.01,0,false).rotation.x=-Math.PI/2;
  for(let i=0;i<14;i++){const p=add(g,new THREE.PlaneGeometry(.42,.3),mat(['#FFFFFF','#FFF7D6','#F4D6DC','#E6F0EA','#F7F3EA'][i%5]),-2.2+(i%7)*.7+rnd()*.15,.02+i*.001,-.35+Math.floor(i/7)*.6+rnd()*.1,false);p.rotation.set(-Math.PI/2,0,(rnd()-.5)*.6);}
  for(let i=0;i<5;i++){const p=add(g,new THREE.PlaneGeometry(.12,.12),mat(['#F2E26A','#7FD6A8','#F4A6B8'][i%3]),-1.8+i*.9,.04,.45,false);p.rotation.set(-Math.PI/2,0,rnd()*.5);}
  for(const x of [-1.9,1.9]){const l=new THREE.Group();l.position.set(x,0,-.55);g.add(l);add(l,new THREE.CylinderGeometry(.1,.12,.04,12),mat('#BFC3C7'),0,.02,0);const a1=add(l,new THREE.CylinderGeometry(.015,.015,.6,6),mat('#BFC3C7'),0,.3,0,false);const hd=add(l,new THREE.ConeGeometry(.16,.2,14,1,true),new THREE.MeshStandardMaterial({color:'#D4D8DC',side:DS,emissive:'#FFF2D8',emissiveIntensity:.3}),.12,.62,.08,false);hd.rotation.z=2.4;}
  add(g,new THREE.CylinderGeometry(.08,.07,.26,12),mat('#DDE6EA',{transparent:true,opacity:.6}),.3,.13,-.4);for(let i=0;i<5;i++)add(g,geo('rose',()=>new THREE.SphereGeometry(.07,10,8)),mat('#F2C6C8',{rough:.8}),.3+(rnd()-.5)*.16,.32+rnd()*.1,-.4+(rnd()-.5)*.16,false);
  box(g,.18,.22,.1,brass,1.2,0,-.45,.03);add(g,new THREE.CircleGeometry(.06,16),mat('#FBF8F0'),1.2,.14,-.39,false);}
 return A;}

/* ===== THE KITCHEN (Thea 12-03: "kitchen still looks sad. add windows, light, curved walls") =====
   Lounge x -4.5..4, back face at BACK+.31. A warm limewash room with rounded back corners, two arched steel windows over a
   fluted counter, an arched peach coffee niche between them with lit shelves and the neon, a pill-shaped terracotta island
   under three opal globes, a butter-yellow fridge, a curved cove of light along the top, a wavy mirror and the week board. */
function kitchen(B,X){const ZW=BACK+.315,HT=F-.42,DS2=THREE.DoubleSide;
 const lime=mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#F5E9DA';c.fillRect(0,0,w,h);for(let i=0;i<70;i++){const g=c.createRadialGradient(0,0,0,0,0,40);g.addColorStop(0,rnd()<.5?'rgba(255,250,240,.35)':'rgba(214,180,150,.16)');g.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(rnd()*w,rnd()*h);c.fillStyle=g;c.fillRect(-40,-40,80,80);c.restore();}},{rep:[3,2]}),rough:.85,side:DS2});
 const ink=mat(BLACK,{rough:.35,metalness:.5}),brass=mat('#C9A24B',{rough:.25,metalness:.8});
 // limewash on the back wall and both partition faces
 add(B,new THREE.PlaneGeometry(8.5,HT),lime,-.25,HT/2,ZW,false);
 for(const [x,ry] of [[-4.5+.108,Math.PI/2],[4-.108,-Math.PI/2]]){const len=2.2-BACK;add(B,new THREE.PlaneGeometry(len,HT),lime,x,HT/2,BACK+len/2,false).rotation.y=ry;}
 // rounded back corners: quarter cylinders, so the room reads soft rather than boxy
 const RC=.75;[[-4.4+RC,Math.PI],[3.9-RC,Math.PI/2]].forEach(([cx,t0])=>{add(B,new THREE.CylinderGeometry(RC,RC,HT,20,1,true,t0,Math.PI/2),lime,cx,HT/2,ZW+RC,false);});
 // a curved cove where wall meets ceiling, with a warm LED line under it
 {const cv=new THREE.CylinderGeometry(.22,.22,6.9,16,1,true,Math.PI/2,Math.PI/2);cv.rotateZ(Math.PI/2);add(B,cv,lime,-.25,HT-.22,ZW+.22,false);
  box(B,6.6,.025,.03,mat('#FFE2B0',{emissive:'#FFD08A',emissiveIntensity:2.2}),-.25,HT-.46,ZW+.05,.005);}
 // arched shapes
 const arch=(w,h)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h-w/2);s.absarc(0,h-w/2,w/2,0,Math.PI,false);s.lineTo(-w/2,0);return s;};
 const archUV=(g,w,h)=>{const uv=g.attributes.uv,ps=g.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+w/2)/w,ps.getY(i)/h);return g;};
 const ring=(w,h,t,dep,m,x,y,z)=>{const o=arch(w+t*2,h+t);o.holes.push(arch(w,h));const g=new THREE.ExtrudeGeometry(o,{depth:dep,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:24});const r=add(B,g,m,x,y,z,false);return r;};
 // the view: morning sky, soft clouds, treetops and a far hill
 const view=canvas(256,448,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9FC8E8');g.addColorStop(.55,'#E4EEF0');g.addColorStop(.8,'#FBE6C6');g.addColorStop(1,'#F6D7A8');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<5;i++){c.fillStyle='rgba(255,255,255,.75)';const x=rnd()*w,y=40+rnd()*150;for(let k=0;k<5;k++){c.beginPath();c.arc(x+k*16,y+Math.sin(k)*6,14+rnd()*8,0,7);c.fill();}}
  c.fillStyle='#B7C9A2';c.beginPath();c.moveTo(0,h*.74);c.quadraticCurveTo(w*.5,h*.62,w,h*.72);c.lineTo(w,h);c.lineTo(0,h);c.fill();
  for(let i=0;i<26;i++){c.fillStyle=['#6F9A57','#5E8A4A','#86AE68','#7AA55E'][i%4];c.beginPath();c.arc(rnd()*w,h*.8+rnd()*h*.2,18+rnd()*16,0,7);c.fill();}});
 const glassM=new THREE.MeshStandardMaterial({map:view,emissive:'#ffffff',emissiveMap:view,emissiveIntensity:.95,roughness:.1});
 const pool=canvas(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,222,170,.55)');g.addColorStop(1,'rgba(255,222,170,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
 const poolM=new THREE.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
 const beam=canvas(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,236,200,.42)');g.addColorStop(1,'rgba(255,236,200,0)');c.fillStyle=g;c.fillRect(0,0,w,h);const s=c.createLinearGradient(0,0,w,0);s.addColorStop(0,'rgba(0,0,0,1)');s.addColorStop(.2,'rgba(0,0,0,0)');s.addColorStop(.8,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(0,0,0,1)');c.globalCompositeOperation='destination-out';c.fillStyle=s;c.fillRect(0,0,w,h);});
 const beamM=new THREE.MeshBasicMaterial({map:beam,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:DS2});
 const win=(x)=>{const w=1.3,h=2.3,y=1.16;add(B,archUV(new THREE.ShapeGeometry(arch(w,h),24),w,h),glassM,x,y,ZW+.01,false);
  const mul=canvas(128,256,(c,W2,H2)=>{c.clearRect(0,0,W2,H2);c.strokeStyle='#1F1C1A';c.lineWidth=5;c.beginPath();c.moveTo(W2/2,0);c.lineTo(W2/2,H2);c.stroke();for(const k of [.28,.56])c.beginPath(),c.moveTo(0,H2*k),c.lineTo(W2,H2*k),c.stroke();});
  add(B,archUV(new THREE.ShapeGeometry(arch(w,h),24),w,h),new THREE.MeshBasicMaterial({map:mul,transparent:true}),x,y,ZW+.02,false);
  ring(w,h,.07,.06,ink,x,y,ZW+.01);ring(w+.14,h+.07,.16,.12,lime,x,y,ZW);
  box(B,w+.5,.07,.3,mat('#fff',{map:X.marble,rough:.3}),x,y-.06,ZW+.14,.02);
  const p=add(B,new THREE.PlaneGeometry(2.4,2.4),poolM,x+.2,.1,ZW+2.0,false);p.rotation.x=-Math.PI/2;
  const bm=add(B,new THREE.PlaneGeometry(1.1,3.2),beamM,x+.1,1.7,ZW+1.0,false);bm.rotation.x=-.62;};
 win(-2.95);win(.7);
 // the coffee niche: an arched peach recess with two curved oak shelves, LED strips, cups, jars and the neon
 {const x=-1.15,w=1.9,h=2.5,y=1.06;add(B,new THREE.ShapeGeometry(arch(w,h),24),mat('#EDA585',{rough:.9}),x,y,ZW+.012,false);ring(w,h,.12,.18,lime,x,y,ZW);
  const half=new THREE.CylinderGeometry(.85,.85,.05,24,1,false,-Math.PI/2,Math.PI);const oak=mat('#fff',{map:woodTex('#C9A16B',3,'kshelf'),rough:.5});
  for(const sy of [1.78,2.38]){const sh=add(B,half,oak,x,sy+y-1.06,ZW+.02,false);sh.scale.z=.42;box(B,1.4,.02,.02,mat('#FFE6B8',{emissive:'#FFD08A',emissiveIntensity:2.4}),x,sy-.04,ZW+.08,.005);}
  for(let i=0;i<5;i++)add(B,geo('kcup',()=>new THREE.CylinderGeometry(.065,.055,.12,14)),mat(['#F9F9F7','#E58F7A','#F9F9F7','#9DBB7A','#F2C14E'][i],{rough:.35}),x-.6+i*.3,1.86,ZW+.18);
  for(let i=0;i<4;i++)add(B,geo('kjar',()=>new THREE.CylinderGeometry(.08,.08,.24,14)),new THREE.MeshPhysicalMaterial({color:'#F7F1E8',roughness:.05,transparent:true,opacity:.55}),x-.45+i*.3,2.5,ZW+.17);
  smallPlant(B,x+.55,2.42,ZW+.16,.8);
  add(B,new THREE.PlaneGeometry(1.7,.42),neon('good coffee','#FFC46A',130),x,3.0,ZW+.03,false);
  const pl=add(B,new THREE.PlaneGeometry(2.2,2.2),poolM,x,1.1,ZW+.5,false);pl.rotation.x=-Math.PI/2;}
 // the counter: fluted cream fronts, brass knobs, a marble top, a sink with a brass gooseneck under the left window
 {const flute=canvas(128,64,(c,w,h)=>{c.fillStyle='#F2E8D8';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){const g=c.createLinearGradient(x,0,x+10,0);g.addColorStop(0,'rgba(150,120,90,.28)');g.addColorStop(.5,'rgba(255,255,255,.4)');g.addColorStop(1,'rgba(150,120,90,.28)');c.fillStyle=g;c.fillRect(x,0,10,h);}},{rep:[6,1]});
  const L=5.6,cx=-1.0,cz=ZW+.33;box(B,L,.86,.62,mat('#fff',{map:flute,rough:.6,bump:.03}),cx,.08,cz,.03);box(B,L+.06,.08,.7,mat('#3A332C',{rough:.6}),cx,.0,cz+.02,.01);
  box(B,L+.1,.07,.7,mat('#fff',{map:X.marble,rough:.22}),cx,.94,cz,.02);
  for(let i=0;i<7;i++)add(B,geo('knob',()=>new THREE.SphereGeometry(.035,10,8)),brass,cx-L/2+.4+i*.8,.72,cz+.33);
  box(B,.7,.02,.42,mat('#C9CCD0',{metalness:.7,rough:.25}),-2.95,1.0,cz,.01);
  {const g=new THREE.Group();g.position.set(-2.95,1.01,cz-.2);B.add(g);add(g,new THREE.CylinderGeometry(.025,.025,.36,8),brass,0,.18,0);const t=add(g,new THREE.TorusGeometry(.13,.022,8,16,Math.PI),brass,0,.36,.13,false);t.rotation.y=Math.PI/2;}
  // the coffee machine and a cake stand under the niche
  {const g=new THREE.Group();g.position.set(-1.45,1.01,cz-.04);B.add(g);box(g,.56,.5,.44,mat('#D8DADC',{metalness:.6,rough:.25}),0,0,0,.06);box(g,.5,.1,.2,ink,0,.12,.2,.02);for(const s of [-.12,.12])add(g,geo('kcm',()=>new THREE.CylinderGeometry(.05,.045,.09,12)),mat('#F9F9F7'),s,.06,.18);add(g,new THREE.SphereGeometry(.05,10,8),mat('#C0392B'),.2,.42,.23);}
  {const g=new THREE.Group();g.position.set(-.55,1.01,cz);B.add(g);add(g,new THREE.CylinderGeometry(.03,.05,.16,10),mat('#F7F3EA'),0,.08,0);add(g,new THREE.CylinderGeometry(.24,.24,.02,24),mat('#F7F3EA'),0,.17,0);add(g,new THREE.SphereGeometry(.22,18,10,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhysicalMaterial({color:'#fff',roughness:.02,transparent:true,opacity:.3}),0,.18,0,false);
   for(let i=0;i<5;i++)add(g,geo('kcake',()=>new THREE.CylinderGeometry(.05,.05,.06,12)),mat(['#F4B6C2','#F2C14E','#E9A0AE','#C9E3B3','#F6D39A'][i]),Math.cos(i*1.25)*.11,.21,Math.sin(i*1.25)*.11);}
  // a fruit bowl and a stack of plates by the right window
  add(B,new THREE.CylinderGeometry(.22,.14,.1,20),mat('#E0703E',{rough:.6}),1.35,1.06,cz);for(let i=0;i<4;i++)add(B,geo('kfr',()=>new THREE.SphereGeometry(.065,12,8)),mat(['#F2A93A','#C0391B','#8FAE5A','#F2A93A'][i]),1.3+Math.cos(i*1.6)*.08,1.14,cz+Math.sin(i*1.6)*.08);}
 // the butter-yellow fridge, rounded like a 50s one, with a chrome handle and a fern on top
 {const g=new THREE.Group();g.position.set(2.75,.08,ZW+.42);B.add(g);box(g,.82,1.8,.72,mat('#F2D58A',{rough:.35}),0,0,0,.16);box(g,.84,.02,.74,mat('#E2C374'),0,1.2,0,.01);
  for(const [y,h] of [[1.36,.34],[.5,.5]])box(g,.05,h,.06,mat('#D9DCDF',{metalness:.85,rough:.15}),.3,y,.38,.02);add(g,new THREE.CircleGeometry(.05,16),mat('#C9A24B',{metalness:.6}),0,1.62,.37,false);
  plantPot(g,0,1.8,0,.9,['#5E7F4C','#6F8F58','#4F6E40','#7C9A62'],'#F7F3EA');}
 // the pill island: a fluted terracotta body with round ends, a marble top, three stools
 {const pill=(l,d)=>{const r=d/2,s=new THREE.Shape();s.moveTo(-l/2+r,-r);s.lineTo(l/2-r,-r);s.absarc(l/2-r,0,r,-Math.PI/2,Math.PI/2,false);s.lineTo(-l/2+r,r);s.absarc(-l/2+r,0,r,Math.PI/2,Math.PI*1.5,false);return s;};
  const tc=canvas(256,64,(c,w,h)=>{c.fillStyle='#D98A6A';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=12){const g=c.createLinearGradient(x,0,x+12,0);g.addColorStop(0,'rgba(120,50,30,.3)');g.addColorStop(.5,'rgba(255,220,200,.25)');g.addColorStop(1,'rgba(120,50,30,.3)');c.fillStyle=g;c.fillRect(x,0,12,h);}},{rep:[10,1]});
  const cx=-1.4,cz=-1.7;const bg=new THREE.ExtrudeGeometry(pill(2.5,.95),{depth:.86,bevelEnabled:false,curveSegments:20});bg.rotateX(-Math.PI/2);
  {const uv=bg.attributes.uv,ps=bg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,(ps.getX(i)+ps.getZ(i))*.5,ps.getY(i));}
  add(B,bg,mat('#fff',{map:tc,rough:.75}),cx,.08,cz);
  const tg=new THREE.ExtrudeGeometry(pill(2.7,1.12),{depth:.06,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20});tg.rotateX(-Math.PI/2);
  {const uv=tg.attributes.uv,ps=tg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,ps.getX(i)*.3,ps.getZ(i)*.3);}
  add(B,tg,mat('#fff',{map:X.marble,rough:.2}),cx,.94,cz);
  [-2.1,-1.4,-.7].forEach(x=>chair(B,x,.08,-.92,0,'#C9A16B',{type:'stool'}));
  add(B,new THREE.CylinderGeometry(.08,.07,.3,14),new THREE.MeshPhysicalMaterial({color:'#EAF4F6',roughness:.05,transparent:true,opacity:.5}),cx+.6,1.15,cz);
  for(let i=0;i<3;i++)add(B,geo('ktul',()=>new THREE.SphereGeometry(.07,10,8)),mat(['#F4A6B8','#F2C14E','#F4A6B8'][i]),cx+.6+(i-1)*.07,1.38+(i%2)*.06,cz);
  // three opal globes on long cords, and the warm light they give
  for(const k of [-1,0,1]){const x=cx+k*.8,y=2.55;add(B,geo('kcord',()=>new THREE.CylinderGeometry(.008,.008,1,4)),ink,x,(HT+y)/2,cz,false).scale.y=HT-y;
   add(B,geo('kglobe',()=>new THREE.SphereGeometry(.2,20,14)),mat('#FFF4E0',{emissive:'#FFE7C0',emissiveIntensity:1.5,rough:.3}),x,y-.18,cz,false);add(B,geo('kcap',()=>new THREE.CylinderGeometry(.05,.07,.06,12)),brass,x,y+.02,cz,false);}
  const pl=add(B,new THREE.PlaneGeometry(3.4,2.2),poolM,cx,.1,cz,false);pl.rotation.x=-Math.PI/2;
  const L=new THREE.PointLight('#FFDDB0',2.4,10,1.6);L.position.set(cx,2.4,cz+.6);B.add(L);}
 // a wavy Gen Z mirror and the week board on the left wall
 {const g=new THREE.Group();g.position.set(-4.5+.13,1.25,-1.6);g.rotation.y=Math.PI/2;B.add(g);const s=new THREE.Shape();const N=80;
  for(let i=0;i<=N;i++){const a=i/N*Math.PI*2,r=1+.05*Math.sin(a*9);const x=Math.cos(a)*.55*r,y=Math.sin(a)*.95*r;i?s.lineTo(x,y):s.moveTo(x,y);}
  add(g,new THREE.ExtrudeGeometry(s,{depth:.04,bevelEnabled:false,curveSegments:8}),mat('#E7A79A',{rough:.6}),0,1,0,false);
  const ms=new THREE.ShapeGeometry(s,8);ms.scale(.9,.92,1);add(g,ms,mat('#DDE8EE',{metalness:1,rough:.06}),0,1,.05,false);}
 {const t=canvas(256,256,(c,w,h)=>{c.fillStyle='#FBF8F1';c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font="800 34px 'Hanken Grotesk',sans-serif";c.fillText('This week',20,52);c.font="600 22px 'Hanken Grotesk',sans-serif";['Slides: Day 1','Emails: invites','Page: test run','Film: intro'].forEach((s,i)=>{c.fillStyle=['#C98F2E','#9A6A8C','#8A9068','#C77E82'][i];c.fillRect(20,80+i*40,14,14);c.fillStyle='#262119';c.fillText(s,44,94+i*40);});});
  const b=add(B,new THREE.PlaneGeometry(1.0,1.0),mat('#fff',{map:t}),-4.5+.13,2.05,.55,false);b.rotation.y=Math.PI/2;box(B,.03,1.06,1.06,'#C9A16B',-4.5+.115,1.52,.55,.01);}
 // a tall olive tree in the right corner by the fridge, catching the window light
 plantPot(B,2.0,.08,ZW+1.6,2.6,['#7D8A6B','#8E9A78','#A2AB8C','#B3BA9B'],'#EFE6D8');}
