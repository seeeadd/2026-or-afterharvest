// The Planning office: a Paris-style atelier where the 3-day event gets planned. Open at the front like a dollhouse.
// Ground: the drafting studio (big plan table, tilted drafting touch table, light table, drawings pinned on ledges,
// a tall arched window) and the war room (a glowing map table with our islands on it, the whiteboard week grid,
// the rules wall, the year wheel with red string, a touch calendar). Upstairs: the library (arched window with a
// balustrade, books floor to ceiling, a striped-skirt desk, a pastel toy desk) and the kickoff room under a glass roof
// (long table, orange chairs, a presentation screen, collages and lime cups, a city view).
// Outside: cream stone, a slate mansard roof with dormers and chimney pots, black arched windows, flower boxes.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {P,rnd,canvas,woodTex,plasterTex,mat,crystalMat,geo,rbox,add,box,blob} from './kit.js';
import * as PL from './plants.js';
import {tx,screenMat,chair,books,rug,pendant,track,glassPane,BLACK,SCR} from './building.js';

export const W=26,D=11,F=4.4,BACK=-D/2,TOP=2*F;
const FONT="'Hanken Grotesk',system-ui,sans-serif";
export const ROOMS={
 drafting:{name:'Drafting studio',floor:0,x0:-13,x1:0,blurb:'Where the three days get drawn up, page by page.'},
 war:{name:'War room',floor:0,x0:0,x1:13,blurb:'The whole launch on one table, every date on the wall.'},
 library:{name:'Library',floor:1,x0:-13,x1:0,blurb:'Research, emails and slides, by the big window.'},
 kickoff:{name:'Kickoff room',floor:1,x0:0,x1:13,blurb:'Where you and the team agree the plan.'}};

const pool=()=>{if(pool.t)return pool.t;return pool.t=canvas(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,214,150,.42)');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});};
function lightPool(p,x,y,z,r,col){const m=add(p,new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:pool(),color:col||'#ffffff',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),x,y+.01,z,false);m.rotation.x=-Math.PI/2;return m;}
// a black steel arched window (the architect's studio and the library both have one)
function archWindow(p,x,y,z,w,h,ry=0,{view='sky',glow=.55}={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const r=w/2;
 const sky=canvas(256,384,(c,W2,H)=>{const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#BFD9EA');gr.addColorStop(.7,'#EAF2F4');gr.addColorStop(1,'#F6EFE4');c.fillStyle=gr;c.fillRect(0,0,W2,H);
  if(view==='roofs'){for(let i=0;i<7;i++){const x0=i*40-10,hh=90+((i*37)%60);c.fillStyle='#8E99A6';c.beginPath();c.moveTo(x0,H-hh);c.lineTo(x0+20,H-hh-26);c.lineTo(x0+44,H-hh);c.lineTo(x0+44,H);c.lineTo(x0,H);c.fill();c.fillStyle='#E9DDC7';c.fillRect(x0+4,H-hh+2,36,hh);c.fillStyle='#C2704B';c.fillRect(x0+28,H-hh-34,6,14);for(let k=0;k<3;k++){c.fillStyle='#9FB0BF';c.fillRect(x0+8+k*11,H-hh+20,7,12);}}}
  else if(view==='trees'){c.strokeStyle='#8C7F70';c.lineWidth=3;for(let i=0;i<5;i++){c.beginPath();c.moveTo(60+i*40,H);c.lineTo(50+i*45,H*.35);c.stroke();}for(let i=0;i<40;i++){c.fillStyle=`rgba(${120+rnd()*40|0},${150+rnd()*40|0},${100+rnd()*30|0},.55)`;c.beginPath();c.arc(rnd()*W2,H*.15+rnd()*H*.45,14+rnd()*14,0,7);c.fill();}}
  else if(view==='city'){for(let i=0;i<9;i++){const x0=i*30,hh=120+((i*53)%150);c.fillStyle=['#7E93A8','#94A8BA','#6E8398'][i%3];c.fillRect(x0,H-hh,26,hh);for(let y=H-hh+8;y<H;y+=12)for(let k=4;k<22;k+=7){c.fillStyle='rgba(255,255,255,.35)';c.fillRect(x0+k,y,3,6);}}}});
 const s=new THREE.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,Math.PI,false);s.closePath();const sg=new THREE.ShapeGeometry(s,24);const ps=sg.attributes.position,uv=sg.attributes.uv;for(let i=0;i<ps.count;i++)uv.setXY(i,(ps.getX(i)+r)/w,ps.getY(i)/h);
 add(g,sg,new THREE.MeshStandardMaterial({map:sky,emissive:'#ffffff',emissiveMap:sky,emissiveIntensity:glow,roughness:.15}),0,0,.01,false);
 const fm=mat('#1E1C1E',{rough:.4,metalness:.3});const fr=new THREE.Shape();fr.moveTo(-r-.08,0);fr.lineTo(r+.08,0);fr.lineTo(r+.08,h-r);fr.absarc(0,h-r,r+.08,0,Math.PI,false);fr.lineTo(-r-.08,0);const hole=new THREE.Path();hole.moveTo(-r,0);hole.lineTo(r,0);hole.lineTo(r,h-r);hole.absarc(0,h-r,r,0,Math.PI,false);hole.lineTo(-r,0);fr.holes.push(hole);
 add(g,new THREE.ExtrudeGeometry(fr,{depth:.08,bevelEnabled:false,curveSegments:24}),fm,0,0,0,false);
 for(let i=1;i<4;i++)box(g,.035,h-r,.05,fm,-r+i*w/4,0,.04,.005);for(let k=1;k<4;k++)box(g,w,.035,.05,fm,0,k*(h-r)/4,.04,.005);
 for(let i=0;i<5;i++){const a=i/4*Math.PI;const m=add(g,new THREE.BoxGeometry(.035,r,.05),fm,Math.cos(a)*r/2,h-r+Math.sin(a)*r/2,.04,false);m.rotation.z=a-Math.PI/2;}
 return g;}
// a drawing of a dollhouse section, pinned up (the architect's walls are covered in them)
function sectionDrawing(i){return canvas(256,192,(c,w,h)=>{c.fillStyle='#F4F1EA';c.fillRect(0,0,w,h);c.strokeStyle='#6E6A64';c.lineWidth=2;c.strokeRect(14,14,w-28,h-28);const fl=2+(i%2);for(let k=1;k<fl;k++){c.beginPath();c.moveTo(14,14+k*(h-28)/fl);c.lineTo(w-14,14+k*(h-28)/fl);c.stroke();}
 for(let k=0;k<fl;k++){const y0=14+k*(h-28)/fl;const rh=(h-28)/fl;for(let j=0;j<3;j++){const x0=24+j*72+(i*13%20);c.strokeStyle='rgba(80,76,70,.6)';c.lineWidth=1;c.strokeRect(x0,y0+rh*.35,34,rh*.6);c.beginPath();c.arc(x0+50,y0+rh*.5,8,0,7);c.stroke();}c.fillStyle='rgba(201,143,46,.25)';c.fillRect(40+(i*29%120),y0+rh*.7,40,rh*.25);}
 c.fillStyle='#8C8273';c.font=`600 13px ${FONT}`;c.fillText(['SECTION A','DAY 1 PLAN','SECTION B','THE STAGE','DAY 2 PLAN','ELEVATION'][i%6],18,h-4);});}

