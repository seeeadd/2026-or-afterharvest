// The Planning office: a Paris-style atelier where the 3-day event gets planned. Open at the front like a dollhouse.
// Ground: the drafting studio (big plan table, tilted drafting touch table, light table, drawings pinned on ledges,
// a tall arched window) and the war room (a glowing map table with our islands on it, the whiteboard week grid,
// the rules wall, the year wheel with red string, a touch calendar). Upstairs: the library (arched window with a
// balustrade, books floor to ceiling, a striped-skirt desk, a pastel toy desk) and the kickoff room under a glass roof
// (long table, orange chairs, a presentation screen, collages and lime cups, a city view).
// Outside: cream stone, a slate mansard roof with dormers and chimney pots, black arched windows, flower boxes.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {P,rnd,canvas,woodTex,plasterTex,mat,crystalMat,geo,rbox,add,box,blob} from './kit.js?v=1202095045';
import * as PL from './plants.js?v=1202095045';
import {tx,screenMat,chair,books,rug,pendant,track,glassPane,BLACK,SCR} from './building.js?v=1202095045';
import {buildInterior,skyline} from './planning_in.js?v=1202095045';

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
 box(B,13.5,.5,D+.5,'#E6DCCB',-6.5,TOP,0,.1);box(B,12.6,.16,.5,'#E6DCCB',6.6,TOP+.17,D/2,.05);box(B,12.6,.16,.5,'#E6DCCB',6.6,TOP+.17,BACK,.05);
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
 for(const side of [-1,1])for(const fl of [0,1])for(const z of [-2.6,1.4]){const x=side*(W/2+.15);const y=fl*F+.9+(fl?.1:0);archWindow(B,x,y,z,1.3,2.6,side<0?-Math.PI/2:Math.PI/2,{view:'city',glow:.6});
  box(B,.3,.16,1.6,cream,x+side*.1,y-.16,z,.03);if(!fl){const fb=new THREE.Group();fb.position.set(x+side*.35,y-.12,z);B.add(fb);box(fb,.3,.26,1.4,'#B06A4A',0,-.26,0,.04);for(let i=0;i<7;i++)PL.bigBloom(fb,(rnd()-.5)*.2,.06,-.6+i*.2,i%2?'#C9483E':'#E07A4E',.8,new THREE.Vector3(side,.8,0));}}
 // the slate mansard roof on top: a steep lower slope with dormers and chimney pots
 {const R=new THREE.Group();R.position.y=TOP+.5;B.add(R);const rw=W+.8,rd=D+.8,h1=2.2,ins=.9;
  const seam=canvas(256,64,(c,w,h)=>{c.fillStyle='#6E7A88';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){c.fillStyle='#808C99';c.fillRect(x,0,3,h);}for(let y=0;y<h;y+=16){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,y,w,1);}},{rep:[8,2]});
  // a half frustum: slopes on the front, back and the outer end; the inner end open
  const frust=(x0,x1,iL,iR)=>{const g=new THREE.BufferGeometry();const v=[x0,0,-rd/2, x1,0,-rd/2, x1,0,rd/2, x0,0,rd/2, x0+iL,h1,-rd/2+ins, x1-iR,h1,-rd/2+ins, x1-iR,h1,rd/2-ins, x0+iL,h1,rd/2-ins];
   const idx=[0,1,5,0,5,4, 2,3,7,2,7,6];if(iL>0)idx.push(3,0,4,3,4,7);if(iR>0)idx.push(1,2,6,1,6,5);idx.push(4,5,6,4,6,7);g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(idx);
   g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,8,0,8,2,0,2,.4,1.8,7.6,1.8,7.6,.2,.4,.2],2));g.computeVertexNormals();return g;};
  const GX=1.2;const roof=new THREE.Mesh(frust(-rw/2,GX,ins,0),mat('#fff',{map:seam,rough:.55,metalness:.15,side:THREE.DoubleSide}));roof.castShadow=true;R.add(roof);
  // the half over the kickoff room is glass on black steel: light pours in and you can see the meeting from outside
  {const gl=new THREE.MeshPhysicalMaterial({color:'#DCEEF6',transparent:true,opacity:.22,roughness:.05,metalness:.1,side:THREE.DoubleSide,depthWrite:false});R.add(new THREE.Mesh(frust(GX,rw/2,0,ins),gl));
   const st=mat('#1E1C1E',{rough:.4,metalness:.4});const L=Math.hypot(h1,ins);
   for(let i=0;i<=8;i++){const x=GX+i*(rw/2-ins-GX)/8;for(const k of [-1,1]){const b=add(R,new THREE.BoxGeometry(.07,L,.07),st,x,h1/2,k*(rd/2-ins/2),false);b.rotation.x=-k*Math.atan2(ins,h1);}add(R,new THREE.BoxGeometry(.07,.07,rd-2*ins),st,x,h1,0,false);}
   for(let k=0;k<=3;k++)add(R,new THREE.BoxGeometry(rw/2-ins-GX,.06,.06),st,(GX+rw/2-ins)/2,h1,-(rd/2-ins)+k*(rd-2*ins)/3,false);
   for(const k of [-1,1])add(R,new THREE.BoxGeometry(rw/2-GX,.07,.07),st,(GX+rw/2)/2,0,k*rd/2,false);box(R,.14,h1,rd,'#1E1C1E',GX,0,0,.01);}
  box(R,(GX-(-rw/2+ins))+.2,.14,rd-2*ins+.2,'#5E6875',(GX+(-rw/2+ins))/2,h1,0,.04);for(let i=0;i<20;i++)add(R,geo('crest',()=>new THREE.ConeGeometry(.05,.22,4)),ink,-rw/2+ins+.3+i*(GX-(-rw/2+ins)-.6)/19,h1+.25,0,false);
  // dormers on the front and sides of the slope
  const dormer=(x,z,ry)=>{const d=new THREE.Group();d.position.set(x,.55,z);d.rotation.y=ry;R.add(d);box(d,1.1,1.15,.9,cream,0,0,-.3,.05);const dr=add(d,geo('drf',()=>{const s=new THREE.Shape();s.moveTo(-.7,0);s.lineTo(0,.55);s.lineTo(.7,0);s.closePath();const e=new THREE.ExtrudeGeometry(s,{depth:1.1,bevelEnabled:false});e.translate(0,0,-.95);return e;}),slate,0,1.15,0);
   archWindow(d,0,.18,.16,.62,.88,0,{view:'roofs',glow:.6});};
  for(const x of [-9.5,-5.5,-1.5])dormer(x,rd/2-.55,0);for(const z of [-2.2,2.2])dormer(-rw/2+.55,z,-Math.PI/2);
  // chimney stacks with terracotta pots
  for(const [x,z] of [[-7,-2.8],[-2.2,-2.8]]){const c=new THREE.Group();c.position.set(x,0,z);R.add(c);box(c,1.0,3.4,.7,mat('#fff',{map:X.brick,bump:.2}),0,0,0,.03);box(c,1.15,.18,.85,cream,0,3.4,0,.03);for(let i=0;i<3;i++){add(c,geo('cpot',()=>new THREE.CylinderGeometry(.11,.14,.45,12)),mat('#C2704B',{rough:.8}),-.3+i*.3,3.8,0);}}}
 buildInterior(B,A,{W,D,F,TOP,BACK});
 return A;}