export function buildPlanning(B){const X=tx();const A={screens:[],spinners:[],holo:[]};
 const stone=mat('#EFE6D6',{map:plasterTex('#EFE6D6'),bump:.06}),cream=mat('#F6EFE3',{rough:.6}),slate=mat('#6E7A88',{rough:.55,metalness:.15}),gold=mat('#C98F2E',{rough:.32,metalness:.6}),ink=mat('#1E1C1E',{rough:.4,metalness:.3});
 /* ===== shell ===== */
 box(B,W+1.3,.28,D+1.3,'#C9B79C',0,-.78,0,.08);box(B,W+.7,.5,D+.7,'#D6C8B4',0,-.5,0,.16);
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.herring,bump:.12,rough:.5}),-6.5,.04,0,false);
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.carpet,rough:1}),6.5,.04,0,false);
 box(B,W,.42,D,'#E6DCCB',0,F-.42,0,.05);box(B,W,.5,.18,'#DDD1BE',0,F-.46,D/2-.05,.05);
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,bump:.12,rough:.55}),-6.5,F+.04,0,false);add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.terrazzo,rough:.4}),6.5,F+.04,0,false);
 box(B,13.5,.5,D+.5,'#E6DCCB',-6.5,TOP,0,.1);
 // the walls: inside plaster, a divider between the rooms on each floor
 box(B,W,TOP,.3,stone,0,0,BACK+.15,.04);box(B,.3,TOP,D,stone,-W/2+.15,0,0,.04);box(B,.3,TOP,D,stone,W/2-.15,0,0,.04);
 box(B,.22,F-.42,D-1.6,'#F1EBE0',0,.08,-.8,.03);box(B,.22,F-.5,D-1.6,'#F1EBE0',0,F+.08,-.8,.03);
 // outside: cream stone in courses, a rusticated base, cornices, corner quoins
 const course=canvas(256,256,(c,w,h)=>{c.fillStyle='#EFE6D6';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='rgba(150,130,100,.28)';c.fillRect(0,y,w,2);for(let x=((y/32)%2)*48;x<w;x+=96)c.fillRect(x,y,2,32);}},{rep:[6,3]});
 const outer=mat('#fff',{map:course,bump:.15,rough:.8});
 box(B,.16,TOP+.5,D+.4,outer,-W/2-.06,0,0,.04);box(B,.16,TOP+.5,D+.4,outer,W/2+.06,0,0,.04);box(B,W+.4,TOP+.5,.16,outer,0,0,BACK-.06,.04);
 [[-W/2-.2,D+.7,.3],[W/2+.2,D+.7,.3]].forEach(([x,d,w])=>{box(B,w,1.2,d,'#E3D6C1',x,0,0,.04);for(const y of [F-.35,TOP-.25])box(B,w+.2,.32,d+.2,cream,x,y,0,.04);});
 box(B,W+.7,1.2,.3,'#E3D6C1',0,0,BACK-.2,.04);for(const y of [F-.35,TOP-.25])box(B,W+.9,.32,.5,cream,0,y,BACK-.2,.04);
 for(const x of [-W/2-.15,W/2+.15])for(let k=0;k<10;k++)box(B,.36,.4,.36,'#E9DFCD',x,1.2+k*.78,BACK-.05+(k%2)*.06,.03);
 // tall black arched windows outside on both side walls, two per floor, with flower boxes of red geraniums
 for(const side of [-1,1])for(const fl of [0,1])for(const z of [-2.6,1.4]){const x=side*(W/2+.15);const y=fl*F+.9+(fl?.1:0);archWindow(B,x,y,z,1.3,2.6,side<0?-Math.PI/2:Math.PI/2,{view:fl?'roofs':'trees',glow:.5});
  box(B,.3,.16,1.6,cream,x+side*.1,y-.16,z,.03);if(!fl){const fb=new THREE.Group();fb.position.set(x+side*.35,y-.12,z);B.add(fb);box(fb,.3,.26,1.4,'#B06A4A',0,-.26,0,.04);for(let i=0;i<7;i++)PL.bigBloom(fb,(rnd()-.5)*.2,.06,-.6+i*.2,i%2?'#C9483E':'#E07A4E',.8,new THREE.Vector3(side,.8,0));}}
 // the slate mansard roof on top: a steep lower slope with dormers and chimney pots
 {const R=new THREE.Group();R.position.y=TOP+.5;B.add(R);const rw=W+.8,rd=D+.8,h1=2.2,ins=.9;
  const g=new THREE.BufferGeometry();const v=[-rw/2,0,-rd/2, rw/2,0,-rd/2, rw/2,0,rd/2, -rw/2,0,rd/2, -rw/2+ins,h1,-rd/2+ins, rw/2-ins,h1,-rd/2+ins, rw/2-ins,h1,rd/2-ins, -rw/2+ins,h1,rd/2-ins];
  const idx=[0,1,5,0,5,4, 1,2,6,1,6,5, 2,3,7,2,7,6, 3,0,4,3,4,7, 4,5,6,4,6,7];g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(idx);g.computeVertexNormals();
  const seam=canvas(256,64,(c,w,h)=>{c.fillStyle='#6E7A88';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){c.fillStyle='#808C99';c.fillRect(x,0,3,h);}for(let y=0;y<h;y+=16){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,y,w,1);}},{rep:[8,2]});
  const uvs=[0,0,1,0,1,1,0,1,.05,.9,.95,.9,.95,.1,.05,.1];g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs.map((u,i)=>u*(i%2?2:8)),2));
  const roof=new THREE.Mesh(g,mat('#fff',{map:seam,rough:.55,metalness:.15,side:THREE.DoubleSide}));roof.castShadow=true;R.add(roof);
  box(R,rw-2*ins+.2,.14,rd-2*ins+.2,'#5E6875',0,h1,0,.04);for(let i=0;i<40;i++)add(R,geo('crest',()=>new THREE.ConeGeometry(.05,.22,4)),ink,-rw/2+ins+.3+i*(rw-2*ins-.6)/39,h1+.25,0,false);
  box(R,rw-2*ins,.06,.06,ink,0,h1+.14,0,.01);
  // dormers on the front and sides of the slope
  const dormer=(x,z,ry)=>{const d=new THREE.Group();d.position.set(x,.55,z);d.rotation.y=ry;R.add(d);box(d,1.1,1.15,.9,cream,0,0,-.3,.05);const dr=add(d,geo('drf',()=>{const s=new THREE.Shape();s.moveTo(-.7,0);s.lineTo(0,.55);s.lineTo(.7,0);s.closePath();const e=new THREE.ExtrudeGeometry(s,{depth:1.1,bevelEnabled:false});e.translate(0,0,-.95);return e;}),slate,0,1.15,0);
   archWindow(d,0,.18,.16,.62,.88,0,{view:'roofs',glow:.6});};
  for(const x of [-8.5,-3,3,8.5])dormer(x,rd/2-.55,0);for(const z of [-2.2,2.2]){dormer(-rw/2+.55,z,-Math.PI/2);dormer(rw/2-.55,z,Math.PI/2);}
  // chimney stacks with terracotta pots
  for(const [x,z] of [[-7,-2.8],[6.2,-2.8]]){const c=new THREE.Group();c.position.set(x,0,z);R.add(c);box(c,1.0,3.4,.7,mat('#fff',{map:X.brick,bump:.2}),0,0,0,.03);box(c,1.15,.18,.85,cream,0,3.4,0,.03);for(let i=0;i<3;i++){add(c,geo('cpot',()=>new THREE.CylinderGeometry(.11,.14,.45,12)),mat('#C2704B',{rough:.8}),-.3+i*.3,3.8,0);}}}
 /* ===== DRAFTING STUDIO (ground, left) ===== */
 const ds=new THREE.Group();B.add(ds);
 // the back wall: ledges full of pinned section drawings, like the architect's studio
 for(let r=0;r<2;r++){box(ds,10.8,.06,.22,'#F6EFE3',-6.8,1.9+r*1.35,BACK+.42,.01);for(let i=0;i<6;i++){const x=-11.6+i*1.85+(r?.5:0);const fr=box(ds,1.5,1.12,.04,'#E9E2D6',x,1.96+r*1.35,BACK+.38,.01);fr.rotation.x=-.08;const pl=add(ds,new THREE.PlaneGeometry(1.4,1.02),mat('#fff',{map:sectionDrawing(i+r*6),rough:.9}),x,2.47+r*1.35,BACK+.43,false);pl.rotation.x=-.08;}}
 // the big plan table: covered in drawings, book stacks, pen cups, orchids, a white model, a marble sample, a bust
 {const g=new THREE.Group();g.position.set(-7.6,.08,-1.1);ds.add(g);box(g,4.2,.08,2.0,'#F7F4EE',0,.92,0,.02);[[-1.95,-.85],[1.95,-.85],[-1.95,.85],[1.95,.85]].forEach(([x,z])=>box(g,.08,.92,.08,ink,x,0,z,.01));box(g,4.0,.05,.05,ink,0,.3,-.85,.01);box(g,4.0,.05,.05,ink,0,.3,.85,.01);
  const plan=canvas(512,256,(c,w,h)=>{c.fillStyle='#FDFCF8';c.fillRect(0,0,w,h);c.strokeStyle='#4A5A78';c.lineWidth=2;c.strokeRect(20,20,w-40,h-40);for(let i=0;i<5;i++){c.strokeRect(40+i*90,50,70,60+((i*23)%60));}c.beginPath();c.arc(380,170,48,0,7);c.stroke();c.setLineDash([6,5]);c.beginPath();c.moveTo(30,200);c.lineTo(w-30,200);c.stroke();c.setLineDash([]);c.fillStyle='rgba(199,126,130,.35)';c.fillRect(140,140,120,40);c.fillStyle='#4A5A78';c.font=`700 16px ${FONT}`;c.fillText('DAY 1 · DAY 2 · DAY 3',40,240);});
  [[-.9,0,-.1,.12],[.8,.1,.2,-.08],[.2,.002,-.3,.3]].forEach(([x,y,z,r],i)=>{const m=add(g,new THREE.PlaneGeometry(1.7,.95),mat('#fff',{map:plan,rough:.9}),x,.965+i*.002,z,false);m.rotation.set(-Math.PI/2,0,r);});
  for(const [x,z,n] of [[1.6,-.6,5],[-1.6,.55,4],[1.7,.5,3]]){for(let i=0;i<n;i++){const b=box(g,.5-(i%2)*.06,.07,.36,['#262119','#C77E82','#E9E1D3','#6E6079','#8A9068','#B06A4A'][(i+x*3|0)%6],x+(rnd()-.5)*.04,.96+i*.07,z,.01);b.rotation.y=(rnd()-.5)*.2;}}
  for(const [x,z] of [[-1.7,-.6],[-1.45,-.68]]){add(g,geo('pcup',()=>new THREE.CylinderGeometry(.07,.06,.16,14)),new THREE.MeshPhysicalMaterial({color:'#E8F0F2',transparent:true,opacity:.5,roughness:.05}),x,1.04,z);for(let i=0;i<7;i++){const pen=add(g,geo('pen',()=>new THREE.CylinderGeometry(.008,.008,.26,5)),mat(['#C9483E','#F2C14E','#3C9AA8','#6E6079','#7DB047','#262119','#E07A4E'][i]),x+(i%3-1)*.025,1.15,z+(Math.floor(i/3)-1)*.025,false);pen.rotation.set((rnd()-.5)*.3,0,(rnd()-.5)*.3);}}
  const vase=add(g,geo('orv',()=>new THREE.CylinderGeometry(.09,.07,.32,14)),mat('#F6EFE3',{rough:.3}),-1.0,1.12,.7);for(let i=0;i<9;i++){const st=add(g,geo('ors',()=>new THREE.CylinderGeometry(.006,.006,.5,4)),mat('#7A8A4A'),-1.0+(i%3-1)*.05,1.45,.7+(Math.floor(i/3)-1)*.05,false);st.rotation.z=(i%3-1)*.25;PL.bigBloom(g,-1.0+(i%3-1)*.16,1.6+(i%2)*.1,.7+(Math.floor(i/3)-1)*.12,i%2?'#E8A05C':'#F2C27A',.75,new THREE.Vector3(i%3-1,.5,1),'#C9483E');}
  const mdl=new THREE.Group();mdl.position.set(.3,.96,.45);g.add(mdl);box(mdl,.7,.04,.45,'#FFFFFF',0,0,0,.01);box(mdl,.5,.22,.3,'#FFFFFF',-.05,.04,0,.01);box(mdl,.22,.34,.22,'#FFFFFF',.2,.04,-.05,.01);add(mdl,new THREE.CylinderGeometry(.1,.1,.06,16,1,false,0,Math.PI),mat('#FFFFFF'),-.05,.29,0).rotation.set(Math.PI/2,0,Math.PI/2);
  box(g,.3,.4,.06,'#E7E1D8',1.1,.96,-.75,.01).rotation.y=.3;add(g,geo('bust',()=>new THREE.SphereGeometry(.13,16,12)),mat('#EFEAE2',{rough:.5}),-.4,1.2,-.75);box(g,.18,.14,.16,'#EFEAE2',-.4,.96,-.75,.02);
  const rl=box(g,.9,.02,.06,'#E9E1D3',.5,.965,-.35,.005);rl.rotation.y=.4;
  [[-1,.95,Math.PI],[1.1,.95,Math.PI]].forEach(([x,z,ry])=>{});}
 // the tilted drafting touch table (the blueprint screen with a stylus)
 {const g=new THREE.Group();g.position.set(-11.0,.08,-2.6);g.rotation.y=.35;ds.add(g);box(g,.12,.85,.12,ink,0,0,0,.02);box(g,1.0,.06,.7,ink,0,0,0,.02);
  const top=new THREE.Group();top.position.set(0,.95,0);top.rotation.x=-.55;g.add(top);box(top,1.7,.06,1.05,ink,0,0,0,.02);
  const bp=canvas(512,320,(c,w,h)=>{c.fillStyle='#F3F7FB';c.fillRect(0,0,w,h);c.fillStyle='#E1E8F0';c.fillRect(0,0,70,h);for(let i=0;i<8;i++){c.fillStyle='#C9D4E2';c.fillRect(8,14+i*24,54,14);}c.strokeStyle='#5D7397';c.lineWidth=2;c.beginPath();c.arc(250,160,80,0,7);c.stroke();c.beginPath();c.arc(250,160,46,0,7);c.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.moveTo(250+Math.cos(a)*46,160+Math.sin(a)*46);c.lineTo(250+Math.cos(a)*80,160+Math.sin(a)*80);c.stroke();}c.strokeRect(360,60,120,80);c.strokeRect(360,170,120,100);c.strokeRect(100,40,90,70);c.strokeStyle='#C9483E';c.strokeRect(370,180,60,40);c.fillStyle='#5D7397';c.font=`700 13px ${FONT}`;c.fillText('THE STAGE',220,165);c.fillText('LOBBY',380,105);});
  add(top,new THREE.PlaneGeometry(1.6,.95),new THREE.MeshStandardMaterial({map:bp,emissive:'#ffffff',emissiveMap:bp,emissiveIntensity:.7,roughness:.3}),0,.035,0,false).rotation.x=-Math.PI/2;
  const sty=add(top,geo('stylus',()=>new THREE.CylinderGeometry(.008,.004,.18,6)),mat('#262119'),.2,.12,.1,false);sty.rotation.set(.6,0,-.6);A.stylus=sty;}
 // the light table along the side: photo slides in mounts and magnifying glasses
 {const g=new THREE.Group();g.position.set(-12.2,.08,1.6);g.rotation.y=Math.PI/2;ds.add(g);box(g,3.0,.88,.8,'#26222A',0,0,0,.03);
  const lt=canvas(512,128,(c,w,h)=>{c.fillStyle='#FFFDF6';c.fillRect(0,0,w,h);for(let i=0;i<14;i++){const x=12+(i%7)*70,y=12+Math.floor(i/7)*58;c.fillStyle='#6E6A64';c.fillRect(x,y,56,46);c.fillStyle=['#E9C4A6','#C9D4E2','#D8E4C8','#F2D4CF','#E7D9B0'][i%5];c.fillRect(x+7,y+7,42,32);}});
  add(g,new THREE.PlaneGeometry(2.9,.72),new THREE.MeshStandardMaterial({map:lt,emissive:'#FFF7E6',emissiveMap:lt,emissiveIntensity:.9,roughness:.2}),0,.885,0,false).rotation.x=-Math.PI/2;
  for(const [x,z] of [[-.6,.15],[.7,-.1]]){const m=new THREE.Group();m.position.set(x,.89,z);g.add(m);add(m,new THREE.TorusGeometry(.1,.015,8,24),mat('#BFC3C7',{metalness:.7,rough:.25}),0,.12,0,false);add(m,new THREE.CircleGeometry(.1,20),new THREE.MeshPhysicalMaterial({color:'#E8F2F4',transparent:true,opacity:.35,roughness:0}),0,.12,0,false);box(m,.02,.12,.02,'#262119',0,0,0,.005);}
  lightPool(ds,-12.2,.09,1.6,1.4,'#FFF3D6');}
 // a monstera in a basket, a fiddle fig by the window, a plaster bust on a plinth
 PL.pot(ds,-1.0,.08,-4.6,.34,.5,'basket');PL.monstera2(ds,-1.0,.55,-4.6,1.0);PL.pot(ds,-12.3,.08,-4.4,.3,.5,'cream');PL.fiddle(ds,-12.3,.55,-4.4,2.0);
 box(ds,.5,1.1,.5,'#F6EFE3',-2.2,.08,-4.7,.03);add(ds,geo('bust2',()=>{const q=new THREE.SphereGeometry(.2,20,14);q.scale(.85,1.05,.9);return q;}),mat('#EFEAE2',{rough:.45}),-2.2,1.48,-4.7);box(ds,.3,.2,.25,'#EFEAE2',-2.2,1.18,-4.7,.03);
 rug(ds,-6.8,.08,1.6,5.2,2.6,X.jute);pendant(ds,-7.6,F-.42,-1.1,1.0,'#C98F2E');pendant(ds,-5.6,F-.42,-1.1,1.0,'#C98F2E');lightPool(ds,-7.6,.09,-1.1,2.2);
 const dsl=new THREE.PointLight('#FFE6C4',1.4,9,1.5);dsl.position.set(-6.8,3.2,0);ds.add(dsl);
 // chairs at the plan table
 chair(ds,-8.6,.08,-2.55,0,'#C98F2E',{type:'boucle'});chair(ds,-6.6,.08,-2.55,0,'#E7E2DA',{type:'boucle'});
 /* ===== WAR ROOM (ground, right) ===== */
 const wr=new THREE.Group();B.add(wr);
 // the whiteboard week grid with names down the side and sticky notes (the planning wall)
 {const wb=canvas(1024,512,(c,w,h)=>{c.fillStyle='#FBFBFA';c.fillRect(0,0,w,h);c.strokeStyle='#3A3A44';c.lineWidth=3;const cols=['WHO','DAY -14','DAY -7','DAY 1','DAY 2','DAY 3','DONE'];const cw=(w-40)/cols.length;
   cols.forEach((t,i)=>{c.strokeRect(20+i*cw,20,cw,h-40);c.fillStyle='#3A3A44';c.font=`700 26px 'Caveat',cursive`;c.fillText(t,30+i*cw,52);});const rows=['Noor','Remy','Rocco','Gus','Wren','Lotte','Clem'];rows.forEach((n,r)=>{const y=70+r*60;c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke();c.fillStyle='#BDBDC4';c.fillRect(28,y+16,cw-20,22);c.fillStyle='#3A3A44';c.font=`600 22px 'Caveat',cursive`;c.fillText(n,34,y+34);
    for(let k=0;k<5;k++){if(((r*7+k*3)%4)===0)continue;const sx=20+(k+1)*cw+10+((r+k)%3)*20,sy=y+8;c.fillStyle=['#F7E36B','#F4A6C0','#9EE0C8','#FFB347','#A8C8F0','#C3E36B'][(r+k)%6];c.fillRect(sx,sy,40,40);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(sx+6,sy+12,26,2);c.fillRect(sx+6,sy+20,20,2);}});});
  box(wr,6.6,3.0,.06,'#D0D3D8',6.5,.95,BACK+.36,.02);add(wr,new THREE.PlaneGeometry(6.4,2.85),mat('#fff',{map:wb,rough:.35}),6.5,.95+1.5,BACK+.4,false);box(wr,6.4,.08,.14,'#BFC3C7',6.5,.88,BACK+.45,.01);
  for(let i=0;i<4;i++)box(wr,.12,.03,.03,['#C9483E','#262119','#3C9AA8','#7DB047'][i],5.0+i*.2,.97,BACK+.48,.005);}
 // the rules and agenda wall on the divider, in marker
 {const rw=canvas(256,512,(c,w,h)=>{c.fillStyle='#FCFCFB';c.fillRect(0,0,w,h);c.fillStyle='#2E2E36';c.font=`700 30px 'Caveat',cursive`;c.fillText('Ground rules',18,44);c.font=`600 24px 'Caveat',cursive`;['→ show up prepared','→ one voice at a time','→ ideas before details','→ decide, then write it','→ have fun with it'].forEach((t,i)=>c.fillText(t,18,92+i*36));
   c.font=`700 28px 'Caveat',cursive`;c.fillText('Agenda',18,300);c.font=`600 22px 'Caveat',cursive`;['9:00  goals','9:30  the 3 days','10:30 break','11:00 the offer','12:00 dates'].forEach((t,i)=>c.fillText(t,18,340+i*32));});
  const p=add(wr,new THREE.PlaneGeometry(1.6,3.0),mat('#fff',{map:rw,rough:.4}),.13,2.0,-2.2,false);p.rotation.y=Math.PI/2;}
 // the year wheel on the right wall: rings, coloured arcs, cards, clips and red string
 {const yw=canvas(512,512,(c,w,h)=>{c.fillStyle='#FBFAF7';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2;c.strokeStyle='#3A3A44';c.lineWidth=2;[200,150,100,62].forEach(r=>{c.beginPath();c.arc(cx,cy,r,0,7);c.stroke();});for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.moveTo(cx+Math.cos(a)*62,cy+Math.sin(a)*62);c.lineTo(cx+Math.cos(a)*200,cy+Math.sin(a)*200);c.stroke();}
   const arcs=[[0,.9,'#E86A9A',170],[1.2,2.1,'#7DB047',125],[2.6,3.3,'#F2C14E',170],[3.6,4.6,'#E07A4E',125],[4.9,5.8,'#3FA8D8',170]];arcs.forEach(([a0,a1,col,r])=>{c.strokeStyle=col;c.lineWidth=30;c.beginPath();c.arc(cx,cy,r,a0,a1);c.stroke();});
   c.strokeStyle='#C9282E';c.lineWidth=3;c.beginPath();arcs.forEach(([a0,a1,,r],i)=>{const a=(a0+a1)/2;const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r;i?c.lineTo(x,y):c.moveTo(x,y);});c.closePath();c.stroke();
   arcs.forEach(([a0,a1,col],i)=>{const a=(a0+a1)/2;const x=cx+Math.cos(a)*232,y=cy+Math.sin(a)*232;c.fillStyle=col;c.fillRect(x-26,y-16,52,32);c.fillStyle='#BFC3C7';c.fillRect(cx+Math.cos(a)*((i%2)?125:170)-5,cy+Math.sin(a)*((i%2)?125:170)-5,10,10);});
   c.fillStyle='#3A3A44';c.font=`700 22px 'Caveat',cursive`;c.textAlign='center';c.fillText('the launch year',cx,cy+6);});
  const p=add(wr,new THREE.PlaneGeometry(2.6,2.6),mat('#fff',{map:yw,rough:.5}),W/2-.32,2.2,-2.6,false);p.rotation.y=-Math.PI/2;}
 // the touch calendar on the wall (the family-calendar screen), by the door
 {const cal=canvas(512,320,(c,w,h)=>{c.fillStyle='#FFFFFF';c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`700 22px Georgia,serif`;c.fillText('Your launch',60,34);c.fillStyle='#E9EEF4';c.fillRect(0,0,44,h);
   const days=['Mon','Tue','Wed','Thu','Fri'];days.forEach((d,i)=>{c.fillStyle='#262119';c.font=`600 16px ${FONT}`;c.fillText(d,60+i*90,70);});
   const ev=[[0,1,'Invite email','#F6D39A'],[1,2,'Reminder','#BFE3EA'],[2,0,'Day 1 live','#F4B6C2'],[3,0,'Day 2 live','#D7C2F0'],[4,0,'Day 3 live','#F8C9A4'],[4,2,'Cart closes','#C9E3B3']];ev.forEach(([d,r,t,col])=>{c.fillStyle=col;c.beginPath();c.roundRect(58+d*90,86+r*66,84,58,8);c.fill();c.fillStyle='#262119';c.font=`600 13px ${FONT}`;c.fillText(t,64+d*90,106+r*66);});});
  box(wr,1.9,1.2,.08,'#F1F1F0',11.8,1.5,BACK+.38,.05);add(wr,new THREE.PlaneGeometry(1.76,1.08),new THREE.MeshStandardMaterial({map:cal,emissive:'#ffffff',emissiveMap:cal,emissiveIntensity:.55}),11.8,2.1,BACK+.43,false);}
 // THE MAP TABLE in the middle: a glowing table with the whole archipelago on it as glass models and turning rings
 {const g=new THREE.Group();g.position.set(6.0,.08,-.4);wr.add(g);box(g,4.0,.85,2.4,'#F1F1F0',0,0,0,.05);box(g,4.1,.06,2.5,ink,0,.85,0,.02);
  const map=canvas(512,320,(c,w,h)=>{c.fillStyle='#1C2650';c.fillRect(0,0,w,h);for(let i=0;i<70;i++){c.strokeStyle='rgba(120,150,255,.25)';c.beginPath();c.moveTo(rnd()*w,rnd()*h);c.lineTo(rnd()*w,rnd()*h);c.stroke();}
   const isl=[[110,170,'PLAN'],[200,100,'STUDIO'],[300,190,'LIVE'],[400,110,'SHOP'],[250,260,'BANK']];c.strokeStyle='rgba(140,200,255,.8)';c.lineWidth=3;c.setLineDash([8,6]);c.beginPath();isl.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.setLineDash([]);
   isl.forEach(([x,y,t])=>{const gr=c.createRadialGradient(x,y,0,x,y,40);gr.addColorStop(0,'rgba(140,220,255,.6)');gr.addColorStop(1,'rgba(140,220,255,0)');c.fillStyle=gr;c.beginPath();c.arc(x,y,40,0,7);c.fill();c.fillStyle='#E9F6FF';c.font=`700 14px ${FONT}`;c.textAlign='center';c.fillText(t,x,y+34);});
   c.fillStyle='rgba(90,220,200,.9)';for(let i=0;i<18;i++)c.fillRect(30+i*10,h-30,6,12);c.fillStyle='#E9F6FF';c.font=`700 12px ${FONT}`;c.textAlign='left';c.fillText('LAUNCH PLAN · LOADING',30,h-38);});
  add(g,new THREE.PlaneGeometry(3.8,2.25),new THREE.MeshStandardMaterial({map:map,emissive:'#ffffff',emissiveMap:map,emissiveIntensity:.85,roughness:.25}),0,.915,0,false).rotation.x=-Math.PI/2;
  const glass=new THREE.MeshPhysicalMaterial({color:'#DFF2FF',transparent:true,opacity:.55,roughness:.05,emissive:'#7FC8FF',emissiveIntensity:.35});
  const spots=[[-1.25,.1],[-.55,-.6],[.35,.3],[1.15,-.55],[.0,.85]];spots.forEach(([x,z],i)=>{const m=new THREE.Group();m.position.set(x,.92,z);g.add(m);add(m,new THREE.CylinderGeometry(.24,.26,.05,18),crystalMat('#FFFFFF'),0,0,0,false);
   for(let k=0;k<3;k++)box(m,.08+((i+k)%2)*.04,.1+((i*3+k)%4)*.06,.08,glass,-.08+k*.08,.03,(k%2)*.06-.03,.01);if(i===2){const st=add(m,geo('mtower',()=>new THREE.BoxGeometry(.1,.38,.1)),glass,.0,.22,-.08,false);}
   const ring=add(m,new THREE.TorusGeometry(.36,.012,6,40),new THREE.MeshBasicMaterial({color:new THREE.Color(.6,1.6,2.0),transparent:true,opacity:.8}),0,.03,0,false);ring.rotation.x=Math.PI/2;A.holo.push(ring);});
  const big=add(g,new THREE.TorusGeometry(.9,.01,6,64),new THREE.MeshBasicMaterial({color:new THREE.Color(.6,1.5,2.0),transparent:true,opacity:.6}),.35,.95,.3,false);big.rotation.x=Math.PI/2;A.holo.push(big);
  const tl=new THREE.PointLight('#8FD0FF',1.6,5,1.6);tl.position.set(0,1.6,0);g.add(tl);lightPool(wr,6,.09,-.4,2.6,'#9FD4FF');}
 // stools around the map table, a sideboard with coffee and croissants, stairs up the right wall
 for(const [x,z] of [[4.2,1.4],[5.6,1.6],[7.0,1.6],[8.3,1.3]])chair(wr,x,.08,z,Math.PI,'#C9A16B',{type:'stool'});
 {const g=new THREE.Group();g.position.set(2.0,.08,-4.6);wr.add(g);box(g,2.2,.88,.55,mat('#fff',{map:woodTex('#8A6448',3,'sb'),rough:.45}),0,0,0,.03);box(g,.4,.42,.32,'#262119',-.7,.88,0,.03);add(g,geo('urn',()=>new THREE.CylinderGeometry(.12,.14,.3,16)),mat('#BFC3C7',{metalness:.6,rough:.25}),-.2,1.03,0);
  for(let i=0;i<4;i++)add(g,geo('lcup',()=>new THREE.CylinderGeometry(.05,.04,.13,12)),mat('#C3E36B',{rough:.4}),.25+i*.14,.95,.1);box(g,.5,.05,.32,'#E9D4A6',.55,.88,-.05,.01);for(let i=0;i<3;i++){const cr=add(g,geo('crois',()=>new THREE.TorusGeometry(.07,.035,8,16,Math.PI*1.3)),mat('#D99A4E',{rough:.6}),.4+i*.14,.95,-.05,false);cr.rotation.x=Math.PI/2;}}
 for(let i=0;i<12;i++)box(wr,1.1,.14,.5,mat('#fff',{map:woodTex('#6E5434',2,'pst'),rough:.6}),12.2,i*(F/12),3.2-i*.42,.03);
 pendant(wr,5.2,F-.42,-.4,1.0,'#262119');pendant(wr,6.8,F-.42,-.4,1.0,'#262119');PL.pot(wr,.8,.08,3.4,.3,.5,'terracotta');PL.fern(wr,.8,.58,3.4,1);
 const wrl=new THREE.PointLight('#FFE9CF',1.2,9,1.5);wrl.position.set(7,3.2,1);wr.add(wrl);
 /* ===== LIBRARY (upstairs, left) ===== */
 const lb=new THREE.Group();lb.position.y=F;B.add(lb);
 archWindow(lb,-7.0,.6,BACK+.32,2.0,3.4,0,{view:'trees',glow:.7});box(lb,2.5,.12,.4,cream,-7.0,.5,BACK+.45,.02);
 for(let i=0;i<9;i++){add(lb,geo('balu',()=>{const pts=[[0,0],[.06,0],[.06,.04],[.04,.1],[.07,.22],[.04,.34],[.05,.4],[0,.4]].map(([a,b])=>new THREE.Vector2(a,b));return new THREE.LatheGeometry(pts,10);}),cream,-7.9+i*.22,.62,BACK+.5);}box(lb,2.2,.06,.14,cream,-7.0,1.02,BACK+.5,.01);
 // books floor to ceiling on the left wall
 {const g=new THREE.Group();g.position.set(-W/2+.45,.08,-.4);g.rotation.y=Math.PI/2;lb.add(g);const sw=mat('#F6EFE3',{rough:.6});box(g,6.4,4.1,.08,sw,0,0,-.22,.02);for(let k=0;k<=6;k++)box(g,.08,4.1,.48,sw,-3.2+k*1.066,0,0,.01);
  for(let r=0;r<6;r++){box(g,6.4,.05,.48,sw,0,.05+r*.68,0,.01);for(let k=0;k<6;k++)books(g,-2.67+k*1.066,.1+r*.68,0,8,.9);}}
 // the desk with the striped skirt and the pink chair, a lamp, papers
 {const g=new THREE.Group();g.position.set(-4.0,.08,-4.4);lb.add(g);const sk=canvas(128,64,(c,w,h)=>{for(let i=0;i<16;i++){c.fillStyle=i%2?'#F7EDE6':'#C9585E';c.fillRect(i*8,0,8,h);}});
  box(g,2.0,.06,.8,'#F7F4EE',0,.86,0,.02);add(g,new THREE.BoxGeometry(2.0,.84,.8),mat('#fff',{map:sk,rough:.9}),0,.43,0);
  const lap=new THREE.Group();lap.position.set(-.2,.92,.05);g.add(lap);box(lap,.6,.025,.42,'#D6D8DB',0,0,0,.01);const sc=new THREE.Group();sc.position.set(0,0,-.2);sc.rotation.x=-.28;lap.add(sc);box(sc,.6,.4,.025,'#D6D8DB',0,0,0,.01);add(sc,new THREE.PlaneGeometry(.56,.36),screenMat(SCR.mail,256,170),0,.2,.015,false);
  const lp=new THREE.Group();lp.position.set(.75,.89,-.2);g.add(lp);add(lp,new THREE.CylinderGeometry(.09,.1,.03,14),mat('#262119'),0,.015,0);const ar=box(lp,.025,.5,.025,'#262119',.05,0,0,.005);ar.rotation.z=-.3;add(lp,new THREE.ConeGeometry(.1,.16,16,1,true),new THREE.MeshStandardMaterial({color:'#262119',side:THREE.DoubleSide}),-.12,.55,0).rotation.z=2.2;
  for(let i=0;i<4;i++){const pp=box(g,.3,.01,.4,'#FFFFFF',.35+i*.03,.89+i*.006,.15,.003);pp.rotation.y=(rnd()-.5)*.3;}lightPool(lb,-4.0,.09,-4.2,1.4);}
 chair(lb,-4.2,.08,-3.5,Math.PI,'#F2C0C8',{type:'velvet'});
 // a gallery of pinned photos above an old writing desk
 {const pg=canvas(256,320,(c,w,h)=>{c.fillStyle='#F1EBE0';c.fillRect(0,0,w,h);for(let i=0;i<12;i++){const x=10+(i%3)*80,y=10+Math.floor(i/3)*76;c.fillStyle='#FFFFFF';c.fillRect(x,y,68,64);c.fillStyle=['#8E99A6','#B6AFC4','#C9B79C','#9AA88A'][i%4];c.fillRect(x+5,y+5,58,46);}});const p=add(lb,new THREE.PlaneGeometry(1.8,2.2),mat('#fff',{map:pg,rough:.9}),-.13,2.2,-3.0,false);p.rotation.y=-Math.PI/2;}
 // the pastel toy desk by the glass (grey chair with a fluffy green pillow, pink keyboard, mirror, toys on a shelf)
 {const g=new THREE.Group();g.position.set(-2.0,.08,-1.0);g.rotation.y=-Math.PI/2;lb.add(g);box(g,1.8,.06,.75,'#FBFAF7',0,.82,0,.02);[-.85,.85].forEach(x=>box(g,.06,.82,.7,'#FBFAF7',x,0,0,.01));
  box(g,1.6,.5,.2,'#FBFAF7',0,.88,-.28,.02);for(let i=0;i<8;i++)add(g,geo('toy',()=>new THREE.SphereGeometry(.05,10,8)),mat(['#F2C14E','#9EE0C8','#F4A6C0','#E07A4E','#A8C8F0','#C3E36B','#C79BD8','#F7F3EA'][i]),-.65+i*.18,1.43,-.28);
  box(g,.55,.03,.2,'#F4A6C0',-.1,.86,.12,.01);for(let i=0;i<10;i++)box(g,.04,.015,.04,'#FFFFFF',-.32+(i%5)*.11,.885,.07+Math.floor(i/5)*.08,.003);
  add(g,new THREE.TorusGeometry(.12,.015,8,20),mat('#E9E1D3'),.55,1.05,-.1,false);add(g,new THREE.CircleGeometry(.12,20),new THREE.MeshPhysicalMaterial({color:'#DDE7EA',roughness:.03,metalness:.7}),.55,1.05,-.098,false);
  PL.pot(g,.75,.85,.1,.08,.12,'blush');PL.fern(g,.75,.97,.1,.35);
  const ch=new THREE.Group();ch.position.set(0,0,.85);ch.rotation.y=Math.PI;g.add(ch);chair(ch,0,0,0,Math.PI,'#BFC3C7',{type:'office'});add(ch,geo('fluff',()=>{const q=new THREE.IcosahedronGeometry(.2,1);const ps=q.attributes.position;for(let i=0;i<ps.count;i++){const s=1+(rnd()-.5)*.35;ps.setXYZ(i,ps.getX(i)*s,ps.getY(i)*s*.6,ps.getZ(i)*s);}q.computeVertexNormals();return q;}),mat('#9CD65A',{rough:1,flat:true}),0,.72,-.2);}
 rug(lb,-6.0,.08,-.6,4.0,3.0,X.persian);PL.pot(lb,-10.6,.08,-4.5,.3,.5,'sage');PL.olive(lb,-10.6,.55,-4.5,2.0);
 {const a=new THREE.Group();a.position.set(-9.6,.08,1.4);a.rotation.y=.7;lb.add(a);box(a,.95,.42,.9,mat('#fff',{map:X.boucle,bump:.5,rough:1}),0,0,0,.18);box(a,.95,.7,.24,mat('#fff',{map:X.boucle,bump:.5,rough:1}),0,.3,-.36,.12);[-.42,.42].forEach(x=>box(a,.18,.55,.9,mat('#fff',{map:X.boucle,bump:.5,rough:1}),x,.2,0,.09));}
 pendant(lb,-6.0,TOP-F-.0,-.6,1.2,'#F6EFE3');const lbl=new THREE.PointLight('#FFE9CF',1.2,9,1.5);lbl.position.set(-6,3.2,0);lb.add(lbl);
 /* ===== KICKOFF ROOM (upstairs, right, under a glass roof) ===== */
 const ko=new THREE.Group();ko.position.y=F;B.add(ko);const KH=TOP-F+1.4;
 // the glass roof on black steel beams (the room rises into the mansard)
 for(let i=0;i<7;i++){box(ko,.12,.22,D,ink,1+i*1.85,KH-.3,0,.01);}box(ko,13,.22,.12,ink,6.5,KH-.3,BACK+.4,.01);box(ko,13,.22,.12,ink,6.5,KH-.3,D/2-.3,.01);
 add(ko,new THREE.PlaneGeometry(12.6,D-.6),new THREE.MeshPhysicalMaterial({color:'#DCEBF2',transparent:true,opacity:.18,roughness:.05,side:THREE.DoubleSide,depthWrite:false}),6.5,KH-.1,0,false).rotation.x=Math.PI/2;
 for(let i=0;i<5;i++){const s=add(ko,geo('kspot',()=>new THREE.CylinderGeometry(.07,.09,.22,12)),ink,2.2+i*2.2,KH-.55,-.6);s.rotation.x=.5;}
 // the city view on the right wall (the team above a city)
 archWindow(ko,W/2-.32,.5,-.6,2.6,3.4,-Math.PI/2,{view:'city',glow:.75});
 // the long table with orange-wood chairs, collages, lime cups, croissants, notebooks, pink flowers
 {const g=new THREE.Group();g.position.set(6.4,.08,-.6);ko.add(g);const wtop=mat('#fff',{map:woodTex('#C9935F',3,'ktable'),rough:.4});box(g,5.2,.08,1.5,wtop,0,.82,0,.04);for(const x of [-2.3,2.3])for(const z of [-.55,.55])box(g,.08,.82,.08,wtop,x,0,z,.02);
  const col=canvas(256,192,(c,w,h)=>{c.fillStyle='#F6F1E8';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){c.save();c.translate(20+rnd()*(w-40),20+rnd()*(h-40));c.rotate((rnd()-.5)*.5);c.fillStyle=['#8FB8D8','#D9A9A0','#B9CC9A','#E7D6A8','#C7B3DA'][i%5];c.fillRect(-26,-18,52,36);c.restore();}});
  [[-1.6,.1,.2],[0,-.1,-.15],[1.5,.15,.1]].forEach(([x,z,r])=>{const m=add(g,new THREE.PlaneGeometry(1.1,.8),mat('#fff',{map:col,rough:.9}),x,.865,z,false);m.rotation.set(-Math.PI/2,0,r);});
  for(let i=0;i<6;i++)add(g,geo('lcup',()=>new THREE.CylinderGeometry(.05,.04,.13,12)),mat('#C3E36B',{rough:.4}),-2.0+i*.8,.93,(i%2?.5:-.5));
  for(let i=0;i<3;i++){const cr=add(g,geo('crois',()=>null),mat('#D99A4E',{rough:.6}),-.6+i*.15,.9,.3,false);cr.rotation.x=Math.PI/2;}
  const v=add(g,geo('kvase',()=>new THREE.CylinderGeometry(.06,.05,.22,12)),new THREE.MeshPhysicalMaterial({color:'#E8F2F4',transparent:true,opacity:.5,roughness:.05}),.6,.97,.05);for(let i=0;i<5;i++)PL.bigBloom(g,.6+(i%3-1)*.06,1.14+(i%2)*.05,.05+(i>2?.05:-.04),'#F4A6C0',.7,new THREE.Vector3(i%3-1,.8,.5));
  const oc=mat('#fff',{map:woodTex('#D08A4A',2,'ochair'),rough:.5});
  for(const [x,z,ry] of [[-1.8,1.15,Math.PI],[-.6,1.15,Math.PI],[.6,1.15,Math.PI],[1.8,1.15,Math.PI],[-1.8,-1.15,0],[-.6,-1.15,0],[.6,-1.15,0],[1.8,-1.15,0]]){const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry+Math.PI;g.add(c);box(c,.5,.05,.48,oc,0,.46,0,.02);for(const a of [-1,1])for(const b of [-1,1])box(c,.045,.46,.045,oc,a*.21,0,b*.2,.01);const bk=add(c,new THREE.BoxGeometry(.5,.32,.05),oc,0,.8,.22);bk.rotation.x=-.12;}}
 // the presentation screen on a stand at the end of the room
 {const g=new THREE.Group();g.position.set(1.6,.08,-3.6);g.rotation.y=.45;ko.add(g);box(g,.08,1.2,.08,ink,0,0,0,.02);box(g,.9,.05,.5,ink,0,0,0,.02);
  const sl=canvas(512,288,(c,w,h)=>{c.fillStyle='#F8F2EA';c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`700 28px Georgia,serif`;c.fillText('Your 3 days, planned',28,48);[['1','Find them','#F4B6C2'],['2','Teach them','#BFE3EA'],['3','Invite them','#F6D39A'],['4','Follow up','#C9E3B3']].forEach(([n,t,col],i)=>{c.fillStyle=col;c.beginPath();c.roundRect(28+i*120,90,104,150,12);c.fill();c.fillStyle='#262119';c.font=`800 30px ${FONT}`;c.fillText(n,44+i*120,132);c.font=`600 16px ${FONT}`;c.fillText(t,44+i*120,220);});});
  box(g,2.1,1.2,.08,'#141318',0,1.2,0,.03);add(g,new THREE.PlaneGeometry(2.0,1.12),new THREE.MeshStandardMaterial({map:sl,emissive:'#ffffff',emissiveMap:sl,emissiveIntensity:.7}),0,1.8,.045,false);}
 // plants under the glass: a palm in a basket, ferns on a stand, a cactus trio
 PL.pot(ko,11.8,.08,-4.4,.36,.55,'basket');PL.palm2(ko,11.8,.6,-4.4,2.8);PL.pot(ko,.9,.08,3.2,.3,.5,'terracotta');PL.agave(ko,.9,.55,3.2,.8);
 {const st=new THREE.Group();st.position.set(11.9,.08,3.0);ko.add(st);const wd=mat('#fff',{map:woodTex('#B98A5E',2,'pstd'),rough:.6});for(let k=0;k<3;k++){box(st,1.1-k*.2,.05,.5,wd,0,.4+k*.45,-k*.1,.01);}for(const x of [-.5,.5])box(st,.05,1.4,.05,'#2E2A2C',x,0,.2,.01);PL.pot(st,-.3,.45,0,.16,.22,'terracotta');PL.fern(st,-.3,.66,0,.5);PL.pot(st,.25,.9,-.1,.14,.2,'cream');PL.bigBloom(st,.25,1.15,-.1,'#C79BD8',1.2);PL.pot(st,0,1.35,-.2,.14,.2,'basket');PL.monstera2(st,0,1.52,-.2,.4);}
 lightPool(ko,6.4,.09,-.6,3.0);const kol=new THREE.PointLight('#FFF1DC',1.3,10,1.5);kol.position.set(6.5,3.6,0);ko.add(kol);
 // railings along the open front of the upper floor
 for(let i=0;i<27;i++){const x=-12.5+i*.96;if(x>12.6)continue;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,25.2,.05,.06,BLACK,0,F+.95,D/2-.18,.02);
 /* ===== people anchors (B-local) ===== */
 A.spots={
  noor:{x:-10.55,y:.08,z:-1.85,ry:Math.PI+.35,room:'drafting',shot:'drafter'},
  rocco:{x:-8.6,y:.08,z:-2.55,ry:0,room:'drafting',seat:.6,shot:'table'},
  remy:{x:-11.45,y:.08,z:1.6,ry:-Math.PI/2,room:'drafting',shot:'side'},
  gus:{x:5.6,y:.08,z:1.6,ry:Math.PI,room:'war',seat:.86,stool:1,shot:'table'},
  clem:{x:4.2,y:.08,z:-4.4,ry:Math.PI,room:'war',shot:'board'},
  kofi:{x:8.3,y:.08,z:1.3,ry:Math.PI,room:'war',seat:.86,stool:1,shot:'table'},
  wren:{x:-4.2,y:F+.08,z:-3.5,ry:Math.PI,room:'library',seat:.6,shot:'desk'},
  lotte:{x:-1.15,y:F+.08,z:-1.0,ry:-Math.PI/2,room:'library',seat:.6,shot:'facing'},
  suki:{x:2.5,y:F+.08,z:-3.0,ry:.45+Math.PI*0,room:'kickoff',shot:'front'},
  you:{x:4.6,y:F+.08,z:-1.75,ry:0,room:'kickoff',seat:.6,shot:'tableL'},
  ines:{x:7.0,y:F+.08,z:.55,ry:Math.PI,room:'kickoff',seat:.6,shot:'table'},
  lotte2:null};delete A.spots.lotte2;
 return A;}
