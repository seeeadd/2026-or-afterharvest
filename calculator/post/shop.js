// The Shop: the Cart island, where buyers check out. A Paris corner boutique, open at the front like a dollhouse.
// From Thea's refs: a cream shopfront with a black and gold fascia, reverse-painted glass panels, curved bay windows with
// harlequin stained glass, glazed doors under scalloped green awnings, flower garlands round the doors, gold hexagon frames
// of roses, a gold medallion sign on a scroll bracket; cream stone upstairs on carved corbels, a wrought-iron balcony full
// of hanging petunias, French windows; a zinc mansard with round dormers and two domed corner turrets.
// Ground: the boutique (pink tree columns, a glass-flower chandelier, a round pink gift desk with a brass rail, a starburst
// marble floor, glitter shelves in a green vine arch, a calla-lily screen round a dress rail, a fringed fitting room) and the
// cashier (an ornate dark-wood counter with a raised Cashier booth, a gilt mirror sign, olive lit shelving, a Tiffany lamp,
// brick with a painted sign). A grand oak stair dressed in ferns and roses goes up to the VIP lounge (oak panels, pink floral
// paper, a marble fireplace, green velvet sofas, a round rose borne settee, a champagne tower) and the orders office
// (a chinoiserie blossom mural, lit bookcases, a marble-topped oak desk where every order lands).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {rnd,canvas,woodTex,plasterTex,mat,geo,rbox,add,box} from './kit.js?v=1203081900';
import * as PL from './plants.js?v=1203081900';
import {tx,screenMat,chair,rug,pendant,BLACK,SCR} from './building.js?v=1203081900';
import {cityWindow,bookStack,cup,framed,hangingPlant,macbook,ipad,officeChair,BOOKC} from './planning_in.js?v=1203081900';
import {gardenView} from './offer.js?v=1203081900';

export const W=30,W0=24,D=11,F=4.4,BACK=-D/2,TOP=2*F;
const SERIF="'Fraunces',Georgia,serif";const V=(x,y,z)=>new THREE.Vector3(x,y,z);const DS=THREE.DoubleSide;
export const ROOMS={
 foyer:{name:'The foyer',floor:0,x0:-3,x1:3,blurb:'Where every buyer comes in.'},
 boutique:{name:'The boutique',floor:0,x0:-15,x1:-3,blurb:'Where your offer is on display.'},
 cashier:{name:'The cashier',floor:0,x0:3,x1:15,blurb:'Where every order gets rung up.'},
 vip:{name:'VIP lounge',floor:1,x0:-15,x1:-9.4,blurb:'Where the VIP upgrades are poured.'},
 salon:{name:'The upper boutique',floor:1,x0:-9.4,x1:-3,blurb:'Up the stair, under the high roof: the rest of the offer.'},
 orders:{name:'Orders office',floor:1,x0:3,x1:15,blurb:'Where every sale lands, live.'},
 loft:{name:'The stock loft',floor:2,x0:-3,x1:15,blurb:'Up under the roof, where the offer is kept in stock.'}};
const CREAM='#F3EBDD',BLACKG='#1C1B1F',GOLD='#D9B45A',PINK='#F2C6C0',ROSE='#E7A9A6',OLIVE='#6E7458',SAGEG='#9FC2A2';
const uvs=(g,su,sv)=>{const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*su,uv.getY(i)*sv);return g;};
function lbl(text,{bg=BLACKG,fg=GOLD,w=1024,h=128,size=74,font=SERIF,weight=600,space=6,border=null}={}){return canvas(w,h,(c,W2,H)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H);if(border){c.strokeStyle=border;c.lineWidth=5;c.strokeRect(10,10,W2-20,H-20);}c.fillStyle=fg;c.letterSpacing=space+'px';c.font=`${weight} ${size}px ${font}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,W2/2,H/2+3);});}
const glow=(t,k=.45)=>new THREE.MeshStandardMaterial({map:t,emissive:'#FFE6C2',emissiveMap:t,emissiveIntensity:k,roughness:.12});
const display=(seed)=>canvas(256,320,(c,w,h)=>{let s=seed*71+5;const r=()=>((s=(s*9301+49297)%233280)/233280);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#FFF0DA');g.addColorStop(1,'#F6D2B4');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<4;i++){c.fillStyle='#F7F3EA';c.fillRect(20+i*58,h*.72,40,6);c.fillRect(36+i*58,h*.72,8,40);}
 for(let i=0;i<6;i++){c.save();c.translate(30+r()*190,90+r()*120);c.fillStyle=['#F4B6C2','#BFE3EA','#F6D39A','#D7C2F0','#E9A0AE','#C9E3B3'][i];c.fillRect(-22,-18,44,36);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(-22,-18,44,6);c.strokeStyle='#D9B45A';c.lineWidth=3;c.beginPath();c.moveTo(-8,-18);c.quadraticCurveTo(0,-34,8,-18);c.stroke();c.restore();}
 for(let i=0;i<5;i++){c.fillStyle=['#E86A9A','#F2C14E','#F7F3EA'][i%3];c.beginPath();c.arc(30+r()*200,20+r()*60,10+r()*10,0,7);c.fill();}
 c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.moveTo(w*.1,0);c.lineTo(w*.32,0);c.lineTo(w*.06,h);c.lineTo(0,h);c.fill();});
const DM={};const dispMat=s=>DM[s]||(DM[s]=glow(display(s)));

// ---------- real garments on hangers, and a pass that turns blob flowers and blob leaves into petals and leaves ----------
const FAB={};function fabric(col,pat){const k=col+pat;if(FAB[k])return FAB[k];const t=canvas(128,128,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);
 if(pat==='stripe'){c.fillStyle='rgba(255,255,255,.55)';for(let x=0;x<w;x+=16)c.fillRect(x,0,6,h);}else if(pat==='floral'){for(let i=0;i<26;i++){const x=rnd()*w,y=rnd()*h;c.fillStyle=['#FFFFFF','#F2C14E','#E86A9A','#5E8A4A'][i%4];for(let k=0;k<5;k++){c.beginPath();c.arc(x+Math.cos(k*1.26)*3,y+Math.sin(k*1.26)*3,2.4,0,7);c.fill();}}}
 else if(pat==='check'){c.fillStyle='rgba(0,0,0,.14)';for(let x=0;x<w;x+=20){c.fillRect(x,0,8,h);c.fillRect(0,x,w,8);}}else{for(let i=0;i<200;i++){c.fillStyle='rgba(0,0,0,.05)';c.fillRect(rnd()*w,rnd()*h,1,3);}}},{rep:[1,1]});return FAB[k]=mat('#fff',{map:t,rough:.92});}
const dressGeo=()=>geo('dressL',()=>{const pts=[[0,0],[.25,0],[.22,.06],[.15,.3],[.1,.5],[.085,.55],[.11,.68],[.12,.76],[.09,.82],[0,.83]].map(([a,b])=>new THREE.Vector2(a,b));const g=new THREE.LatheGeometry(pts,18);g.scale(1,1,.5);return g;});
function garment(p,x,y,z,kind,col,pat,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const brass=mat('#C9A24B',{rough:.25,metalness:.8}),m=fabric(col,pat||'plain');
 add(g,geo('hook',()=>new THREE.TorusGeometry(.03,.006,4,10,Math.PI*1.4)),brass,0,.02,0,false);const hb=add(g,geo('hbar',()=>new THREE.CylinderGeometry(.006,.006,.34,4)),brass,0,-.05,0,false);hb.rotation.z=Math.PI/2;
 if(kind==='dress'){const d=add(g,dressGeo(),m,0,-.92,0,false);for(const k of [-1,1])add(g,geo('strap',()=>new THREE.BoxGeometry(.015,.12,.012)),m,k*.06,-.12,0,false);}
 else{const L=kind==='coat'?.78:.46,wd=kind==='coat'?.36:.32;add(g,new RoundedBoxGeometry(wd,L,.09,2,.03),m,0,-.08-L/2,0,false);
  for(const k of [-1,1]){const s=add(g,geo('slv'+kind,()=>new THREE.CylinderGeometry(.045,.055,L*.8,8)),m,k*(wd/2+.035),-.1-L*.4,0,false);s.rotation.z=k*.16;}
  for(const k of [-1,1]){const c=add(g,geo('col',()=>new THREE.BoxGeometry(.09,.06,.02)),kind==='coat'?m:mat('#FBF8F2'),k*.05,-.1,.05,false);c.rotation.z=-k*.6;}
  if(kind==='coat'){for(const k of [-1,1]){const l=add(g,geo('lap',()=>new THREE.BoxGeometry(.05,.3,.02)),m,k*.06,-.3,.05,false);l.rotation.z=k*.25;}}
  for(let i=0;i<(kind==='coat'?3:4);i++)add(g,geo('btn',()=>new THREE.SphereGeometry(.012,6,5)),kind==='coat'?brass:mat('#F7F3EA'),0,-.2-i*L/5,.05,false);}
 return g;}
const KINDS=['dress','shirt','dress','coat','shirt','dress'],PATS=['plain','floral','stripe','plain','check','floral'];
export function detailPlants(root){const out=[];root.updateMatrixWorld(true);root.traverse(o=>{if(!o.isMesh||!o.geometry||o.geometry.type!=='SphereGeometry')return;const pr=o.geometry.parameters;if(!pr||pr.phiLength<6||pr.thetaLength<3)return;const m=o.material;if(!m||!m.isMeshStandardMaterial||m.metalness>.3||m.map||m.transparent)return;
  const r=pr.radius*Math.max(o.scale.x,o.scale.z);if(r<.05||r>.17)return;const c=m.color,hsl={};c.getHSL(hsl);if(hsl.l<.12)return;if(hsl.h>.05&&hsl.h<.12&&hsl.s<.6&&hsl.l<.55)return;out.push([o,hsl]);});
 for(const [o,hsl] of out){const p=o.parent;if(!p)continue;const g=new THREE.Group();g.position.copy(o.position);g.rotation.set(o.rotation.x*.3+(rnd()-.5)*.5,rnd()*6.3,(rnd()-.5)*.5);const s=(o.geometry.parameters.radius*Math.max(o.scale.x,o.scale.z))/.12;g.scale.setScalar(s);p.add(g);
  const green=hsl.h>.17&&hsl.h<.45&&hsl.s>.18;
  if(green){for(let i=0;i<4;i++){const l=add(g,geo('lf4',()=>{const q=new THREE.SphereGeometry(.5,8,6);q.scale(.1,.018,.24);q.translate(0,0,.12);return q;}),o.material,0,0,0,false);l.rotation.set(-.35-rnd()*.4,i*1.57+rnd()*.5,0);}}
  else{for(let i=0;i<5;i++){const pt=add(g,geo('ptl5',()=>{const q=new THREE.SphereGeometry(.5,8,6);q.scale(.075,.02,.1);q.translate(0,0,.075);return q;}),o.material,0,.01,0,false);pt.rotation.set(-.35,i*1.2566,0);}
   add(g,geo('ctr5',()=>new THREE.SphereGeometry(.035,8,6)),mat(hsl.l>.8?'#F2C14E':'#7A4A1E',{rough:.7}),0,.025,0,false);
   const lv=add(g,geo('lf4',()=>{const q=new THREE.SphereGeometry(.5,8,6);q.scale(.1,.018,.24);q.translate(0,0,.12);return q;}),mat('#5E8A4A',{rough:.85}),0,-.03,0,false);lv.rotation.set(-.2,rnd()*6,0);}
  p.remove(o);}
 return out.length;}
export function buildShop(B){const X=tx();const A={};
 const ink=mat('#1E1C1E',{rough:.4,metalness:.4}),gold=mat(GOLD,{rough:.28,metalness:.75}),brass=mat('#C9A24B',{rough:.25,metalness:.8}),cream=mat(CREAM,{rough:.6}),white=mat('#FBF8F2',{rough:.5}),
  oak=mat('#fff',{map:woodTex('#6E4630',3,'shopoak'),rough:.42}),oakL=mat('#fff',{map:woodTex('#A87850',3,'shopoakL'),rough:.45}),blackg=mat(BLACKG,{rough:.25,metalness:.1}),pinkP=mat(PINK,{rough:.85}),velG=mat('#8E9A4E',{rough:.95}),velR=mat('#B86A6E',{rough:.95}),bottle=mat('#1F4536',{rough:.32});
 /* ===== shell ===== */
 box(B,W+1.3,.28,D+1.3,'#C9B79C',0,-.78,0,.08);box(B,W+.7,.5,D+.7,'#D8CBB6',0,-.5,0,.16);
 const star=canvas(1024,512,(c,w,h)=>{c.fillStyle='#F7EFE6';c.fillRect(0,0,w,h);const cx=w*.5,cy=h*.55;for(let i=0;i<36;i++){const a0=i/36*Math.PI*2,a1=(i+1)/36*Math.PI*2;c.fillStyle=['#F2B08E','#FBF6F0','#F4C7B5','#FBF6F0'][i%4];c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a0)*900,cy+Math.sin(a0)*900);c.lineTo(cx+Math.cos(a1)*900,cy+Math.sin(a1)*900);c.fill();}
  for(let i=0;i<900;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'160,120,100'},.07)`;c.fillRect(rnd()*w,rnd()*h,3,1);}c.fillStyle='#6F8F72';c.beginPath();c.ellipse(cx,cy,150,110,0,0,7);c.fill();});
 add(B,rbox(12-.02,.08,D-.02,.02),mat('#fff',{map:star,rough:.7}),-9,.04,0,false);
 add(B,rbox(12-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.5}),9,.04,0,false);
 // the upper floor, with an opening over the grand stair
 const sl='#EFE7DA';box(B,12,.42,D,sl,9,F-.42,0,.05);box(B,12,.42,D,sl,-9,F-.42,0,.05);
 for(const x of [-9,9])box(B,12,.5,.18,'#E8DFD0',x,F-.46,D/2-.05,.05);
 const fl1=mat('#fff',{map:X.herringDark||X.oak,rough:.5});add(B,rbox(12-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.55}),9,F+.04,0,false);add(B,rbox(12-.02,.08,D-.02,.02),fl1,-9,F+.04,0,false);
 const shell=mat('#F4EDE3',{map:plasterTex('#F4EDE3'),bump:.05});box(B,W,TOP,.3,shell,0,0,BACK+.15,.04);box(B,.3,TOP,D,shell,-W/2+.15,0,0,.04);box(B,.3,TOP,D,shell,W/2-.15,0,0,.04);
 box(B,18.5,.5,D+.5,'#F1EAE0',6.0,TOP,0,.1);box(B,12,.5,.7,'#F1EAE0',-9.25,TOP,BACK+.1,.05);box(B,.9,.5,D+.5,'#F1EAE0',-14.8,TOP,0,.05);box(B,12,.5,.5,'#F1EAE0',-9.25,TOP,D/2,.05);
 const H0=F-.42,H1=TOP-F;

 /* ===== OUTSIDE ===== */
 const stoneT=canvas(256,256,(c,w,h)=>{c.fillStyle='#EDE2CF';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='rgba(150,125,90,.28)';c.fillRect(0,y,w,2);for(let x=((y/32)%2)*64;x<w;x+=128)c.fillRect(x,y,2,32);}for(let i=0;i<500;i++){c.fillStyle='rgba(140,120,90,.08)';c.fillRect(rnd()*w,rnd()*h,2,2);}});
 const stone=mat('#fff',{map:stoneT,rough:.8,bump:.1});
 const panelT=(i)=>canvas(128,384,(c,w,h)=>{c.fillStyle='#141316';c.fillRect(0,0,w,h);c.strokeStyle=GOLD;c.lineWidth=3;c.strokeRect(8,8,w-16,h-16);c.strokeRect(14,14,w-28,h-28);
  c.fillStyle=GOLD;c.textAlign='center';c.font=`600 15px ${SERIF}`;['THE CART','BOUTIQUE','VIP','GIFTS'].forEach((t,k)=>c.fillText(t,w/2,44+k*20));
  c.save();c.translate(w/2,h*.62);if(i%2){c.fillRect(-22,-20,44,40);c.fillStyle='#141316';c.fillRect(-14,-12,28,4);c.strokeStyle=GOLD;c.lineWidth=3;c.beginPath();c.moveTo(-10,-20);c.quadraticCurveTo(0,-40,10,-20);c.stroke();}
  else{c.fillRect(-24,-14,48,34);c.fillRect(-28,-22,56,10);c.fillStyle='#141316';c.fillRect(-3,-22,6,42);}c.restore();c.fillStyle=GOLD;c.font=`italic 500 14px ${SERIF}`;c.fillText('open every day',w/2,h-30);});
 const awnT=canvas(256,128,(c,w,h)=>{c.fillStyle='#3E6A5E';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x,0,16,h);}});
 for(const s of [-1,1]){const xo=s*(W/2+.29),ry=s*Math.PI/2;const Lz=D+.4;
  box(B,.28,TOP,Lz,'#E3D6C0',s*(W/2+.14),0,0,.02);const sw=add(B,uvs(new THREE.PlaneGeometry(Lz,TOP-F-.2),Lz/2,(TOP-F-.2)/2),stone,s*(W/2+.29),F+.2+(TOP-F-.2)/2,0,false);sw.rotation.y=ry;
  // the shopfront: cream timber, a black fascia with gold letters, black glass panels, a curved bay, a glazed door
  const g=new THREE.Group();g.position.set(xo,0,0);g.rotation.y=ry;B.add(g);
  box(g,Lz,F+.2,.14,bottle,0,0,.02,.02);box(g,Lz+.3,.5,.06,'#D8CBB6',0,0,.12,.01);
  box(g,Lz+.4,.78,.32,blackg,0,3.42,.2,.03);const fs=add(g,new THREE.PlaneGeometry(Lz-.6,.62),mat('#fff',{map:lbl(s<0?'BOUTIQUE  ·  THE CART  ·  VIP':'CONFISERIE  ·  THE CART  ·  CASHIER',{size:66,w:2048,h:128,space:10}),rough:.3}),0,3.81,.37,false);
  box(g,Lz+.6,.12,.44,cream,0,4.2,.22,.02);box(g,Lz+.5,.08,.36,gold,0,3.37,.22,.005);
  for(const z of [-5.0,-.75,1.15,5.0]){box(g,.22,3.3,.2,bottle,z,.0,.14,.02);box(g,.3,.2,.28,gold,z,3.1,.16,.02);}
  for(const [z,i] of [[-4.45,0],[-.2,1],[4.45,2]]){add(g,new THREE.PlaneGeometry(.62,2.5),mat('#fff',{map:panelT(i+(s>0?3:0)),rough:.15,metalness:.2}),z+(z<0?0:0),1.78,.1,false);box(g,.72,.5,.08,bottle,z,.0,.12,.01);}
  // the curved bay with harlequin stained glass (the confectionery window)
  {const bz=-2.55,bg=new THREE.Group();bg.position.set(bz,0,.1);g.add(bg);const R=1.4,ang=1.9;
   const ell=(rx,rz)=>{const sh=new THREE.Shape();sh.moveTo(rx,-.1);for(let i=0;i<=24;i++){const t=i/24*Math.PI;sh.lineTo(rx*Math.cos(t),rz*Math.sin(t));}sh.lineTo(-rx,-.1);return sh;};
   const slab=(sh,t,m,y)=>{const o=add(bg,new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:24}),m,0,y,0);o.rotation.x=Math.PI/2;o.position.y=y+t;return o;};
   slab(ell(1.45,.7),.55,bottle,0);slab(ell(1.52,.78),.1,cream,.55);slab(ell(1.5,.76),.32,cream,3.0);slab(ell(1.6,.86),.12,blackg,3.32);
   const gl=new THREE.CylinderGeometry(1,1,1,28,1,true,-Math.PI/2,Math.PI);
   const gm=add(bg,gl,dispMat(s>0?2:1),0,1.65,0,false);gm.scale.set(1.42,1.95,.72);
   const hq=canvas(512,64,(c,w,h)=>{c.fillStyle='#F6E7C8';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle=(x/32)%2?'#E07A4E':'#7FA35A';c.beginPath();c.moveTo(x,h);c.lineTo(x+16,6);c.lineTo(x+32,h);c.fill();c.fillStyle='#F2C14E';c.beginPath();c.moveTo(x+16,6);c.lineTo(x+24,h/2);c.lineTo(x+16,h-6);c.lineTo(x+8,h/2);c.fill();}});
   const hm=add(bg,gl,glow(hq,.55),0,2.85,0,false);hm.scale.set(1.43,.3,.73);
   for(let i=0;i<=6;i++){const a=-Math.PI/2+i/6*Math.PI;box(bg,.06,2.4,.06,oak,Math.sin(a)*1.44,.62,Math.cos(a)*.74*-1*-1,.01);}
   const rail=add(bg,new THREE.TorusGeometry(1,.03,6,24,Math.PI),oak,0,2.68,0,false);rail.rotation.x=Math.PI/2;rail.scale.set(1.44,.74,1);}
  // the door: glazed double leaves, a transom, a scalloped green awning, a flower garland arch
  {const dz=2.95,dg=new THREE.Group();dg.position.set(dz,0,.12);g.add(dg);const dw=mat('#7A3A2A',{rough:.35});
   for(const k of [-1,1]){box(dg,.78,2.6,.08,dw,k*.4,.1,0,.02);add(dg,new THREE.PlaneGeometry(.56,1.5),dispMat(5+k),k*.4,1.75,.05,false);box(dg,.56,.6,.04,mat('#8A4632'),k*.4,.3,.05,.01);box(dg,.04,.3,.04,brass,k*.1,1.3,.07,.004);}
   box(dg,1.75,.1,.12,cream,0,2.7,.03,.01);add(dg,new THREE.PlaneGeometry(1.5,.45),dispMat(9),0,2.98,.02,false);box(dg,1.4,.18,.3,'#E6DBC6',0,.0,.25,.02);
   const aw=new THREE.Group();aw.position.set(0,3.25,.05);dg.add(aw);const ag=add(aw,new THREE.CylinderGeometry(.55,.55,2.0,20,1,true,0,Math.PI/2),mat('#fff',{map:awnT,side:DS,rough:.8}),0,0,0,false);ag.rotation.z=Math.PI/2;ag.rotation.y=Math.PI/2;ag.position.set(0,-.55,0);
   const sc=canvas(512,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#3E6A5E';c.fillRect(0,0,w,20);c.fillStyle='#FBF8F2';c.fillRect(0,16,w,6);for(let x=0;x<w;x+=32){c.fillStyle='#3E6A5E';c.beginPath();c.arc(x+16,20,16,0,Math.PI);c.fill();c.fillStyle='#FBF8F2';c.beginPath();c.arc(x+16,22,16,0,Math.PI);c.fill();c.fillStyle='#3E6A5E';c.beginPath();c.arc(x+16,20,13,0,Math.PI);c.fill();}});
   add(aw,new THREE.PlaneGeometry(2.0,.3),new THREE.MeshStandardMaterial({map:sc,transparent:true,alphaTest:.4,side:DS}),0,-.62,.55,false);
   const fc=['#F4A6B8','#C79BD8','#F2C14E','#E86A6A','#F7F3EA','#E9A0AE','#B7A6E0'];for(let i=0;i<46;i++){const t=i/45,a=Math.PI*t;const x=-1.05*Math.cos(a)*1.0,y=3.0+Math.sin(a)*.9-(t<.15||t>.85?0:0);
    const yy=t<.2?.3+t/.2*2.7:t>.8?.3+(1-t)/.2*2.7:3.0+Math.sin((t-.2)/.6*Math.PI)*.75,xx=t<.2?-1.05:t>.8?1.05:-1.05+(t-.2)/.6*2.1;
    add(dg,geo('gbl',()=>new THREE.SphereGeometry(.11,8,6)),mat(i%3?fc[i%fc.length]:'#5E8A4A',{rough:.85}),xx+(rnd()-.5)*.12,yy+(rnd()-.5)*.1,.2+rnd()*.1,false);}
   for(const k of [-1,1]){add(dg,new THREE.CylinderGeometry(.3,.24,.42,14),mat('#C9A27A',{rough:1,map:woodTex('#C9A27A',2,'wick')}),k*1.25,.21,.6);for(let i=0;i<8;i++)add(dg,geo('mum',()=>new THREE.SphereGeometry(.12,8,6)),mat(['#F2C14E','#E07A4E','#F7F3EA'][i%3]),k*1.25+(rnd()-.5)*.36,.5+rnd()*.15,.6+(rnd()-.5)*.36,false);}}
  // upstairs: carved corbels, a long wrought-iron balcony hung with petunia baskets, French windows with shutters
  {const ug=new THREE.Group();ug.position.set(xo,F,0);ug.rotation.y=ry;B.add(ug);
   for(const z of [-4.6,-1.6,1.6,4.6]){const cb=new THREE.Shape([new THREE.Vector2(0,0),new THREE.Vector2(.5,0),new THREE.Vector2(.5,-.12),new THREE.Vector2(.12,-.7),new THREE.Vector2(0,-.7)]);const m=add(ug,new THREE.ExtrudeGeometry(cb,{depth:.22,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1}),stone,z-.11,.1,0,false);m.rotation.y=-Math.PI/2;m.position.x=z+.11;m.rotation.y=Math.PI/2*0;m.rotation.set(0,-Math.PI/2,0);}
   box(ug,Lz-.3,.14,.85,stone,0,.08,.42,.03);
   const rl=canvas(512,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#1E1C1E';c.lineWidth=5;c.strokeRect(2,2,w-4,h-4);c.lineWidth=3;for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,4);c.lineTo(x,h-4);c.stroke();c.beginPath();c.arc(x+16,h/2,12,0,7);c.stroke();}});
   const rm=new THREE.MeshStandardMaterial({map:rl,transparent:true,alphaTest:.4,side:DS,roughness:.4,metalness:.4});add(ug,new THREE.PlaneGeometry(Lz-.4,.85),rm,0,.65,.84,false);for(const k of [-1,1]){const p=add(ug,new THREE.PlaneGeometry(.8,.85),rm,k*(Lz-.4)/2,.65,.44,false);p.rotation.y=Math.PI/2;}box(ug,Lz-.3,.05,.06,ink,0,1.07,.84,.005);
   const pc=['#E86A9A','#9B6BDE','#F7F3EA','#F2C14E','#E84A5A','#F4A6B8'];
   for(let i=0;i<9;i++){const z=-4.8+i*1.2,c0=pc[i%pc.length];for(let k=0;k<9;k++)add(ug,geo('pet',()=>new THREE.SphereGeometry(.12,8,6)),mat(k%3?c0:'#5E8A4A',{rough:.85}),z+(rnd()-.5)*.5,1.0+rnd()*.35,.9+(rnd()-.5)*.25,false);}
   for(let i=0;i<8;i++){const z=-4.2+i*1.2;for(let k=0;k<6;k++)add(ug,geo('pet',()=>null),mat(pc[(i+k)%pc.length],{rough:.85}),z+(rnd()-.5)*.4,.3+rnd()*.2,.65,false);box(ug,.5,.22,.25,'#B8643E',z,.12,.65,.02);}
   for(const z of [-3.0,0,3.0]){add(ug,new THREE.PlaneGeometry(1.3,2.6),dispMat(12+Math.round(z)),z,1.55,.02,false);for(const k of [-1,1]){box(ug,.08,2.75,.1,white,z+k*.68,.2,.04,.01);box(ug,.6,2.65,.06,mat('#7C8C6C',{rough:.5}),z+k*1.05,.24,.04,.01);}box(ug,1.45,.1,.1,white,0+z,2.9,.04,.01);box(ug,.04,2.6,.06,white,z,.25,.06,.004);for(const y of [.9,1.6,2.3])box(ug,1.3,.035,.05,white,z,y,.06,.004);
    box(ug,1.7,.3,.14,stone,z,3.0,.06,.02);}
   box(ug,Lz+.5,.35,.4,stone,0,H1-.2,.12,.03);}
  // a gold medallion sign on a scroll bracket at the front corner, gold hexagon frames of roses climbing the corner
  {const mg=new THREE.Group();mg.position.set(xo+s*.05,F-.2,D/2-.6);B.add(mg);const bx=s*.9;box(mg,.05,.05,.05,ink,0,0,0,.004);const ar=box(mg,Math.abs(bx),.05,.05,ink,bx/2,0,0,.004);const sc2=add(mg,new THREE.TorusGeometry(.18,.02,6,16,Math.PI*1.5),ink,bx*.45,-.2,0,false);sc2.rotation.y=Math.PI/2;
   const md=canvas(256,256,(c,w,h)=>{c.fillStyle='#1C1B1F';c.beginPath();c.arc(w/2,h/2,124,0,7);c.fill();c.strokeStyle=GOLD;c.lineWidth=10;c.beginPath();c.arc(w/2,h/2,112,0,7);c.stroke();c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.arc(w/2,h/2,96,0,7);c.stroke();c.fillStyle=GOLD;c.font=`700 120px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.fillText('C',w/2,h/2+8);});
   const mm=new THREE.MeshStandardMaterial({map:md,transparent:true,alphaTest:.5,side:DS,metalness:.3,roughness:.4});const mp=add(mg,new THREE.PlaneGeometry(.75,.75),mm,bx*.8,-.65,0,false);mp.rotation.y=Math.PI/2;}
  for(let i=0;i<7;i++){const hz=D/2-.25-(i%2)*.0,hy=.9+i*.75,hg=new THREE.Group();hg.position.set(s*(W/2+.38),hy,D/2-.9+(i%2?.5:-.2));hg.rotation.y=ry;B.add(hg);
   add(hg,new THREE.TorusGeometry(.32,.025,6,6),gold,0,0,0,false);for(let k=0;k<7;k++)add(hg,geo('hxr',()=>new THREE.SphereGeometry(.1,8,6)),mat(['#F4A6B8','#E07A4E','#E86A9A','#F7C59F','#5E8A4A'][k%5],{rough:.85}),(rnd()-.5)*.4,(rnd()-.5)*.4,.06,false);}}
 // the front edges: a cream band with the black fascia carrying on round the corners, a stone band upstairs
 box(B,W+.9,.12,.4,cream,0,4.2,D/2+.06,.02);
 box(B,W+.9,.4,.36,stone,0,TOP-.1,D/2+.1,.03);for(let i=0;i<34;i++)box(B,.14,.14,.14,cream,-W/2+.4+i*(W-.8)/33,TOP-.24,D/2+.22,.01);
 // the roof: a zinc mansard, round dormers, two domed turrets at the back corners, cresting along the top
 {const zt=canvas(256,256,(c,w,h)=>{c.fillStyle='#7C889C';c.fillRect(0,0,w,h);const cs=['#9AA6BA','#A6B1C4','#8F9BB0','#B0BACB','#98A3B8'];for(let row=0;row<9;row++)for(let k=-1;k<9;k++){const x=k*32+(row%2)*16+16,y=row*32;c.fillStyle=cs[(row*3+k*7+40)%5];c.beginPath();c.moveTo(x-16,y-6);c.lineTo(x-16,y+12);c.arc(x,y+12,16,Math.PI,0,true);c.lineTo(x+16,y-6);c.fill();c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=2;c.beginPath();c.arc(x,y+12,14,Math.PI*.95,Math.PI*.05,true);c.stroke();}});const zinc=mat('#fff',{map:zt,rough:.5,metalness:.15,bump:.1});
  const y0=TOP+.5,mh=2.6,inset=1.3;const sh=new THREE.Shape([new THREE.Vector2(-W/2-.3,0),new THREE.Vector2(W/2+.3,0),new THREE.Vector2(W/2+.3-inset,mh),new THREE.Vector2(-W/2-.3+inset,mh)]);
  for(const z of [BACK-.25]){const gg=add(B,new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),zinc,0,y0,z,false);}
  for(const s of [-1,1]){const pl=new THREE.Group();pl.position.set(s*(W/2+.3-inset/2),y0+mh/2,-.2);pl.rotation.z=s*Math.atan2(inset,mh);B.add(pl);const p=add(pl,uvs(new THREE.PlaneGeometry(D+.5,Math.hypot(inset,mh)),(D+.5)/1.6,1),zinc,0,0,0,false);p.rotation.y=s*Math.PI/2;box(pl,.12,Math.hypot(inset,mh),D+.5,'#5E6872',-s*.08,-Math.hypot(inset,mh)/2,0,.01);}
  {const tp=add(B,uvs(new THREE.PlaneGeometry(W+.6-2*inset,D+.8),(W+.6-2*inset)/2.2,(D+.8)/2.2),zinc,0,y0+mh+.24,-.2,false);tp.rotation.x=-Math.PI/2;box(B,W+.6-2*inset,.2,D+.8,'#E8DFCF',0,y0+mh,-.2,.03);}for(let i=0;i<22;i++){const x=-W/2+inset+.5+i*(W-2*inset-1)/21;add(B,new THREE.ConeGeometry(.06,.4,6),ink,x,y0+mh+.4,D/2+.1);add(B,new THREE.SphereGeometry(.05,8,6),gold,x,y0+mh+.64,D/2+.1);}box(B,W-2*inset,.04,.04,ink,0,y0+mh+.3,D/2+.1,.004);
  for(const s of [-1,1])for(const z of [-3.4,0,3.4]){const dg=new THREE.Group();dg.position.set(s*(W/2+.3-inset*.55),y0+1.1,z);dg.rotation.y=s*Math.PI/2;B.add(dg);box(dg,1.2,1.3,1.0,stone,0,-.3,-.5,.03);add(dg,new THREE.CircleGeometry(.4,24),dispMat(20+z+s),0,.4,.02,false);add(dg,new THREE.TorusGeometry(.44,.08,8,24),stone,0,.4,.03,false);
   const cap=add(dg,new THREE.SphereGeometry(.65,16,8,0,Math.PI*2,0,Math.PI/2),zinc,0,.95,-.4);cap.scale.set(1,.55,1);}
  for(const s of [-1,1]){const tg=new THREE.Group();tg.position.set(s*(W/2-1.0),y0,BACK+.9);B.add(tg);add(tg,new THREE.CylinderGeometry(1.25,1.25,3.0,24),stone,0,1.5,0);for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3;const w=add(tg,new THREE.PlaneGeometry(.5,1.2),dispMat(30+i),Math.sin(a)*1.26,1.6,Math.cos(a)*1.26,false);w.rotation.y=a;}
   add(tg,new THREE.CylinderGeometry(1.45,1.35,.25,24),cream,0,3.1,0);const dm=add(tg,new THREE.SphereGeometry(1.35,24,12,0,Math.PI*2,0,Math.PI/2),mat('#6E8F86',{rough:.35,metalness:.3}),0,3.22,0);dm.scale.y=1.25;
   add(tg,new THREE.CylinderGeometry(.03,.03,1.1,6),gold,0,5.2,0);add(tg,new THREE.SphereGeometry(.14,12,8),gold,0,5.8,0);}
  for(const x of [-6,6]){box(B,.9,1.6,.8,mat('#E3D6C0'),x,y0+mh-.2,-1.6,.02);box(B,1.05,.14,.95,stone,x,y0+mh+1.4,-1.6,.01);for(const k of [-1,1])add(B,new THREE.CylinderGeometry(.11,.13,.4,10),mat('#B8643E'),x+k*.22,y0+mh+1.74,-1.6);}}

 /* ================= THE BOUTIQUE ================= */
 const bq=new THREE.Group();bq.position.x=-3;B.add(bq);
 const flor=canvas(256,256,(c,w,h)=>{c.fillStyle='#F6D9D2';c.fillRect(0,0,w,h);for(let i=0;i<26;i++){const x=rnd()*w,y=rnd()*h;c.fillStyle='rgba(110,150,110,.5)';c.beginPath();c.ellipse(x+8,y+6,7,3,.6,0,7);c.fill();for(let k=0;k<5;k++){c.fillStyle=['#E9A0AE','#D9707E','#F4C2CA'][i%3];c.beginPath();c.arc(x+Math.cos(k*1.26)*5,y+Math.sin(k*1.26)*5,4,0,7);c.fill();}}},{rep:[4,2]});
 add(bq,new THREE.PlaneGeometry(12-.6,H0-.1),mat('#fff',{map:canvas(64,64,(c,w,h)=>{c.fillStyle='#F4D6CE';c.fillRect(0,0,w,h);}),rough:.9}),-6,H0/2,BACK+.31,false);{const m=add(bq,new THREE.PlaneGeometry(D-.4,H0-.1),mat('#F4D6CE',{rough:.9}),-W0/2+.31,H0/2,0,false);m.rotation.y=Math.PI/2;}
 // two sculpted pink tree columns branching into a ring, a glass-flower chandelier hanging through it
 {const tp=mat('#F0C2B8',{rough:.9});for(const x of [-8.1,-3.9]){add(bq,new THREE.CylinderGeometry(.22,.4,H0-.6,16),tp,x,(H0-.6)/2+.08,.2);for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.5;const b=add(bq,new THREE.CylinderGeometry(.08,.2,1.6,10),tp,x+Math.sin(a)*.45,H0-.75,.2+Math.cos(a)*.45);b.rotation.set(Math.cos(a)*.8,0,-Math.sin(a)*.8);}add(bq,new THREE.SphereGeometry(.45,16,10),tp,x,H0-.35,.2);}
  const ring=add(bq,new THREE.TorusGeometry(2.6,.28,10,48),tp,-6,H0-.25,.2,false);ring.rotation.x=Math.PI/2;ring.scale.y=.7;
  const ch=new THREE.Group();ch.position.set(-6,H0-.2,.2);bq.add(ch);A.chand=ch;const gl=[new THREE.Color(1.5,1.15,1.2),new THREE.Color(1.15,1.4,1.15),new THREE.Color(1.5,1.4,1.25)];
  for(let i=0;i<22;i++){const a=rnd()*Math.PI*2,r=.2+rnd()*.9,len=.4+rnd()*1.5;add(ch,geo('chs',()=>new THREE.CylinderGeometry(.008,.008,1,4)),brass,Math.cos(a)*r*.5,-len/2,Math.sin(a)*r*.5,false).scale.y=len;
   const b=add(ch,geo('chb',()=>{const q=new THREE.SphereGeometry(.11,10,8);q.scale(1,1.4,1);return q;}),new THREE.MeshBasicMaterial({color:gl[i%3]}),Math.cos(a)*r*.5,-len-.05,Math.sin(a)*r*.5,false);
   if(i%3===0)for(let k=0;k<5;k++){const p=add(ch,geo('chp',()=>{const q=new THREE.SphereGeometry(.07,8,6);q.scale(1.6,.3,.8);return q;}),mat(['#F4A6B8','#9FC2A2'][k%2],{rough:.6}),Math.cos(a)*r*.5+Math.cos(k*1.3)*.15,-len+.1,Math.sin(a)*r*.5+Math.sin(k*1.3)*.15,false);p.rotation.y=k;}}}
 // the round pink gift desk with a fluted top, a brass gallery rail, a gold bow and studs; a portrait screen of the offer behind
 {const g=new THREE.Group();g.position.set(-6,.09,-.2);bq.add(g);add(g,new THREE.CylinderGeometry(1.1,1.1,.95,32,1,false,-Math.PI/2,Math.PI),pinkP,0,.48,0);box(g,2.2,.95,.1,pinkP,0,0,-.05,.02);
  const fl=canvas(256,64,(c,w,h)=>{c.fillStyle='#F6D8CE';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){c.fillStyle='rgba(180,120,110,.25)';c.fillRect(x,0,2,h);}});add(g,new THREE.CylinderGeometry(1.14,1.14,.32,32,1,false,-Math.PI/2,Math.PI),mat('#fff',{map:fl,rough:.6}),0,1.11,0);
  add(g,new THREE.CylinderGeometry(1.18,1.18,.05,32,1,false,-Math.PI/2,Math.PI),mat('#F8EEE8',{rough:.3}),0,1.29,0);for(let i=0;i<=16;i++){const a=-Math.PI/2+i/16*Math.PI;add(g,geo('grl',()=>new THREE.CylinderGeometry(.012,.012,.22,5)),brass,Math.sin(a)*1.16,.82,Math.cos(a)*1.16,false);}
  const gr=add(g,new THREE.TorusGeometry(1.16,.02,6,32,Math.PI),brass,0,.93,0,false);gr.rotation.x=Math.PI/2;gr.rotation.z=Math.PI;
  const bw=canvas(256,192,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle=GOLD;c.beginPath();c.ellipse(80,80,60,36,-.3,0,7);c.ellipse(176,80,60,36,.3,0,7);c.fill();c.fillRect(110,60,36,50);c.beginPath();c.moveTo(118,110);c.lineTo(90,180);c.lineTo(120,160);c.lineTo(128,110);c.moveTo(138,110);c.lineTo(166,180);c.lineTo(136,160);c.fill();});
  add(g,new THREE.PlaneGeometry(.5,.38),new THREE.MeshStandardMaterial({map:bw,transparent:true,alphaTest:.4,metalness:.7,roughness:.3}),0,.5,1.115,false);for(let i=0;i<6;i++){const a=(i<3?-1:1)*(.25+(i%3)*.14);add(g,new THREE.SphereGeometry(.035+(i%3===0?.015:0),10,8),brass,Math.sin(a)*1.11,.5,Math.cos(a)*1.11,false);}
  for(let i=0;i<4;i++)box(g,.3,.2,.24,['#F4B6C2','#F7F3EA','#BFE3EA','#F6D39A'][i],-.7+i*.45,1.32,-.1,.02);box(g,.4,.04,.3,'#E9DCC2',.0,1.32,.3,.01);
  const sc=new THREE.Group();sc.position.set(0,1.3,-.9);g.add(sc);box(sc,.9,1.5,.08,'#F5E2DA',0,.35,0,.06);box(sc,.12,.4,.1,'#F5E2DA',0,0,0,.02);add(sc,new THREE.PlaneGeometry(.76,1.3),screenMat(SCR.web||SCR.slide,180,300),0,1.1,.045,false);
  for(const k of [-1,1]){const sw=canvas(128,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#9FC2A2';c.beginPath();c.moveTo(w/2,h);c.bezierCurveTo(10,h*.7,w,h*.45,w*.3,h*.2);c.bezierCurveTo(w*.6,h*.05,w*.9,h*.2,w*.7,h*.35);c.lineTo(w*.85,h);c.fill();});const m=add(g,new THREE.PlaneGeometry(.55,1.1),new THREE.MeshStandardMaterial({map:sw,transparent:true,alphaTest:.4,side:DS}),k*.75,1.85,-.85,false);m.scale.x=k;}}
 // glitter shelves of offer boxes and gifts in a green vine arch on the left wall
 {const g=new THREE.Group();g.position.set(-W0/2+.45,.09,-.8);g.rotation.y=Math.PI/2;bq.add(g);const gt=canvas(128,128,(c,w,h)=>{c.fillStyle='#E9A6B4';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=['#FFFFFF','#F6C8D4','#D97E92','#F2D07E'][i%4];c.fillRect(rnd()*w,rnd()*h,2,2);}});
  box(g,2.4,3.3,.3,mat('#fff',{map:gt,rough:.4,metalness:.3}),0,0,-.1,.02);for(let k=0;k<6;k++){box(g,2.2,.04,.4,mat('#A9C4A0'),0,.25+k*.5,.05,.005);for(let i=0;i<5;i++){const c=['#F7F3EA','#F4B6C2','#BFE3EA','#F6D39A','#D7C2F0','#1C1B1F'][(i+k)%6];box(g,.26,.2+((i+k)%3)*.06,.22,c,-.85+i*.42,.29+k*.5,.05,.02);}}
  const vt=canvas(256,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='#8FB896';c.lineWidth=18;c.beginPath();c.moveTo(20,h);c.lineTo(20,h*.35);c.bezierCurveTo(20,0,w-20,0,w-20,h*.35);c.lineTo(w-20,h);c.stroke();for(let i=0;i<40;i++){const t=i/40;c.fillStyle='#9FC2A2';c.beginPath();c.ellipse(t<.5?20+Math.sin(i)*12:w-20+Math.sin(i)*12,h-t*2*h*.65,14,7,i,0,7);c.fill();}});
  add(g,new THREE.PlaneGeometry(2.9,3.9),new THREE.MeshStandardMaterial({map:vt,transparent:true,alphaTest:.4,side:DS}),0,1.9,.12,false);}
 // the calla-lily screen curving round a dress rail, two mannequins
 {const g=new THREE.Group();g.position.set(-9.6,.09,3.4);bq.add(g);const lw=mat('#FBF8F2',{rough:.6});for(let i=0;i<22;i++){const a=-1.2+i/21*2.4,r=1.3;const x=Math.sin(a)*r,z=-Math.cos(a)*r*.6;const h=1.6+(i%4)*.35;add(g,geo('lst',()=>new THREE.CylinderGeometry(.015,.015,1,5)),lw,x,h/2,z,false).scale.y=h;
   for(let k=0;k<3;k++){const y=h-.15-k*.55;if(y<.3)continue;const f=add(g,geo('lily',()=>{const q=new THREE.ConeGeometry(.09,.24,10,1,true);return q;}),new THREE.MeshStandardMaterial({color:'#FBF8F2',side:DS,roughness:.6}),x+(k%2?.06:-.06),y,z,false);f.rotation.z=(k%2?-1:1)*.5;}}
  box(g,2.0,.04,.04,brass,0,1.6,-.1,.005);for(const k of [-1,1])box(g,.04,1.6,.04,brass,k*1.0,0,-.1,.005);
  for(let i=0;i<7;i++){const c=['#F4B6C2','#E9D7B8','#9AB6CF','#F6D39A','#F7F3EA','#C9A0C2','#E07A4E'][i];garment(g,-.8+i*.27,1.6,-.1,KINDS[i%6],c,PATS[(i+3)%6],.2);}}
 const mann=(x,z,ry,c)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;bq.add(g);add(g,new THREE.CylinderGeometry(.18,.22,.05,16),brass,0,.03,0);add(g,new THREE.CylinderGeometry(.02,.02,.7,6),brass,0,.4,0);add(g,new THREE.CylinderGeometry(.16,.34,1.0,14),mat(c,{rough:.9}),0,1.2,0);add(g,new THREE.SphereGeometry(.17,14,10),mat('#F0D2C8',{rough:.7}),0,1.86,0).scale.y=1.1;add(g,new THREE.SphereGeometry(.18,14,10),mat('#F0D2C8',{rough:.7}),0,1.95,0).scale.set(1,.5,.7);};
 mann(-11.0,1.6,.9,'#E9A0AE');mann(-1.4,2.8,-.6,'#F6D39A');
 // a fringed canopy fitting room with a bulb mirror in the back-left corner
 {const g=new THREE.Group();g.position.set(-10.2,.09,BACK+1.1);bq.add(g);const dam=canvas(128,128,(c,w,h)=>{c.fillStyle='#C9A27A';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=((y/32)%2)*16;x<w;x+=32){c.fillStyle='#8A5A44';c.beginPath();c.ellipse(x+8,y+12,5,10,0,0,7);c.fill();}},{rep:[3,3]});
  const fab=mat('#fff',{map:dam,rough:.95,side:DS});add(g,new THREE.CylinderGeometry(1.0,1.0,.55,24,1,true,-Math.PI/2,Math.PI),fab,0,3.3,0,false);add(g,new THREE.CylinderGeometry(.2,1.0,.5,24,1,false,-Math.PI/2,Math.PI),fab,0,3.82,0,false);
  for(let i=0;i<30;i++){const a=-Math.PI/2+i/29*Math.PI;add(g,geo('frg',()=>new THREE.CylinderGeometry(.012,.012,.28,4)),mat('#D99A8E'),Math.sin(a)*1.02,2.9,Math.cos(a)*1.02,false);}
  for(const k of [-1,1]){const cu=add(g,new THREE.CylinderGeometry(.18,.24,3.0,10,1,true),fab,k*.95,1.5,.25,false);}
  box(g,.9,2.0,.06,'#1E1C1E',0,.3,-.4,.02);add(g,new THREE.PlaneGeometry(.78,1.88),mat('#DDE6EA',{rough:.05,metalness:.6}),0,1.3,-.36,false);for(let i=0;i<16;i++){const yy=.4+(i%8)*.25;add(g,geo('bulb',()=>new THREE.SphereGeometry(.035,8,6)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,2.0,1.6)}),i<8?-.42:.42,yy,-.34,false);}
  const ac=new THREE.Group();ac.position.set(.7,0,.6);ac.rotation.y=-.6;g.add(ac);const fc=mat('#E6C9A8',{rough:.95});box(ac,.7,.4,.65,fc,0,0,0,.08);box(ac,.7,.6,.15,fc,0,.4,-.28,.06);for(const k of [-1,1])box(ac,.12,.3,.6,fc,k*.33,.35,0,.05);
  rug(bq,-10.2,.09,BACK+2.2,1.6,2.0,X.persian);}
 cityWindow(bq,-W0/2+.32,.8,3.8,1.6,2.6,Math.PI/2,{arch:true,cols:3,rows:4,frame:'#F7F3EA'});cityWindow(bq,-7.4,1.0,BACK+.32,1.8,2.7,0,{arch:true,cols:3,rows:4,frame:'#F7F3EA',seed:5});cityWindow(bq,-3.2,1.0,BACK+.32,1.6,2.7,0,{arch:true,cols:3,rows:4,frame:'#F7F3EA',seed:7});
 PL.pot(bq,-.8,.09,4.6,.3,.5,'cream');PL.fiddle(bq,-.8,.55,4.6,2.2);
 const bql=new THREE.PointLight('#FFE6DA',2.0,14,1.2);bql.position.set(-6,3.0,1.2);bq.add(bql);

 /* ================= THE CASHIER ================= */
 const cs=new THREE.Group();cs.position.x=3;B.add(cs);
 const brk=canvas(512,256,(c,w,h)=>{c.fillStyle='#D8C8B4';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=((y/16)%2)*16;x<w+32;x+=32){c.fillStyle=['#B87A5E','#A86E54','#C48A6C','#9E6650','#CFA286'][((x*7+y*3)/16|0)%5];c.fillRect(x+1,y+1,30,14);}
  c.globalAlpha=.55;c.fillStyle='#F3E6CC';c.font=`700 54px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('THE CART & CO.',w/2,90);c.font=`italic 600 30px ${SERIF}`;c.fillText('purveyors of fine offers',w/2,140);c.globalAlpha=1;});
 add(cs,new THREE.PlaneGeometry(12-.6,H0-.1),mat('#fff',{map:brk,rough:.9,bump:.15}),6,H0/2,BACK+.31,false);{const m=add(cs,new THREE.PlaneGeometry(D-.4,H0-.1),mat('#E8DCC8',{rough:.9}),W0/2-.31,H0/2,0,false);m.rotation.y=-Math.PI/2;}
 // olive lit shelving of hats, bags and notebooks on the back wall
 {const g=new THREE.Group();g.position.set(3.2,.09,BACK+.55);cs.add(g);const ol=mat(OLIVE,{rough:.5});box(g,3.4,3.4,.5,ol,0,0,0,.02);box(g,3.2,3.2,.05,'#4A3326',0,.1,-.2,.005);
  for(let k=0;k<5;k++){box(g,3.2,.04,.45,ol,0,.15+k*.75,.0,.005);add(g,new THREE.BoxGeometry(3.0,.015,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.7,1.2)}),0,.85+k*.75-.04,.2,false);
   for(let i=0;i<4;i++){const x=-1.1+i*.75,t=(i+k)%4;if(t===0){add(g,new THREE.CylinderGeometry(.22,.22,.03,16),mat('#B98A5E'),x,.22+k*.75,0);add(g,new THREE.CylinderGeometry(.12,.13,.14,16),mat('#B98A5E'),x,.3+k*.75,0);}
    else if(t===1)box(g,.4,.34,.14,['#C9B48E','#8E9A4E','#E9DCC2'][k%3],x,.2+k*.75,0,.03);else if(t===2)box(g,.26,.34,.05,['#2E4A3A','#8E3B4A','#C9A24B'][k%3],x,.2+k*.75,-.05,.01);else box(g,.3,.1,.2,'#E9DCC2',x,.2+k*.75,0,.01);}}}
 // the gilt mirror sign behind the counter, a pendant, a lantern
 {const ms=canvas(512,640,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#8E8A80');g.addColorStop(.5,'#C9C4B8');g.addColorStop(1,'#7E7A70');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.3)';for(let i=0;i<8;i++){c.beginPath();c.moveTo(rnd()*w,0);c.lineTo(rnd()*w,h);c.stroke();}
   c.fillStyle=GOLD;c.textAlign='center';c.font=`700 92px ${SERIF}`;c.fillText('THE',w/2,170);c.fillText('CART',w/2,280);c.font=`italic 600 70px ${SERIF}`;c.fillText('& Co.',w/2,370);c.font=`600 34px ${SERIF}`;c.fillText('· CHECKOUT ·',w/2,460);c.font=`italic 500 30px ${SERIF}`;c.fillText('est. Day 3',w/2,540);});
  const g=new THREE.Group();g.position.set(7.6,.95,BACK+.36);cs.add(g);box(g,2.0,2.6,.12,oak,0,0,0,.02);add(g,new THREE.PlaneGeometry(1.7,2.3),mat('#fff',{map:ms,rough:.15,metalness:.5}),0,1.3,.065,false);
  for(const k of [-1,1]){box(g,.22,2.9,.2,oak,k*1.1,-.1,.05,.02);box(g,.3,.2,.26,oak,k*1.1,2.8,.05,.02);}box(g,2.5,.3,.3,oak,0,2.75,.05,.03);for(let i=0;i<3;i++)box(g,.3,.24,.2,oak,-.7+i*.7,3.05,.05,.03);}
 // the ornate dark-wood counter with a raised Cashier booth, carved rosettes, a marble top; on it a Tiffany lamp, a till, the terminal
 {const g=new THREE.Group();g.position.set(7.0,.09,-1.6);cs.add(g);const L=6.0;box(g,L,1.0,.9,oak,0,0,0,.03);for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.45,.45,1.0,20,1,false,k>0?0:Math.PI,Math.PI),oak,k*L/2,.5,0);
  for(let i=0;i<6;i++){const x=-L/2+.6+i*.96;box(g,.7,.5,.04,mat('#5E3A26',{rough:.4}),x,.22,.46,.02);add(g,new THREE.CylinderGeometry(.06,.06,.03,12),brass,x,.86,.47).rotation.x=Math.PI/2;}
  for(const x of [-L/2+.12,-1,1,L/2-.12])box(g,.1,1.0,.1,mat('#5E3A26'),x,0,.46,.01);
  box(g,L+.2,.08,1.0,mat('#F2EEE8',{rough:.2}),0,1.0,0,.03);for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.5,.5,.08,20,1,false,k>0?0:Math.PI,Math.PI),mat('#F2EEE8',{rough:.2}),k*L/2,1.04,0);
  const bt=new THREE.Group();bt.position.set(.0,1.08,-.1);g.add(bt);box(bt,1.8,.5,.6,oak,0,0,0,.03);for(let i=0;i<9;i++)box(bt,.02,.6,.02,brass,-.8+i*.2,.5,.25,.002);const ap=canvas(512,192,(c,w,h)=>{c.fillStyle='#4A2E20';c.fillRect(0,0,w,h);c.strokeStyle=GOLD;c.lineWidth=6;c.beginPath();c.moveTo(20,h);c.lineTo(20,70);c.quadraticCurveTo(w/2,-20,w-20,70);c.lineTo(w-20,h);c.stroke();c.fillStyle=GOLD;c.font=`italic 700 80px ${SERIF}`;c.textAlign='center';c.fillText('Cashier',w/2,140);});
  add(bt,new THREE.PlaneGeometry(1.6,.6),mat('#fff',{map:ap,rough:.4}),0,1.4,.26,false);box(bt,1.8,.1,.62,oak,0,1.1,0,.02);
  const tl=new THREE.Group();tl.position.set(-2.2,1.08,.1);g.add(tl);add(tl,new THREE.CylinderGeometry(.08,.14,.5,12),mat('#3A2A20',{metalness:.5,rough:.4}),0,.25,0);const tt=canvas(256,128,(c,w,h)=>{for(let x=0;x<w;x+=16)for(let y=0;y<h;y+=16){c.fillStyle=['#E7A9A6','#C9282E','#7FA35A','#F2C14E','#9B6BDE'][((x+y)/16|0)%5];c.fillRect(x,y,15,15);}c.strokeStyle='#2A1E16';c.lineWidth=3;for(let x=0;x<w;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}});
  add(tl,new THREE.ConeGeometry(.42,.34,16,1,true),new THREE.MeshStandardMaterial({map:tt,emissive:'#FFD9A0',emissiveMap:tt,emissiveIntensity:.6,side:DS,roughness:.3}),0,.62,0,false);
  // the ornate silver register (Thea's ref): embossed body, an "Amount Purchased" crest, a wood ledge, a drawer, an iPad in an acrylic cradle
  const emb=canvas(256,256,(c,w,h)=>{const g2=c.createLinearGradient(0,0,w,h);g2.addColorStop(0,'#E8EAEC');g2.addColorStop(.5,'#B9BEC4');g2.addColorStop(1,'#DADDE0');c.fillStyle=g2;c.fillRect(0,0,w,h);c.strokeStyle='rgba(90,95,100,.55)';c.lineWidth=3;
   for(let i=0;i<10;i++){c.beginPath();c.arc(rnd()*w,rnd()*h,8+rnd()*18,0,Math.PI*1.4);c.stroke();}for(let x=0;x<w;x+=28){c.beginPath();c.moveTo(x,h*.15);c.quadraticCurveTo(x+14,h*.3,x+28,h*.15);c.stroke();}for(let x=8;x<w;x+=16){c.fillStyle='rgba(90,95,100,.5)';c.beginPath();c.arc(x,h*.9,3,0,7);c.fill();}});
  const silver=mat('#fff',{map:emb,metalness:.75,rough:.32,bump:.4});
  const tr=new THREE.Group();tr.position.set(1.45,1.08,.0);g.add(tr);box(tr,.72,.14,.46,mat('#8E4A2E',{rough:.4}),0,0,.04,.02);box(tr,.66,.16,.4,silver,0,.14,.04,.02);box(tr,.7,.06,.2,mat('#B86A3E',{rough:.4}),0,.3,.24,.01);
  box(tr,.62,.36,.36,silver,0,.32,-.02,.04);const hd=add(tr,new THREE.CylinderGeometry(.18,.18,.6,16,1,false,0,Math.PI),silver,0,.68,-.02);hd.rotation.z=Math.PI/2;
  const cr=canvas(512,192,(c,w,h)=>{c.clearRect(0,0,w,h);const g3=c.createLinearGradient(0,0,0,h);g3.addColorStop(0,'#F2F3F4');g3.addColorStop(1,'#A9AEB4');c.fillStyle=g3;c.beginPath();c.moveTo(30,h);c.lineTo(30,70);c.bezierCurveTo(30,20,120,40,140,20);c.bezierCurveTo(200,0,312,0,372,20);c.bezierCurveTo(392,40,482,20,482,70);c.lineTo(482,h);c.fill();
   c.strokeStyle='#7E848A';c.lineWidth=4;c.stroke();for(const x of [12,500]){c.fillStyle='#C9CDD1';c.beginPath();c.arc(x,h-40,22,0,7);c.fill();}c.fillStyle='#2A2C30';c.font=`italic 600 54px ${SERIF}`;c.textAlign='center';c.fillText('Amount Purchased',w/2,135);});
  add(tr,new THREE.PlaneGeometry(.78,.3),new THREE.MeshStandardMaterial({map:cr,transparent:true,alphaTest:.4,metalness:.6,roughness:.3,side:DS}),0,1.02,-.02,false);
  const pad=new THREE.Group();pad.position.set(.05,.62,.2);pad.rotation.x=-.5;tr.add(pad);box(pad,.46,.34,.03,'#1E1C1E',0,-.17,0,.02);add(pad,new THREE.PlaneGeometry(.42,.3),screenMat(SCR.web||SCR.sheet,256,180),0,0,.017,false);add(pad,new THREE.PlaneGeometry(.52,.4),new THREE.MeshPhysicalMaterial({color:'#EEF6F8',transparent:true,opacity:.2,roughness:.05,side:DS,depthWrite:false}),0,0,.04,false);
  box(tr,.62,.04,.3,silver,0,.0,.24,.005);
  box(g,.22,.1,.3,'#2A2A2E',2.4,1.08,.1,.02);box(g,.2,.03,.08,'#5BC0EB',2.4,1.18,.04,.005);for(let i=0;i<4;i++)box(g,.3,.18,.25,['#F4B6C2','#F7F3EA','#1C1B1F','#BFE3EA'][i],-1.2+i*.35,1.08,.25,.02);
  chair(cs,7.0,.09,-2.6,0,'#5E3A26',{type:'stool'});}
 // a folded-stacks table, a burgundy velvet bench with holdalls, wellies, a rug, pendants
 {const g=new THREE.Group();g.position.set(3.0,.09,2.0);cs.add(g);box(g,1.8,.06,1.0,oak,0,.8,0,.02);for(const a of [-1,1])for(const b of [-1,1])box(g,.07,.8,.07,mat('#5E3A26'),a*.8,0,b*.42,.01);for(let i=0;i<4;i++)for(let k=0;k<4;k++)box(g,.36,.06,.32,['#2E4A6A','#C9B48E','#8E9A4E','#E9DCC2'][i],-.6+i*.4,.86+k*.065,(k%2)*.02,.01);}
 {const g=new THREE.Group();g.position.set(W0/2-.8,.09,1.6);g.rotation.y=-Math.PI/2;cs.add(g);box(g,1.6,.42,.5,mat('#7A1E3A',{rough:.95}),0,.2,0,.08);for(const a of [-1,1])for(const b of [-1,1])box(g,.06,.22,.06,mat('#3A2A20'),a*.7,0,b*.2,.01);box(g,.7,.4,.35,'#1E1C1E',-.3,.62,0,.1);box(g,.5,.32,.3,'#3A2A20',.4,.62,0,.08);
  for(const x of [-.9,-1.2])add(g,new THREE.CylinderGeometry(.08,.09,.5,10),mat('#6E7458',{rough:.6}),x,.25,.5);}
 rug(cs,7.0,.09,1.2,5.0,2.6,X.persian);for(const x of [4.0,10.0])pendant(cs,x,H0,.4,.9,'#2E4A3A');
 cityWindow(cs,W0/2-.32,.8,-2.6,1.8,2.6,-Math.PI/2,{arch:true,cols:3,rows:4,frame:'#F7F3EA',seed:9});cityWindow(cs,10.5,1.0,BACK+.32,1.3,2.7,0,{arch:true,cols:2,rows:4,frame:'#F7F3EA',seed:11});cityWindow(cs,W0/2-.32,.8,4.5,1.1,2.6,-Math.PI/2,{arch:true,cols:2,rows:4,frame:'#F7F3EA',seed:13});
 PL.pot(cs,1.0,.09,4.6,.3,.5,'terracotta');PL.olive(cs,1.0,.55,4.6,2.2);
 const csl=new THREE.PointLight('#FFE3C0',1.8,13,1.3);csl.position.set(6,3.0,0);cs.add(csl);

 /* ================= THE VIP LOUNGE ================= */
 const vp=new THREE.Group();vp.position.set(-3,F,0);B.add(vp);
 const pan=canvas(256,256,(c,w,h)=>{c.fillStyle='#8A5A38';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=128){c.fillStyle='#9A6842';c.fillRect(x+8,y+10,48,108);c.strokeStyle='rgba(40,20,10,.5)';c.lineWidth=3;c.strokeRect(x+8,y+10,48,108);c.strokeStyle='rgba(255,220,170,.25)';c.strokeRect(x+12,y+14,40,100);}},{rep:[6,1]});
 add(vp,new THREE.PlaneGeometry(12-.6,1.6),mat('#fff',{map:pan,rough:.45}),-6,.89,BACK+.31,false);add(vp,new THREE.PlaneGeometry(12-.6,H1-1.75),mat('#fff',{map:flor,rough:.9}),-6,1.69+(H1-1.75)/2,BACK+.31,false);
 {const m=add(vp,new THREE.PlaneGeometry(D-.4,1.6),mat('#fff',{map:pan,rough:.45}),-W0/2+.31,.89,0,false);m.rotation.y=Math.PI/2;const m2=add(vp,new THREE.PlaneGeometry(D-.4,H1-1.75),mat('#fff',{map:flor,rough:.9}),-W0/2+.31,1.69+(H1-1.75)/2,0,false);m2.rotation.y=Math.PI/2;}
 box(vp,12-.6,.08,.06,oak,-6,1.69,BACK+.34,.01);
 // the balustrade round the stair opening
 // the marble fireplace with ferns and candles on the left wall
 {const g=new THREE.Group();g.position.set(-W0/2+.45,.09,-.4);g.rotation.y=Math.PI/2;vp.add(g);const mb=canvas(256,256,(c,w,h)=>{c.fillStyle='#F2EEE8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,130,120,.35)';for(let i=0;i<14;i++){c.lineWidth=1+rnd()*2;c.beginPath();c.moveTo(rnd()*w,0);c.bezierCurveTo(rnd()*w,h*.3,rnd()*w,h*.6,rnd()*w,h);c.stroke();}});const mm=mat('#fff',{map:mb,rough:.25});
  box(g,2.4,1.5,.4,mm,0,0,0,.03);box(g,1.3,1.0,.2,'#2A2420',0,.1,.12,.02);box(g,2.7,.12,.55,mm,0,1.5,.05,.02);for(let i=0;i<3;i++)add(g,new THREE.CylinderGeometry(.04,.04,.35,10),mat('#F6EFE3'),-.9+i*.15,1.8,.1);for(let i=0;i<3;i++)add(g,geo('fl3',()=>{const q=new THREE.SphereGeometry(.025,8,6);q.scale(1,1.8,1);return q;}),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.8,1)}),-.9+i*.15,2.01,.1,false);
  for(let i=0;i<24;i++)add(g,geo('fern',()=>{const q=new THREE.SphereGeometry(.13,8,6);q.scale(1.3,.6,1);return q;}),mat(['#5E8A4A','#6F9A48'][i%2],{rough:.85}),(rnd()-.5)*2.4,1.65+rnd()*.3-(Math.abs(rnd()-.5)>.4?.4:0),.15+rnd()*.2,false);framed(g,0,3.6,-.15,1.1,1.3,0,canvas(128,160,(c,w,h)=>{c.fillStyle='#E9DCC2';c.fillRect(0,0,w,h);c.fillStyle='#8E9A4E';c.beginPath();c.ellipse(w/2,h*.6,40,60,0,0,7);c.fill();c.fillStyle='#E9A0AE';for(let i=0;i<8;i++){c.beginPath();c.arc(w/2+(rnd()-.5)*60,h*.35+rnd()*40,9,0,7);c.fill();}}),'#C9A24B');}
 // two green velvet sofas with pink cushions, a hammered brass table, a round rose borne settee on a Persian rug, a champagne tower
 const sofa=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;vp.add(g);box(g,1.9,.45,.8,velG,0,.12,0,.12);box(g,1.9,.55,.22,velG,0,.45,-.32,.1);for(const k of [-1,1])box(g,.18,.4,.8,velG,k*.9,.35,0,.08);for(const k of [-1,1])box(g,.06,.14,.06,'#3A2A20',k*.85,0,0,.01);box(g,.8,.3,.12,mat('#D9507E',{rough:.9}),0,.62,-.18,.08);};
 sofa(-9.2,1.6,Math.PI/2);sofa(-8.4,3.9,Math.PI);
 {add(vp,new THREE.CylinderGeometry(.6,.6,.05,24),mat('#C9A24B',{metalness:.8,rough:.35}),-7.6,.6,2.1);add(vp,new THREE.CylinderGeometry(.04,.04,.5,8),ink,-7.6,.34,2.1);}
 rug(vp,-3.0,.09,1.5,4.0,3.2,X.persian);
 {const g=new THREE.Group();g.position.set(-3.0,.09,1.4);vp.add(g);A.borne=g;add(g,new THREE.CylinderGeometry(1.0,.95,.42,24),velR,0,.33,0);add(g,new THREE.CylinderGeometry(.42,.6,.9,20),velR,0,.9,0);add(g,new THREE.SphereGeometry(.2,14,10),mat('#6E4630'),0,1.42,0);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(g,new THREE.CylinderGeometry(.03,.03,.12,8),mat('#3A2A20'),Math.sin(a)*.85,.06,Math.cos(a)*.85);}}
 {const g=new THREE.Group();g.position.set(-8.0,.09,-1.9);vp.add(g);box(g,1.2,.8,.6,oak,0,0,0,.03);box(g,1.3,.05,.7,mat('#F2EEE8',{rough:.2}),0,.8,0,.01);const cg=mat('#F6EAC2',{rough:.05,metalness:.2,transparent:true,opacity:.8});
  let n=0;for(let k=0;k<4;k++){const r=4-k;for(let i=0;i<r;i++)for(let j=0;j<r;j++){add(g,geo('coupe',()=>{const q=new THREE.CylinderGeometry(.07,.02,.08,10);return q;}),cg,(i-(r-1)/2)*.15,.9+k*.14,(j-(r-1)/2)*.15,false);n++;}}
  for(let i=0;i<2;i++)add(g,new THREE.CylinderGeometry(.06,.07,.34,10),mat('#2E4A3A',{rough:.3}),.45,.98,-.2+i*.15);add(g,new THREE.PlaneGeometry(.6,.16),mat('#fff',{map:lbl('VIP',{size:90,w:256,h:64,space:14})}),0,.5,.31,false);}
 for(const x of [-9.2]){const c=new THREE.Group();c.position.set(x,H1-1.0,1.4);vp.add(c);add(c,new THREE.CylinderGeometry(.012,.012,1.0,4),brass,0,.5,0,false);add(c,new THREE.TorusGeometry(.5,.025,6,24),brass,0,0,0,false).rotation.x=Math.PI/2;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;add(c,new THREE.CylinderGeometry(.06,.1,.14,10,1,true),new THREE.MeshStandardMaterial({color:'#C9282E',emissive:'#FF9A70',emissiveIntensity:.6,side:DS}),Math.sin(a)*.5,.1,Math.cos(a)*.5,false);}}
 hangingPlant(vp,-11.0,H1,3.8,.8);PL.pot(vp,-11.2,.09,-3.0,.3,.5,'cream');PL.fern(vp,-11.2,.55,-3.0,1.1);
cityWindow(vp,-W0/2+.32,.6,-3.7,1.5,3.2,Math.PI/2,{arch:true,cols:3,rows:5,frame:'#F7F3EA',seed:19});cityWindow(vp,-W0/2+.32,.6,4.4,1.1,3.2,Math.PI/2,{arch:true,cols:2,rows:5,frame:'#F7F3EA',seed:21});cityWindow(vp,-2.4,.6,BACK+.32,1.6,3.2,0,{arch:true,cols:3,rows:5,frame:'#F7F3EA',seed:23});
 const vpl=new THREE.PointLight('#FFD9C0',1.6,11,1.3);vpl.position.set(-9.2,2.8,1.2);vp.add(vpl);

 /* ================= THE ORDERS OFFICE ================= */
 const od=new THREE.Group();od.position.set(3,F,0);B.add(od);
 const chin=canvas(1024,512,(c,w,h)=>{c.fillStyle='#EFE6D6';c.fillRect(0,0,w,h);const branch=(x,y,a,l,d)=>{if(d>6||l<8)return;const x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;c.strokeStyle='#6E5A4A';c.lineWidth=Math.max(1,7-d);c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke();
   if(d>2)for(let i=0;i<3;i++){c.fillStyle=['#F4B6C2','#E9A0AE','#F7D6DC'][i];c.beginPath();c.arc(x2+(rnd()-.5)*20,y2+(rnd()-.5)*20,5,0,7);c.fill();}branch(x2,y2,a-.4-rnd()*.3,l*.75,d+1);branch(x2,y2,a+.3+rnd()*.3,l*.7,d+1);};
  for(let i=0;i<4;i++)branch(120+i*260,h,-Math.PI/2+(rnd()-.5)*.3,110,0);for(let i=0;i<6;i++){c.fillStyle='#8FB3A0';c.beginPath();c.ellipse(rnd()*w,40+rnd()*200,10,5,0,0,7);c.fill();}});
 add(od,new THREE.PlaneGeometry(12-.6,H1-.1),mat('#fff',{map:chin,rough:.9}),6,H1/2,BACK+.31,false);
 // dark bookcases with lit niches on the right wall
 {const g=new THREE.Group();g.position.set(W0/2-.55,.09,-.6);g.rotation.y=-Math.PI/2;od.add(g);box(g,5.6,3.6,.45,'#3A2A20',0,0,0,.02);for(let k=0;k<6;k++){box(g,5.4,.04,.42,'#4A3628',0,.2+k*.6,.02,.005);for(let i=0;i<5;i++){const x=-2.4+i*1.15;if((i+k)%4===1){add(g,new THREE.BoxGeometry(.9,.5,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,1.5,1.0)}),x,.47+k*.6,-.18,false);}else bookStack(g,x,.24+k*.6,0,4+((i+k)%3),.8);}}}
 // the marble-topped oak desk where every order lands: two laptops, a sales screen, a bell, flowers
 {const g=new THREE.Group();g.position.set(5.6,.09,-1.8);od.add(g);const L=3.4;box(g,L,.95,.9,oakL,0,0,0,.03);for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.45,.45,.95,20,1,false,k>0?0:Math.PI,Math.PI),oakL,k*L/2,.48,0);for(let i=0;i<4;i++)box(g,.6,.6,.04,mat('#8A6440',{rough:.5}),-1.2+i*.8,.18,.46,.02);
  for(let k=0;k<3;k++)box(g,L+.1+k*.04,.05,1.0+k*.04,mat('#F4F1EC',{rough:.2}),0,.95+k*.05,0,.02);for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.5,.5,.15,20,1,false,k>0?0:Math.PI,Math.PI),mat('#F4F1EC',{rough:.2}),k*L/2,1.02,0);
  macbook(g,-.6,1.1,-.1,0,SCR.web||SCR.mail);macbook(g,.6,1.1,-.1,0,SCR.sheet||SCR.mail);const lp=new THREE.Group();lp.position.set(-1.5,1.1,.1);g.add(lp);add(lp,new THREE.CylinderGeometry(.08,.12,.4,12),mat('#F2EEE8'),0,.2,0);add(lp,new THREE.CylinderGeometry(.18,.3,.28,16,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.7,side:DS}),0,.52,0,false);
  add(g,new THREE.CylinderGeometry(.1,.08,.35,12),mat('#DDE6EA',{rough:.05,transparent:true,opacity:.7}),1.5,1.28,.1);for(let i=0;i<10;i++)add(g,geo('blos',()=>new THREE.SphereGeometry(.08,8,6)),mat(i%3?'#F7F3EA':'#6F9A48'),1.5+(rnd()-.5)*.4,1.55+rnd()*.35,.1+(rnd()-.5)*.4,false);
  officeChair(od,5.0,.09,-.9,Math.PI,'#B86A6E');officeChair(od,6.4,.09,-.9,Math.PI,'#8E9A4E');}
 // the curved cubby counter of packed orders under a hanging sign
 {const g=new THREE.Group();g.position.set(9.4,.09,2.4);od.add(g);for(let i=0;i<7;i++){const a=-1.0+i/6*2.0,r=1.3;const x=Math.sin(a)*r,z=Math.cos(a)*r*.7-.9;const cb=new THREE.Group();cb.position.set(x,0,z);cb.rotation.y=a;g.add(cb);box(cb,.4,.9,.4,oakL,0,0,0,.01);for(let k=0;k<2;k++){box(cb,.32,.28,.04,'#5E3A26',0,.12+k*.42,.2,.005);box(cb,.24,.18,.2,['#F4B6C2','#F7F3EA','#BFE3EA','#F6D39A'][(i+k)%4],0,.16+k*.42,.06,.01);}}
  const top=add(g,new THREE.TorusGeometry(1.3,.24,6,24,2.0),mat('#F7F3EA',{rough:.4}),0,.95,-.9,false);top.rotation.x=Math.PI/2;top.rotation.z=-Math.PI/2-1.0;top.scale.set(1,.7,.25);
  const sg=new THREE.Group();sg.position.set(0,H1-1.0,-.5);g.add(sg);for(const k of [-1,1])add(sg,new THREE.CylinderGeometry(.01,.01,1.0,4),mat('#C9B79C'),k*.7,.5,0,false);box(sg,1.8,.5,.08,'#F3E6CC',0,-.25,0,.03);add(sg,new THREE.PlaneGeometry(1.7,.44),mat('#fff',{map:canvas(512,128,(c,w,h)=>{c.fillStyle='#F3E6CC';c.fillRect(0,0,w,h);c.fillStyle='#5E8F7A';c.font=`italic 600 54px ${SERIF}`;c.textAlign='center';c.fillText('packed',w*.32,82);c.fillStyle='#2C3A4E';c.font=`700 58px ${SERIF}`;c.fillText('& SENT',w*.7,84);})}),0,0,.045,false);}
 rug(od,6.4,.09,1.2,4.6,2.8,X.jute||X.persian);hangingPlant(od,3.0,H1,3.6,.8);PL.pot(od,.9,.09,3.8,.3,.5,'cream');PL.monstera2(od,.9,.55,3.8,1.0);
 cityWindow(od,W0/2-.32,.6,3.6,1.6,3.0,-Math.PI/2,{cols:3,rows:4,frame:'#F7F3EA',seed:15});cityWindow(od,1.5,.6,BACK+.32,1.6,3.2,0,{arch:true,cols:3,rows:5,frame:'#F7F3EA',seed:17});
 const odl=new THREE.PointLight('#FFF0DC',1.6,12,1.3);odl.position.set(6,2.9,0);od.add(odl);
 for(let i=0;i<13;i++){const x=3.4+i*.92;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,11.6,.05,.06,BLACK,9.2,F+.95,D/2-.18,.02);
 for(let i=0;i<13;i++){const x=-14.6+i*.92;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,11.6,.05,.06,BLACK,-9.2,F+.95,D/2-.18,.02);

 /* ================= THE FOYER (Thea's grand-stair ref): double height between the boutique and the cashier ================= */
 {const fy=new THREE.Group();B.add(fy);const FX=3;
  // a mosaic marble floor
  const mos=canvas(512,1024,(c,w,h)=>{c.fillStyle='#EFE6D8';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=128)for(let x=0;x<w;x+=128){c.fillStyle='#F7F1E6';c.fillRect(x+4,y+4,120,120);c.save();c.translate(x+64,y+64);c.rotate(Math.PI/4);c.fillStyle='#B86A5A';c.fillRect(-34,-34,68,68);c.fillStyle='#E9DCC2';c.fillRect(-22,-22,44,44);c.fillStyle='#5E8F7A';c.fillRect(-10,-10,20,20);c.restore();
    for(const [dx,dy] of [[0,0],[128,0],[0,128],[128,128]]){c.fillStyle='#2E4A3A';c.beginPath();c.arc(x+dx,y+dy,12,0,7);c.fill();}}
   c.strokeStyle='#8E6A44';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10);for(let i=0;i<2200;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'120,100,80'},.06)`;c.fillRect(rnd()*w,rnd()*h,2,2);}});
  add(fy,rbox(2*FX-.02,.08,D-.02,.02),mat('#fff',{map:mos,rough:.55}),0,.04,0,false);
  // walls: oak panelling on the two partitions, with a wide arch through to each room
  const pnl=canvas(256,256,(c,w,h)=>{c.fillStyle='#8A5A38';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64)for(let y=0;y<h;y+=128){c.fillStyle='#9C6A44';c.fillRect(x+8,y+10,48,108);c.strokeStyle='rgba(40,20,10,.5)';c.lineWidth=3;c.strokeRect(x+8,y+10,48,108);c.strokeStyle='rgba(255,220,170,.28)';c.strokeRect(x+12,y+14,40,100);}},{rep:[1,1]});
  const oakP=(len,hh)=>{const t=pnl.clone();t.repeat.set(len/1.6,hh/2.0);t.needsUpdate=true;return mat('#fff',{map:t,rough:.45});};
  for(const s of [-1,1]){const x=s*FX;
   box(fy,.24,H0,3.0,oakP(3,H0),x,.0,BACK+1.5,.02);box(fy,.24,H0,1.3,oakP(1.3,H0),x,0,D/2-.65,.02);
   box(fy,.26,H0-3.2,D-4.3,oakP(D-4.3,1),x,3.2,BACK+3.0+(D-4.3)/2,.02);
   const ar=add(fy,new THREE.TorusGeometry(1.0,.12,8,24,Math.PI),cream,x,2.55,1.15,false);ar.rotation.y=Math.PI/2;ar.scale.set(2.1,.62,1);
   for(const z of [BACK+3.0,D/2-1.3]){box(fy,.36,3.2,.36,cream,x,0,z,.03);box(fy,.42,.18,.42,gold,x,3.0,z,.01);}
   // upstairs: an open gallery onto the foyer, with columns and a balustrade
   for(const z of [BACK+2.2,0,3.6]){add(fy,new THREE.CylinderGeometry(.16,.18,H1-.2,14),cream,x,F+(H1-.2)/2,z);box(fy,.4,.2,.4,gold,x,TOP-.32,z,.01);}
   for(let z=BACK+2.4;z<=5.0;z+=.22)add(fy,geo('fbal',()=>new THREE.CylinderGeometry(.025,.035,.9,8)),oak,x,F+.54,z,false);box(fy,.12,.07,D-2.4,oak,x,F+.98,(BACK+2.3+5.1)/2,.02);
   framed(fy,x-s*.14,3.0,BACK+1.5,1.0,1.3,s<0?Math.PI/2:-Math.PI/2,canvas(128,160,(c,w,h)=>{c.fillStyle=s<0?'#E9DCC2':'#F4D6CE';c.fillRect(0,0,w,h);c.fillStyle=s<0?'#8E9A4E':'#C77E82';c.beginPath();c.ellipse(w/2,h*.6,36,52,0,0,7);c.fill();c.fillStyle='#F7F3EA';for(let k=0;k<7;k++){c.beginPath();c.arc(w/2+(rnd()-.5)*60,h*.35+rnd()*40,7,0,7);c.fill();}}),'#C9A24B');
   const sc=new THREE.Group();sc.position.set(x-s*.14,2.3,BACK+2.6);sc.rotation.y=s<0?Math.PI/2:-Math.PI/2;fy.add(sc);box(sc,.1,.16,.04,gold,0,-.08,0,.01);add(sc,new THREE.CylinderGeometry(.08,.12,.16,16,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.8,side:DS}),0,.1,.18,false);}
  // the landing across the back, the grand oak stair up the right side, dressed in ferns and roses
  const runT=canvas(128,128,(c,w,h)=>{c.fillStyle='#22305A';c.fillRect(0,0,w,h);c.strokeStyle='#C9A24B';c.lineWidth=4;c.strokeRect(6,0,w-12,h);for(let i=0;i<20;i++){c.fillStyle=['#C9A24B','#8E3B4A','#E9DCC2'][i%3];c.beginPath();c.arc(20+(i%4)*28,10+Math.floor(i/4)*26,5,0,7);c.fill();}});const runM=mat('#fff',{map:runT,rough:1});
  {const N=16,sx=1.95,wd=1.35,z0=3.2,z1=BACK+2.2,st=(z1-z0)/N;for(let i=0;i<N;i++){const z=z0+st*(i+.5),y=.09+(i+1)*(F/N);box(fy,wd,y-.09,Math.abs(st)+.02,oak,sx,.09,z,.01);box(fy,.8,.03,Math.abs(st)+.03,runM,sx,y,z,.004);
    add(fy,geo('fsb',()=>new THREE.CylinderGeometry(.028,.038,.9,8)),oak,sx-wd/2+.06,y+.45,z,false);}
   const rail=new THREE.CatmullRomCurve3([V(sx-wd/2+.06,1.05,z0-.1),V(sx-wd/2+.06,F+1.0,z1+.05),V(sx-wd/2-.4,F+1.0,z1-.1)]);add(fy,new THREE.TubeGeometry(rail,40,.06,8),oak,0,0,0,false);
   const nw=new THREE.Group();nw.position.set(sx-wd/2+.06,.09,z0+.05);fy.add(nw);box(nw,.34,1.3,.34,oak,0,0,0,.03);box(nw,.42,.12,.42,oak,0,1.3,0,.01);add(nw,new THREE.CylinderGeometry(.09,.14,.5,12),mat('#5E3A26',{rough:.4}),0,1.67,0);add(nw,new THREE.SphereGeometry(.16,14,10),mat('#5E3A26',{rough:.4}),0,2.05,0);add(nw,new THREE.SphereGeometry(.09,10,8),mat('#5E3A26'),0,2.27,0);
   for(let i=0;i<90;i++){const t=i/89,p=rail.getPointAt(Math.min(t,.97));add(fy,geo('fern',()=>{const q=new THREE.SphereGeometry(.13,8,6);q.scale(1.3,.6,1);return q;}),mat(['#5E8A4A','#6F9A48','#4E7A3A'][i%3],{rough:.85}),p.x+(rnd()-.5)*.3,p.y+(rnd()-.6)*.4,p.z+(rnd()-.5)*.2,false);if(i%2)add(fy,geo('rose',()=>new THREE.SphereGeometry(.07,8,6)),mat(['#C9282E','#E86A9A','#F4A6B8','#8E1E3A','#F7F3EA'][i%5]),p.x-.12+(rnd()-.5)*.2,p.y+(rnd()-.4)*.3,p.z+(rnd()-.5)*.2,false);}
   for(let i=0;i<40;i++)add(fy,geo('rose',()=>null),mat(['#C9282E','#E86A9A','#F4A6B8','#8E1E3A','#F7F3EA','#5E8A4A','#4E7A3A'][i%7]),sx-wd/2-.25+(rnd()-.5)*.6,.2+rnd()*1.1,z0+.2+(rnd()-.5)*.6,false);}
  box(fy,2*FX,.42,2.2,'#EFE7DA',0,F-.42,BACK+1.1,.05);add(fy,rbox(2*FX-.02,.08,2.18,.02),mat('#fff',{map:X.oak,rough:.55}),0,F+.04,BACK+1.1,false);box(fy,2*FX,.3,.16,cream,0,F-.36,BACK+2.22,.02);
  for(let x=-FX+.15;x<=1.15;x+=.22)add(fy,geo('fbal',()=>null),oak,x,F+.54,BACK+2.12,false);box(fy,4.2,.07,.12,oak,-.9,F+.98,BACK+2.12,.02);
  // the marble fireplace under the landing, ferns and candles, a gold mirror above
  {const g=new THREE.Group();g.position.set(-1.0,.09,BACK+.45);fy.add(g);const mb=canvas(256,256,(c,w,h)=>{c.fillStyle='#F2EEE8';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,130,120,.35)';for(let i=0;i<14;i++){c.lineWidth=1+rnd()*2;c.beginPath();c.moveTo(rnd()*w,0);c.bezierCurveTo(rnd()*w,h*.3,rnd()*w,h*.6,rnd()*w,h);c.stroke();}});const mm=mat('#fff',{map:mb,rough:.25});
   box(g,2.4,1.5,.4,mm,0,0,0,.03);box(g,1.3,1.0,.2,'#2A2420',0,.1,.12,.02);add(g,new THREE.PlaneGeometry(.9,.5),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.2,.5)}),0,.4,.23,false);box(g,2.7,.12,.55,mm,0,1.5,.05,.02);
   for(let i=0;i<3;i++){add(g,new THREE.CylinderGeometry(.04,.04,.35,10),mat('#F6EFE3'),-1.0+i*.15,1.8,.1);add(g,geo('fl4',()=>{const q=new THREE.SphereGeometry(.025,8,6);q.scale(1,1.8,1);return q;}),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.8,1)}),-1.0+i*.15,2.01,.1,false);}
   for(let i=0;i<30;i++)add(g,geo('fern',()=>null),mat(['#5E8A4A','#6F9A48'][i%2],{rough:.85}),(rnd()-.5)*2.6,1.6+rnd()*.35,.12+rnd()*.25,false);
   box(g,1.4,1.6,.06,gold,0,1.75,-.1,.05);add(g,new THREE.PlaneGeometry(1.2,1.4),mat('#E6EEF0',{rough:.05,metalness:.7}),0,2.55,-.06,false);}
  // two green velvet sofas with pink cushions, a hammered brass table, a Persian rug
  {const velG2=mat('#8E9A4E',{rough:.95});const sofa=(x,z,ry,w)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;fy.add(g);box(g,w,.45,.8,velG2,0,.12,0,.12);box(g,w,.55,.22,velG2,0,.45,-.32,.1);for(const k of [-1,1])box(g,.16,.38,.8,velG2,k*(w/2-.06),.35,0,.08);for(const k of [-1,1])box(g,.05,.14,.05,gold,k*(w/2-.1),0,.3,.01);box(g,.7,.3,.12,mat('#D9507E',{rough:.9}),0,.62,-.18,.08);};
   sofa(-2.35,.6,Math.PI/2,1.9);sofa(-.6,2.35,Math.PI,1.5);rug(fy,-1.4,.09,.9,2.6,2.6,X.persian);
   add(fy,new THREE.CylinderGeometry(.45,.45,.04,24),mat('#C9A24B',{metalness:.8,rough:.35}),-1.2,.55,.8);add(fy,new THREE.CylinderGeometry(.03,.03,.45,8),ink,-1.2,.31,.8);add(fy,new THREE.CylinderGeometry(.08,.07,.18,12),mat('#DDE6EA',{transparent:true,opacity:.6}),-1.2,.66,.8);for(let i=0;i<9;i++)add(fy,geo('fern',()=>null),mat('#6F9A48',{rough:.85}),-1.2+(rnd()-.5)*.3,.82+rnd()*.15,.8+(rnd()-.5)*.3,false);}
  // the mosaic concierge desk with two brass lamps, the welcome book, a big urn of flowers
  {const g=new THREE.Group();g.position.set(-.9,.09,3.9);fy.add(g);const mt=canvas(256,128,(c,w,h)=>{for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){c.fillStyle=['#C9563E','#E9DCC2','#B84A36','#F2E6D2','#8E3B2C'][((x*7+y*3)/8|0)%5];c.fillRect(x,y,7,7);}c.fillStyle='#2E4A6A';c.beginPath();c.arc(w*.5,h*.5,18,0,7);c.fill();});
   const dm2=mat('#fff',{map:mt,rough:.5});box(g,1.6,.9,.6,dm2,0,.12,0,.18);box(g,1.7,.12,.7,'#3A2A20',0,0,0,.03);box(g,1.76,.07,.72,mat('#F4F1EC',{rough:.2}),0,1.02,0,.03);
   for(const k of [-1,1]){add(g,new THREE.CylinderGeometry(.03,.06,.36,10),brass,k*.62,1.27,-.1);add(g,new THREE.CylinderGeometry(.13,.2,.2,16,1,true),new THREE.MeshStandardMaterial({color:'#FBF6EC',emissive:'#FFDDA8',emissiveIntensity:.7,side:DS}),k*.62,1.52,-.1,false);}
   box(g,.36,.04,.26,'#7A1E3A',.1,1.09,.05,.01);const sg=add(g,new THREE.PlaneGeometry(.5,.12),mat('#fff',{map:lbl('CONCIERGE',{size:72,w:512,h:96,space:10})}),-.25,1.14,.15,false);sg.rotation.x=-.5;
   const urn=new THREE.Group();urn.position.set(2.2,.09,4.3);fy.add(urn);add(urn,new THREE.CylinderGeometry(.24,.16,.5,16),mat('#F2EEE8'),0,.25,0);add(urn,new THREE.CylinderGeometry(.3,.3,.08,16),mat('#F2EEE8'),0,.52,0);for(let i=0;i<30;i++)add(urn,geo('rs3',()=>new THREE.SphereGeometry(.1,8,6)),mat(['#C9282E','#E86A9A','#F4A6B8','#F7F3EA','#6F9A48','#4E7A3A'][i%6]),(rnd()-.5)*.8,.75+rnd()*.7,(rnd()-.5)*.8,false);}
  PL.pot(fy,-2.5,.09,4.7,.3,.5,'cream');PL.palm2(fy,-2.5,.5,4.7,2.6);
  // up in the void: a skylight, a big glass-flower chandelier, a tall arched window with a city view above the landing
  {const sk=canvas(512,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#E7D3EE');g.addColorStop(1,'#FFE9DA');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(rnd()*w,rnd()*h,40+rnd()*60,14+rnd()*12,0,0,7);c.fill();}});
   const p=add(fy,new THREE.PlaneGeometry(5.2,7.0),new THREE.MeshBasicMaterial({map:sk,color:new THREE.Color(1.25,1.25,1.25)}),0,TOP-.03,1.6,false);p.rotation.x=Math.PI/2;for(let i=0;i<=4;i++)box(fy,.07,.12,7.1,'#F7F3EA',-2.6+i*1.3,TOP-.14,1.6,.005);for(let k=0;k<=5;k++)box(fy,5.3,.12,.07,'#F7F3EA',0,TOP-.14,-1.9+k*1.4,.005);
   const shT=canvas(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,240,226,.38)');g.addColorStop(1,'rgba(255,240,226,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
   for(let i=0;i<3;i++){const m=add(fy,new THREE.PlaneGeometry(1.4,6.4),new THREE.MeshBasicMaterial({map:shT,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:DS}),-1.4+i*1.4,TOP-3.2,1.6+(i%2)*.8,false);m.rotation.set(.16,.3,.1);}
   const ch=new THREE.Group();ch.position.set(-.6,TOP-.1,1.2);fy.add(ch);A.fchand=ch;const gl=[new THREE.Color(1.6,1.25,1.3),new THREE.Color(1.2,1.5,1.2),new THREE.Color(1.6,1.5,1.3)];
   for(let i=0;i<34;i++){const a=rnd()*Math.PI*2,r=.2+rnd()*1.0,len=.8+rnd()*2.2;add(ch,geo('chs',()=>null),brass,Math.cos(a)*r*.6,-len/2,Math.sin(a)*r*.6,false).scale.y=len;add(ch,geo('chb',()=>null),new THREE.MeshBasicMaterial({color:gl[i%3]}),Math.cos(a)*r*.6,-len-.05,Math.sin(a)*r*.6,false);
    if(i%2===0)for(let k=0;k<5;k++){const q=add(ch,geo('chp',()=>null),mat(['#F4A6B8','#9FC2A2','#F7F3EA'][k%3],{rough:.6}),Math.cos(a)*r*.6+Math.cos(k*1.3)*.16,-len+.12,Math.sin(a)*r*.6+Math.sin(k*1.3)*.16,false);q.rotation.y=k;}}
   cityWindow(fy,0,F+.25,BACK+.32,2.4,3.5,0,{arch:true,cols:4,rows:6,frame:'#F7F3EA'});
   const fyl=new THREE.PointLight('#FFEBD6',2.4,16,1.1);fyl.position.set(0,5.4,1.0);fy.add(fyl);}
 }
 /* ================= SECOND CYCLE: more character outside, fuller rooms inside ================= */
 {const tileT=canvas(128,512,(c,w,h)=>{c.fillStyle='#4E7A52';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=16){c.fillStyle=['#5E8C5E','#4A7450','#6A9868','#557F57'][((x+y)/16)%4];c.fillRect(x+1,y+1,14,14);}
   for(const y0 of [40,200,360]){c.fillStyle='#F3E6C2';c.fillRect(24,y0,80,120);c.strokeStyle='#C9A24B';c.lineWidth=4;c.strokeRect(24,y0,80,120);c.fillStyle='#4E7A52';c.beginPath();c.ellipse(64,y0+60,14,40,0,0,7);c.fill();c.fillStyle='#E9A0AE';for(let k=0;k<5;k++){c.beginPath();c.arc(64+Math.cos(k*1.26)*16,y0+30+Math.sin(k*1.26)*10,7,0,7);c.fill();}c.fillStyle='#C9A24B';c.beginPath();c.arc(64,y0+30,6,0,7);c.fill();}});
  const tileM=mat('#fff',{map:tileT,rough:.25,metalness:.1}),pinkC=mat('#E7A9A6',{rough:.5});
  // green glazed-tile corner columns at the two front corners, with pink capitals and a small dome crest (the 1907 cafe)
  for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*(W/2+.12),0,D/2+.12);B.add(g);box(g,.72,4.2,.72,tileM,0,0,0,.03);box(g,.86,.3,.86,pinkC,0,3.0,0,.03);box(g,.9,.16,.9,mat('#C9A24B',{metalness:.6,rough:.3}),0,4.2,0,.02);box(g,.86,.5,.86,'#3E6A52',0,0,0,.03);
   const dm=add(g,new THREE.SphereGeometry(.42,16,8,0,Math.PI*2,0,Math.PI/2),mat('#3E6A52',{rough:.3}),0,4.36,0);dm.scale.y=1.2;add(g,new THREE.SphereGeometry(.1,10,8),gold,0,4.9,0);}
  for(const s of [-1,1]){const xo=s*(W/2+.29),ry=s*Math.PI/2;
   // a bowed oriel upstairs, maroon wood and pink light (Madam Malkin's), a gold script plate under it
   const og=new THREE.Group();og.position.set(xo,F,0);og.rotation.y=ry;B.add(og);const mar=mat('#6E2A2E',{rough:.4});
   const half=(rx,rz)=>{const sh=new THREE.Shape();sh.moveTo(rx,-.1);for(let i=0;i<=24;i++){const t=i/24*Math.PI;sh.lineTo(rx*Math.cos(t),rz*Math.sin(t));}sh.lineTo(-rx,-.1);return sh;};
   const sl2=(sh,t,m,y)=>{const o=add(og,new THREE.ExtrudeGeometry(sh,{depth:t,bevelEnabled:false,curveSegments:24}),m,0,y+t,0);o.rotation.x=Math.PI/2;return o;};
   sl2(half(1.3,.95),.3,mar,.55);sl2(half(1.4,1.05),.1,gold,.45);sl2(half(1.4,1.05),.14,mar,3.05);sl2(half(1.5,1.15),.1,gold,3.19);{const zc=mat('#8E9AAC',{rough:.4,metalness:.3});sl2(half(1.42,1.08),.18,zc,3.29);sl2(half(1.1,.82),.18,zc,3.47);sl2(half(.7,.52),.16,zc,3.65);add(og,new THREE.SphereGeometry(.09,10,8),gold,0,3.92,.3);}
   const pg=new THREE.CylinderGeometry(1,1,1,28,1,true,-Math.PI/2,Math.PI);const pk=canvas(256,256,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#FFD6E2');gr.addColorStop(1,'#F2A6BC');c.fillStyle=gr;c.fillRect(0,0,w,h);for(let i=0;i<5;i++){c.fillStyle=['#E86A9A','#F7F3EA','#D97E92'][i%3];c.beginPath();c.moveTo(30+i*48,h);c.lineTo(46+i*48,h*.35);c.lineTo(62+i*48,h);c.fill();c.beginPath();c.arc(46+i*48,h*.3,10,0,7);c.fill();}});
   const gw=add(og,pg,glow(pk,.6),0,1.85,0,false);gw.scale.set(1.28,2.3,.92);for(let i=0;i<=8;i++){const a=-Math.PI/2+i/8*Math.PI;box(og,.06,2.3,.06,mar,Math.sin(a)*1.29,.7,Math.cos(a)*.93,.01);}
   {const r1=add(og,new THREE.TorusGeometry(1,.025,6,28,Math.PI),mar,0,1.4,0,false);r1.rotation.x=Math.PI/2;r1.scale.set(1.29,.93,1);const r2=add(og,new THREE.TorusGeometry(1,.025,6,28,Math.PI),mar,0,2.2,0,false);r2.rotation.x=Math.PI/2;r2.scale.set(1.29,.93,1);}
   const pl=canvas(512,96,(c,w,h)=>{c.fillStyle='#1C1B1F';c.fillRect(0,0,w,h);c.fillStyle=GOLD;c.font=`italic 600 58px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.fillText('the VIP lounge',w/2,h/2+2);});add(og,new THREE.PlaneGeometry(1.8,.34),mat('#fff',{map:pl,rough:.3}),0,.28,1.06,false);
   for(let k=0;k<14;k++)add(og,geo('ovr',()=>new THREE.SphereGeometry(.09,8,6)),mat(['#E86A9A','#F7F3EA','#5E8A4A','#F4A6B8'][k%4],{rough:.85}),-1.2+k*.18,.52+Math.sin(k)*.05,.9+Math.cos(k*.7)*.1,false);
   // honeycomb gold frames of roses climbing either side of the door (Guerlain), carriage lanterns at the door
   const dg=new THREE.Group();dg.position.set(xo,0,0);dg.rotation.y=ry;B.add(dg);const fc=['#F4A6B8','#E86A9A','#F7C59F','#E07A4E','#F7F3EA'];
   for(const cx of [1.55,4.35])for(let i=0;i<6;i++){const hx=cx+(i%2?.36:0)*(cx<3?-1:1),hy=.9+i*.42;const hg=new THREE.Group();hg.position.set(hx,hy,.3);dg.add(hg);add(hg,geo('hex2',()=>new THREE.TorusGeometry(.26,.022,6,6)),gold,0,0,0,false).rotation.z=Math.PI/6;
    for(let k=0;k<6;k++)add(hg,geo('hxf',()=>new THREE.SphereGeometry(.075,8,6)),mat(k===5?'#5E8A4A':fc[(i+k)%5],{rough:.85}),(rnd()-.5)*.3,(rnd()-.5)*.3,.05,false);}
   for(const k of [-1,1]){const lg=new THREE.Group();lg.position.set(2.95+k*1.05,2.2,.28);dg.add(lg);box(lg,.06,.4,.06,ink,0,0,-.18,.005);box(lg,.22,.32,.22,ink,0,-.1,0,.02);add(lg,new THREE.BoxGeometry(.16,.24,.16),new THREE.MeshBasicMaterial({color:new THREE.Color(2.1,1.7,1.1)}),0,.06,0,false);add(lg,new THREE.ConeGeometry(.17,.16,4),ink,0,.3,0).rotation.y=Math.PI/4;}
   // ivy trailing down from the balcony
   for(let i=0;i<10;i++){const z=-5+i*1.1,len=.6+rnd()*1.2;for(let k=0;k<7;k++)add(B,geo('ivy',()=>{const q=new THREE.SphereGeometry(.07,6,5);q.scale(1,1,.4);return q;}),mat(['#4E7A3A','#6F9A48','#5E8A4A'][k%3]),s*(W/2+.36),F-.05-k*len/7,z+(rnd()-.5)*.15,false);}}
  // the roof sign: a maison plaque in black lacquer and gold leaf, a fine-line flower cart over a wide-set wordmark, washed by two brass lamps
  {const y0=TOP+.5+2.6;const g=new THREE.Group();g.position.set(0,y0+.15,D/2-.25);B.add(g);const BOD="'Bodoni Moda','Fraunces',serif";
   const st=canvas(1200,640,(c,w,h)=>{const cx=w/2;c.clearRect(0,0,w,h);
    const plaque=(i)=>{c.beginPath();c.moveTo(i,h-i);c.lineTo(i,120+i*.4);c.quadraticCurveTo(cx,-40+i*1.6,w-i,120+i*.4);c.lineTo(w-i,h-i);c.closePath();};
    const lg=c.createLinearGradient(0,0,0,h);lg.addColorStop(0,'#211E22');lg.addColorStop(.55,'#141316');lg.addColorStop(1,'#0E0D10');c.fillStyle=lg;plaque(0);c.fill();
    c.strokeStyle=GOLD;c.lineWidth=6;plaque(16);c.stroke();c.lineWidth=2;plaque(30);c.stroke();
    for(const [x,y] of [[30,h-30],[w-30,h-30]]){c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle=GOLD;c.fillRect(-9,-9,18,18);c.restore();}
    // the emblem: a flower cart in profile, drawn in one fine gold line
    c.save();c.translate(cx+40,-28);c.scale(1.2,1.2);c.strokeStyle=GOLD;c.fillStyle=GOLD;c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
    const wx=62,wy=262;c.beginPath();c.arc(wx,wy,60,0,7);c.stroke();c.lineWidth=2;c.beginPath();c.arc(wx,wy,52,0,7);c.stroke();for(let i=0;i<14;i++){const a=i/14*Math.PI*2;c.beginPath();c.moveTo(wx+Math.cos(a)*9,wy+Math.sin(a)*9);c.lineTo(wx+Math.cos(a)*52,wy+Math.sin(a)*52);c.stroke();}c.beginPath();c.arc(wx,wy,8,0,7);c.fill();
    c.lineWidth=4;c.strokeRect(-118,168,236,52);c.lineWidth=2;for(const x of [-104,-30,44])c.strokeRect(x,178,60,32);
    c.lineWidth=3;for(const x of [-108,108]){c.beginPath();c.moveTo(x,168);c.lineTo(x,96);c.stroke();}
    c.lineWidth=4;c.beginPath();c.moveTo(-138,96);c.quadraticCurveTo(0,58,138,96);c.stroke();c.lineWidth=2;c.beginPath();for(let i=0;i<=8;i++){const x=-138+i*34.5;c.moveTo(x,96-Math.sin(i/8*Math.PI)*0);}c.stroke();
    for(let i=0;i<8;i++){const x0=-138+i*34.5;c.beginPath();c.arc(x0+17.25,96,17.25,0,Math.PI);c.stroke();c.beginPath();c.moveTo(x0+17.25,74+Math.abs(i-3.5)*1.5);c.lineTo(x0+17.25,113);c.stroke();}
    for(let i=0;i<7;i++){const x=-84+i*28,y=152-(i%2)*10;c.beginPath();for(let a=0;a<12;a+=.3){const r=a*.8;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r*.85);}c.stroke();c.beginPath();c.ellipse(x+12,y+10,7,3,.6,0,7);c.stroke();}
    c.lineWidth=4;c.beginPath();c.moveTo(-118,196);c.lineTo(-206,226);c.stroke();c.beginPath();c.moveTo(-206,226);c.lineTo(-222,220);c.stroke();c.beginPath();c.moveTo(-96,220);c.lineTo(-104,316);c.stroke();
    c.lineWidth=2;c.beginPath();c.moveTo(-230,324);c.lineTo(150,324);c.stroke();c.restore();
    // the wordmark
    c.fillStyle=GOLD;c.textAlign='center';c.textBaseline='alphabetic';c.font=`500 112px ${BOD}`;c.letterSpacing='34px';c.fillText('THE CART',cx+17,462);
    c.letterSpacing='0px';c.fillRect(cx-260,492,200,2);c.fillRect(cx+60,492,200,2);c.save();c.translate(cx,493);c.rotate(Math.PI/4);c.fillRect(-6,-6,12,12);c.restore();
    c.font=`italic 400 30px ${BOD}`;c.letterSpacing='8px';c.fillText('boutique  ·  cashier  ·  vip',cx+4,556);c.letterSpacing='0px';});
   add(g,new THREE.PlaneGeometry(6.2,3.3),new THREE.MeshStandardMaterial({map:st,emissive:'#FFD98A',emissiveMap:st,emissiveIntensity:.32,transparent:true,alphaTest:.4,side:DS,roughness:.28,metalness:.35}),0,1.65,0,false);
   for(const k of [-1,1])box(g,.08,.6,.08,ink,k*2.6,-.3,-.05,.005);box(g,6.0,.06,.14,gold,0,-.04,.02,.005);
   for(const k of [-1,1]){const l=new THREE.Group();l.position.set(k*2.0,-.02,.55);g.add(l);box(l,.05,.05,.5,brass,0,0,-.25,.005);const sh=add(l,new THREE.CylinderGeometry(.06,.12,.22,14,1,true),new THREE.MeshStandardMaterial({color:'#C9A24B',metalness:.8,roughness:.3,side:DS}),0,.12,.02,false);sh.rotation.x=-.5;add(l,new THREE.CircleGeometry(.1,14),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,2.1,1.6)}),0,.21,-.04,false).rotation.x=-Math.PI/2-.5;}}
 }
 // the boutique: glass vitrines of glowing gift boxes, a round table of hat boxes, a tall vase of blossom, a hanging brass sign
 {const glass=new THREE.MeshPhysicalMaterial({color:'#F2F8F8',transparent:true,opacity:.18,roughness:.03,side:DS,depthWrite:false});
  const vit=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;bq.add(g);box(g,1.4,.8,.6,mat('#F5E2DA',{rough:.6}),0,0,0,.04);box(g,1.46,.05,.66,gold,0,.8,0,.005);add(g,new THREE.BoxGeometry(1.36,.9,.56),glass,0,1.3,0,false);for(const a of [-1,1])for(const b2 of [-1,1])box(g,.03,.9,.03,gold,a*.68,.82,b2*.28,.003);box(g,1.46,.04,.66,gold,0,1.74,0,.005);
   for(let i=0;i<5;i++)box(g,.22,.16+(i%3)*.06,.2,['#F4B6C2','#1C1B1F','#BFE3EA','#F6D39A','#F7F3EA'][i],-.5+i*.25,.86,(i%2-.5)*.15,.02);add(g,new THREE.BoxGeometry(1.2,.02,.4),new THREE.MeshBasicMaterial({color:new THREE.Color(1.7,1.5,1.3)}),0,1.72,0,false);};
  vit(-11.2,-2.4,Math.PI/2);vit(-2.3,1.2,-Math.PI/2);
  {const g=new THREE.Group();g.position.set(-8.6,.09,3.4);bq.add(g);add(g,new THREE.CylinderGeometry(.7,.7,.06,28),mat('#F5E2DA'),0,.78,0);add(g,new THREE.CylinderGeometry(.1,.3,.78,14),gold,0,.39,0);
   for(let i=0;i<4;i++){const r=.24-i*.04,c=['#F4B6C2','#F7F3EA','#BFE3EA','#1C1B1F'][i];add(g,new THREE.CylinderGeometry(r,r,.2,20),mat(c,{rough:.6}),-.2,.91+i*.2,0);add(g,new THREE.CylinderGeometry(r+.01,r+.01,.04,20),gold,-.2,1.0+i*.2,0);}
   for(let i=0;i<3;i++)box(g,.24,.18,.24,['#E9A0AE','#F6D39A','#C9E3B3'][i],.3,.81+i*.18,.1-i*.05,.02);}
  {const g=new THREE.Group();g.position.set(-.9,.09,-1.4);bq.add(g);add(g,new THREE.CylinderGeometry(.18,.24,.9,16),mat('#DDE6EA',{rough:.05,transparent:true,opacity:.6}),0,.45,0);for(let i=0;i<26;i++)add(g,geo('bl2',()=>new THREE.SphereGeometry(.09,8,6)),mat(i%4?['#F7D6DC','#F4B6C2','#FFFFFF'][i%3]:'#6F9A48'),(rnd()-.5)*.8,1.1+rnd()*.9,(rnd()-.5)*.8,false);}
  {const g=new THREE.Group();g.position.set(-6,H0-1.0,3.2);bq.add(g);for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.01,.01,1.0,4),brass,k*.8,.5,0,false);const t=canvas(512,128,(c,w,h)=>{c.fillStyle='#1C1B1F';c.fillRect(0,0,w,h);c.strokeStyle=GOLD;c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle=GOLD;c.font=`italic 600 64px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.fillText('the offer',w/2,h/2+3);});
   const sm=new THREE.MeshStandardMaterial({map:t,side:DS,roughness:.3,metalness:.3});add(g,new THREE.PlaneGeometry(1.8,.45),sm,0,-.2,0,false);}}
 // the cashier: a wall of shopping bags on pegs, a ribbon and paper station, a pile of wrapped gifts, a bouquet
 {const g=new THREE.Group();g.position.set(W0/2-.4,.09,1.6);g.rotation.y=-Math.PI/2;cs.add(g);box(g,3.6,.06,.06,gold,0,2.8,0,.005);
  for(let i=0;i<7;i++){const bx=-1.5+i*.5,c=['#F4B6C2','#1C1B1F','#F7F3EA','#E9A0AE','#C9E3B3','#F6D39A','#1C1B1F'][i];box(g,.4,.5,.16,mat(c,{rough:.7}),bx,2.1,.1,.02);add(g,new THREE.TorusGeometry(.1,.012,6,14,Math.PI),gold,bx,2.6,.12,false);box(g,.3,.06,.01,mat('#D9B45A'),bx,2.35,.19,.002);}
  for(let i=0;i<6;i++)add(g,new THREE.CylinderGeometry(.08,.08,.12,14),mat(['#E86A9A','#C9A24B','#5E8A4A','#F4B6C2','#2E4A6A','#F7F3EA'][i]),-1.2+i*.3,1.4,.15).rotation.x=Math.PI/2;box(g,2.0,.04,.25,oak,-.45,1.3,.1,.01);
  for(let i=0;i<3;i++){const r=add(g,new THREE.CylinderGeometry(.09,.09,.9,14),mat(['#F4B6C2','#C9A27A','#BFE3EA'][i]),.9,.5+i*.2,.15-i*.0,false);r.rotation.z=Math.PI/2;}}
 for(let i=0;i<9;i++){const r=i%3,c2=Math.floor(i/3);const b2=box(cs,.42-c2*.08,.3,.42-c2*.08,['#F4B6C2','#1C1B1F','#F7F3EA','#BFE3EA','#E9A0AE','#F6D39A','#C9E3B3','#F4B6C2','#F7F3EA'][i],3.9+(r-1)*.46,.09+c2*.3,-.6+(r%2)*.1,.02);b2.rotation.y=(rnd()-.5)*.4;add(cs,geo('bow',()=>new THREE.TorusGeometry(.06,.025,6,10)),gold,3.9+(r-1)*.46,.42+c2*.3,-.6,false);}
 {const g=new THREE.Group();g.position.set(9.4,1.17,-1.4);cs.add(g);add(g,new THREE.CylinderGeometry(.1,.08,.32,12),mat('#DDE6EA',{rough:.05,transparent:true,opacity:.6}),0,.16,0);for(let i=0;i<14;i++)add(g,geo('bq',()=>new THREE.SphereGeometry(.08,8,6)),mat(['#F4A6B8','#F7F3EA','#E86A9A','#6F9A48'][i%4]),(rnd()-.5)*.4,.4+rnd()*.35,(rnd()-.5)*.4,false);}
 for(const z of [-3.0,2.6]){const g=new THREE.Group();g.position.set(W0/2-.33,2.6,z);g.rotation.y=-Math.PI/2;cs.add(g);box(g,.1,.16,.04,gold,0,-.08,0,.01);add(g,new THREE.CylinderGeometry(.09,.13,.18,16,1,true),new THREE.MeshStandardMaterial({color:'#F6E3B4',emissive:'#FFD9A0',emissiveIntensity:.8,side:DS}),0,.1,.2,false);}
 // the VIP lounge: a gallery wall, a drinks trolley, a gold mirror, gold balloons, a vase of roses
 {const fr=[[-9.8,3.1,.9,1.1],[-8.5,3.3,.7,.7],[-8.5,2.4,.7,.6],[-7.2,3.1,1.0,1.2],[-11.0,3.2,.6,.8]];fr.forEach(([x,y,w,h],i)=>framed(vp,x,y,BACK+.34,w,h,0,canvas(128,160,(c,w2,h2)=>{c.fillStyle=['#E9DCC2','#F4D6CE','#DDE6DA','#F6E3B4','#E7D6EA'][i];c.fillRect(0,0,w2,h2);c.fillStyle=['#8E9A4E','#C77E82','#5E8F7A','#C9A24B','#9B6BDE'][i];c.beginPath();c.ellipse(w2/2,h2*.55,30+i*4,40,0,0,7);c.fill();for(let k=0;k<6;k++){c.fillStyle='#F7F3EA';c.beginPath();c.arc(w2/2+(rnd()-.5)*50,h2*.4+rnd()*40,6,0,7);c.fill();}}),'#C9A24B'));
  const tr=new THREE.Group();tr.position.set(-7.2,.09,-.1);tr.rotation.y=-.5;vp.add(tr);for(const y of [.25,.75])box(tr,1.0,.04,.5,gold,0,y,0,.01);for(const a of [-1,1])for(const b2 of [-1,1])box(tr,.03,.78,.03,gold,a*.48,0,b2*.23,.003);for(const k of [-1,1])add(tr,new THREE.TorusGeometry(.1,.02,6,14),ink,k*.48,.1,.25,false);
  for(let i=0;i<5;i++){add(tr,new THREE.CylinderGeometry(.05,.06,.32,10),mat(['#2E4A3A','#F2D07E','#8E1E3A','#2E4A3A','#F7F3EA'][i],{rough:.3}),-.35+i*.17,.95,-.08);add(tr,new THREE.CylinderGeometry(.018,.018,.1,6),gold,-.35+i*.17,1.16,-.08);}for(let i=0;i<4;i++)add(tr,geo('coupe',()=>null),new THREE.MeshStandardMaterial({color:'#F6EAC2',transparent:true,opacity:.8}),-.3+i*.2,.83,.12,false);
  const mr=new THREE.Group();mr.position.set(-11.6,.09,2.6);mr.rotation.y=Math.PI/2;vp.add(mr);box(mr,1.1,2.4,.08,gold,0,0,0,.05);add(mr,new THREE.PlaneGeometry(.9,2.2),mat('#E6EEF0',{rough:.05,metalness:.7}),0,1.2,.045,false);
  const bl=new THREE.Group();bl.position.set(-7.1,0,-3.7);vp.add(bl);for(let i=0;i<7;i++){const a=i/7*Math.PI*2,h=2.6+(i%3)*.35;add(bl,geo('strg',()=>new THREE.CylinderGeometry(.004,.004,1,3)),mat('#C9A24B'),Math.sin(a)*.25,1.3+h/2-1.3,Math.cos(a)*.25,false).scale.y=h-1.3;const b=add(bl,geo('bal',()=>{const q=new THREE.SphereGeometry(.22,14,10);q.scale(1,1.15,1);return q;}),mat(['#D9B45A','#F7F3EA','#F4B6C2'][i%3],{metalness:i%3===0?.7:.1,rough:.25}),Math.sin(a)*.25,h,Math.cos(a)*.25,false);}A.balloons=bl;
  {const g=new THREE.Group();g.position.set(-11.2,.09,-1.8);vp.add(g);add(g,new THREE.CylinderGeometry(.22,.16,.8,16),mat('#F2EEE8'),0,.4,0);for(let i=0;i<22;i++)add(g,geo('rs2',()=>new THREE.SphereGeometry(.09,8,6)),mat(['#C9282E','#E86A9A','#F4A6B8','#6F9A48'][i%4]),(rnd()-.5)*.7,.95+rnd()*.6,(rnd()-.5)*.7,false);}}
 // the orders office: shelves of packed orders, a ribbon and sticker table, a cork board of order slips
 {const g=new THREE.Group();g.position.set(.9,.09,-2.2);g.rotation.y=Math.PI/2;od.add(g);box(g,2.6,2.6,.45,oakL,0,0,0,.02);for(let k=0;k<4;k++){box(g,2.5,.04,.42,'#8A6440',0,.2+k*.62,.02,.005);for(let i=0;i<5;i++)box(g,.36,.26+(i%2)*.1,.32,['#F4B6C2','#F7F3EA','#BFE3EA','#F6D39A','#E9A0AE'][(i+k)%5],-.96+i*.48,.24+k*.62,.03,.02);}}
 {const g=new THREE.Group();g.position.set(3.6,.09,2.2);od.add(g);box(g,1.8,.06,.9,oakL,0,.8,0,.02);for(const a of [-1,1])for(const b2 of [-1,1])box(g,.06,.8,.06,'#8A6440',a*.82,0,b2*.38,.005);for(let i=0;i<5;i++)add(g,new THREE.CylinderGeometry(.07,.07,.1,14),mat(['#E86A9A','#C9A24B','#5E8A4A','#F4B6C2','#F7F3EA'][i]),-.6+i*.25,.91,-.2).rotation.x=Math.PI/2;
  for(let i=0;i<4;i++)box(g,.3,.2,.26,['#F7F3EA','#F4B6C2','#BFE3EA','#F6D39A'][i],-.45+i*.33,.86,.2,.02);chair(od,3.6,.09,3.1,Math.PI,'#C9B48E',{type:'stool'});}
 {const g=new THREE.Group();g.position.set(9.8,1.0,BACK+.36);od.add(g);box(g,2.0,1.3,.06,'#C69A64',0,0,0,.02);for(let i=0;i<9;i++){const p=add(g,new THREE.PlaneGeometry(.3,.38),mat(['#F7F3EA','#FFF7D6','#F4D6DC'][i%3]),-.7+(i%3)*.7+(rnd()-.5)*.1,.3+Math.floor(i/3)*.38,.04,false);p.rotation.z=(rnd()-.5)*.2;add(g,new THREE.SphereGeometry(.025,6,5),mat('#C9282E'),p.position.x,p.position.y+.16,.05,false);}}
 /* ================= FOURTH CYCLE: the stock loft under the roof, a real shop inside, the roof made one with the facades ================= */
 {const y0=TOP+.5,mh=2.6,inset=1.3,LW=W-2*inset-.4;
  const plank=canvas(256,256,(c,w,h)=>{c.fillStyle='#EFE6D6';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle=`rgba(150,120,90,${.08+(y%64?0:.06)})`;c.fillRect(0,y,w,2);}for(let i=0;i<300;i++){c.fillStyle='rgba(140,110,80,.07)';c.fillRect(rnd()*w,rnd()*h,8,1);}});
  const lin=mat('#fff',{map:plank,rough:.8});
  // the roof's open front: cream stone frame like every floor below, a stone balustrade, flower boxes
  {const sl=Math.hypot(inset,mh),ang=Math.atan2(inset,mh);for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*(W/2+.3-inset/2),y0+mh/2,D/2+.12);g.rotation.z=s*ang;B.add(g);box(g,.36,sl+.1,.3,stone,0,-(sl+.1)/2,0,.03);}
   box(B,W-2*inset+.4,.3,.3,stone,0,y0+mh-.28,D/2+.12,.03);box(B,W+.7,.22,.36,cream,0,y0-.02,D/2+.14,.02);
   for(let x=-2.9;x<=W/2-1.8;x+=.34)add(B,geo('lbal',()=>{const q=new THREE.CylinderGeometry(.06,.075,.62,10);return q;}),stone,x,y0+.5,D/2-.05,false);box(B,16.1,.1,.24,stone,5.15,y0+.82,D/2-.05,.02);
   for(let i=0;i<8;i++){const x=-12+i*3.43;if(x<-3)continue;box(B,.9,.2,.24,'#B8643E',x,y0+.92,D/2-.05,.02);for(let k=0;k<7;k++)add(B,geo('pet',()=>null),mat(['#E86A9A','#F7F3EA','#9B6BDE','#F2C14E','#5E8A4A'][(i+k)%5],{rough:.85}),x+(rnd()-.5)*.8,y0+1.15+rnd()*.15,D/2-.05+(rnd()-.5)*.2,false);}}
  // the loft inside: lined slopes, a planked floor, a pale ceiling, a round window at the back, a glass panel over the foyer
  for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*(W/2+.3-inset/2)-s*.18,y0+mh/2,-.2);g.rotation.z=s*Math.atan2(inset,mh);B.add(g);const p=add(g,new THREE.PlaneGeometry(D+.3,Math.hypot(inset,mh)),lin,0,0,0,false);p.rotation.y=-s*Math.PI/2;}
  {const c=add(B,new THREE.PlaneGeometry(LW,D),lin,0,y0+mh-.03,-.2,false);c.rotation.x=Math.PI/2;add(B,rbox(17.8,.06,D-.3,.02),mat('#fff',{map:X.oak,rough:.55}),5.9,y0+.03,-.1,false);for(let z=BACK+.5;z<=D/2-.4;z+=.34)add(B,geo('lbal',()=>null),stone,-2.95,y0+.37,z,false);box(B,.24,.1,D-.8,stone,-2.95,y0+.69,-.05,.02);box(B,.34,.5,D,cream,-3.05,TOP,0,.02);
   const bk=add(B,new THREE.PlaneGeometry(W-1.2,mh),lin,0,y0+mh/2,BACK+.1,false);
   const gf=add(B,new THREE.PlaneGeometry(4.6,6.4),new THREE.MeshStandardMaterial({color:'#CFE6EE',roughness:.05,metalness:.3,emissive:'#BFE0F0',emissiveIntensity:.25}),0,y0+.07,1.2,false);gf.rotation.x=-Math.PI/2;for(let i=0;i<=3;i++)box(B,.06,.03,6.5,brass,-2.3+i*1.53,y0+.06,1.2,.005);for(let k=0;k<=4;k++)box(B,4.7,.03,.06,brass,0,y0+.06,-2.0+k*1.6,.005);
   cityWindow(B,0,y0+.4,BACK+.14,1.6,1.8,0,{arch:true,cols:3,rows:3,frame:'#F7F3EA',seed:41});for(const x of [-8,8])cityWindow(B,x,y0+.4,BACK+.14,1.2,1.7,0,{arch:true,cols:2,rows:3,frame:'#F7F3EA',seed:43+x});}
  // olive lit shelving of stock along the back (ref 16): hats, bags, boxed courses, notebooks
  const lf=new THREE.Group();lf.position.y=y0;B.add(lf);
  const shelf=(x,w)=>{const g=new THREE.Group();g.position.set(x,.06,BACK+.55);lf.add(g);const ol=mat(OLIVE,{rough:.5});box(g,w,2.2,.5,ol,0,0,0,.02);box(g,w-.1,2.1,.04,'#4A3326',0,.05,-.22,.005);
   for(let k=0;k<3;k++){box(g,w-.1,.04,.46,ol,0,.25+k*.7,0,.005);add(g,new THREE.BoxGeometry(w-.2,.015,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.7,1.2)}),0,.9+k*.7-.03,.21,false);
    for(let i=0;i<Math.floor(w/.55);i++){const xx=-w/2+.35+i*.55,t=(i*3+k+Math.round(x))%5;if(t===0){add(g,new THREE.CylinderGeometry(.2,.2,.03,16),mat('#B98A5E'),xx,.31+k*.7,0);add(g,new THREE.CylinderGeometry(.11,.12,.13,16),mat('#B98A5E'),xx,.38+k*.7,0);}
     else if(t===1)box(g,.36,.3,.12,['#C9B48E','#8E9A4E','#E9DCC2','#1C1B1F'][k%4],xx,.29+k*.7,0,.03);else if(t===2)box(g,.24,.32,.06,['#2E4A3A','#8E3B4A','#C9A24B','#F4B6C2'][(i+k)%4],xx,.29+k*.7,-.05,.01);else if(t===3){for(let j=0;j<3;j++)box(g,.3,.06,.22,['#F4B6C2','#F7F3EA','#BFE3EA'][j],xx,.29+k*.7+j*.065,0,.005);}else box(g,.32,.24,.26,['#F6D39A','#F4B6C2','#BFE3EA'][k%3],xx,.29+k*.7,0,.02);}}};
  [4.4,11.8].forEach(x=>shelf(x,3.2));
  // turned-wood rails of garments (ref 13), dress forms (ref 12), a styling table with fabric rolls, pendants, plants, rugs
  const rail=(x,z,ry,cols)=>{const g=new THREE.Group();g.position.set(x,.06,z);g.rotation.y=ry;lf.add(g);const wd=mat('#5E3A26',{rough:.4});for(const k of [-1,1]){add(g,new THREE.CylinderGeometry(.05,.07,1.6,10),wd,k*1.1,.8,0);add(g,new THREE.SphereGeometry(.08,10,8),wd,k*1.1,1.66,0);box(g,.5,.06,.4,wd,k*1.1,0,0,.02);}
   const bar=add(g,new THREE.CylinderGeometry(.025,.025,2.3,8),brass,0,1.5,0);bar.rotation.z=Math.PI/2;
   for(let i=0;i<9;i++)garment(g,-.95+i*.24,1.5,0,KINDS[i%6],cols[i%cols.length],PATS[(i+2)%6],Math.PI/2*.15);};
  rail(11.0,-.4,0,['#1C1B1F','#C9B48E','#7A1E3A','#E9DCC2']);
  for(const [x,z,c] of [[3.4,-.8,'#F4B6C2'],[4.4,2.6,'#F7F3EA'],[9.0,2.8,'#BFE3EA']]){const g=new THREE.Group();g.position.set(x,.06,z);lf.add(g);add(g,new THREE.CylinderGeometry(.02,.02,.9,6),brass,0,.45,0);add(g,new THREE.CylinderGeometry(.12,.2,.05,12),brass,0,.03,0);add(g,new THREE.CylinderGeometry(.16,.24,.7,14),mat(c,{rough:.9}),0,1.2,0);add(g,new THREE.SphereGeometry(.06,8,6),'#5E3A26'?mat('#5E3A26'):0,0,1.62,0);}
  {const g=new THREE.Group();g.position.set(7.4,.06,.6);lf.add(g);box(g,2.4,.06,1.0,mat('#fff',{map:woodTex('#C69A64',3,'sty'),rough:.5}),0,.86,0,.02);for(const a of [-1,1])for(const b2 of [-1,1])box(g,.07,.86,.07,'#5E3A26',a*1.1,0,b2*.42,.01);
   for(let i=0;i<4;i++){const r=add(g,new THREE.CylinderGeometry(.08,.08,.9,12),mat(['#F4B6C2','#E9DCC2','#9AB6CF','#C9A27A'][i]),-.8+i*.4,.99,.2,false);r.rotation.x=Math.PI/2;}box(g,.5,.02,.4,'#F7F3EA',.6,.9,-.2,.003);add(g,new THREE.TorusGeometry(.09,.02,6,14),mat('#9AA0A6',{metalness:.7}),.3,.92,-.25,false).rotation.x=Math.PI/2;}
  for(const x of [1.0,5.0,9.0,13.0]){add(lf,geo('lcord',()=>new THREE.CylinderGeometry(.008,.008,1,4)),mat('#1E1C1E'),x,mh-.45,.8,false).scale.y=.8;add(lf,geo('lglobe2',()=>new THREE.SphereGeometry(.16,14,10)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.1,1.8,1.4)}),x,mh-.95,.8,false);}
  rug(lf,12.6,.06,3.0,2.6,1.6,X.persian);rug(lf,9.4,.06,1.8,3.0,2.2,X.jute||X.persian);PL.pot(lf,3.0,.06,3.9,.26,.42,'basket');PL.monstera2(lf,3.0,.48,3.9,.9);PL.pot(lf,13.9,.06,-2.0,.26,.42,'terracotta');PL.fern(lf,13.9,.48,-2.0,.9);
  {const g=new THREE.Group();g.position.set(12.6,.06,3.0);lf.add(g);box(g,1.5,.4,.75,velR,0,.06,0,.12);box(g,1.5,.5,.2,velR,0,.4,-.3,.1);for(let i=0;i<2;i++)box(g,.4,.3,.1,mat('#F7F3EA',{rough:.9}),-.4+i*.8,.5,-.15,.06);}
  const lfl=new THREE.PointLight('#FFEBD6',1.4,14,1.3);lfl.position.set(6,1.8,.6);lf.add(lfl);
  // a spiral stair from the foyer landing up to the loft
  {const cx=2.3,cz=BACK+1.0,N=16,rise=(y0-F)/N;add(B,new THREE.CylinderGeometry(.06,.06,y0-F+.9,10),ink,cx,F+(y0-F+.9)/2,cz);for(let i=0;i<N;i++){const a=i*.42-1.2,g=new THREE.Group();g.position.set(cx,F+.09+(i+1)*rise,cz);g.rotation.y=a;B.add(g);box(g,.36,.05,.75,mat('#5E3A26'),0,0,.42,.01);add(g,geo('spb',()=>new THREE.CylinderGeometry(.012,.012,.85,5)),ink,0,.45,.78,false);}}
  A.loftY=y0;}
 // the boutique, made a real boutique (refs 11 to 14): dress rails, a shoe and bag wall, display tables of goods, dressed mannequins, mirrors, floral paper, a rose pouf
 {const fp=canvas(256,256,(c,w,h)=>{c.fillStyle='#F4DCD4';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){const x=rnd()*w,y=rnd()*h;c.fillStyle='rgba(110,150,110,.55)';c.beginPath();c.ellipse(x+8,y+6,8,3,.6,0,7);c.fill();for(let k=0;k<5;k++){c.fillStyle=['#E9A0AE','#D9707E','#F4C2CA'][i%3];c.beginPath();c.arc(x+Math.cos(k*1.26)*5,y+Math.sin(k*1.26)*5,4,0,7);c.fill();}}},{rep:[5,2]});
  add(bq,new THREE.PlaneGeometry(11.4,H0-2.0),mat('#fff',{map:fp,rough:.9}),-6,2.0+(H0-2.0)/2,BACK+.33,false);
  const rail=(x,z,ry,cols)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;bq.add(g);const wd=mat('#5E3A26',{rough:.4});for(const k of [-1,1]){add(g,new THREE.CylinderGeometry(.05,.07,1.7,10),wd,k*1.0,.85,0);add(g,new THREE.SphereGeometry(.08,10,8),wd,k*1.0,1.76,0);box(g,.5,.06,.4,wd,k*1.0,0,0,.02);}const bar=add(g,new THREE.CylinderGeometry(.025,.025,2.1,8),brass,0,1.6,0);bar.rotation.z=Math.PI/2;
   for(let i=0;i<8;i++)garment(g,-.85+i*.24,1.6,0,KINDS[(i+1)%6],cols[i%cols.length],PATS[i%6],Math.PI/2*.15);};
  rail(-5.6,BACK+1.0,0,['#F4B6C2','#C9A0C2','#E9D7B8','#9AB6CF','#F7F3EA']);rail(-1.4,BACK+1.0,0,['#E07A4E','#F6D39A','#1C1B1F','#E9A0AE']);
  {const g=new THREE.Group();g.position.set(-.5,.09,-2.0);g.rotation.y=-Math.PI/2;bq.add(g);box(g,2.6,2.6,.4,mat('#E9DCC2',{rough:.6}),0,0,0,.02);for(let k=0;k<5;k++){box(g,2.5,.04,.38,gold,0,.3+k*.5,.02,.004);for(let i=0;i<6;i++){const xx=-1.05+i*.42;if(k<2){box(g,.16,.08,.3,['#1C1B1F','#E9A0AE','#C9A27A','#F7F3EA'][(i+k)%4],xx-.05,.34+k*.5,.02,.02);box(g,.16,.1,.1,['#1C1B1F','#E9A0AE','#C9A27A','#F7F3EA'][(i+k)%4],xx+.05,.36+k*.5,-.08,.02);}else{box(g,.3,.24,.12,['#F4B6C2','#1C1B1F','#E9DCC2','#8E9A4E','#C9A24B'][(i+k)%5],xx,.34+k*.5,0,.04);add(g,new THREE.TorusGeometry(.07,.01,4,10,Math.PI),gold,xx,.58+k*.5,0,false);}}}}
  const tbl=(x,z)=>{const g=new THREE.Group();g.position.set(x,.09,z);bq.add(g);box(g,1.6,.06,.8,mat('#fff',{map:woodTex('#8A5A34',3,'dtab'),rough:.4}),0,.78,0,.02);for(const a of [-1,1])for(const b2 of [-1,1])box(g,.06,.78,.06,gold,a*.72,0,b2*.34,.005);
   for(let i=0;i<3;i++)for(let k=0;k<3+i%2;k++)box(g,.34,.06,.26,['#F7F3EA','#F4B6C2','#BFE3EA','#E9DCC2'][(i+k)%4],-.5+i*.5,.84+k*.065,-.15,.01);for(let i=0;i<2;i++){box(g,.26,.34,.06,['#2E4A3A','#8E3B4A'][i],.35+i*.3,.84,.2,.01);}add(g,new THREE.CylinderGeometry(.05,.06,.2,10),mat('#F2EEE8'),-.6,.94,.22);};
  tbl(-3.8,3.2);tbl(-8.0,1.4);
  const mann2=(x,z,ry,c,c2)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;bq.add(g);add(g,new THREE.CylinderGeometry(.2,.24,.05,16),brass,0,.03,0);add(g,new THREE.CylinderGeometry(.02,.02,.6,6),brass,0,.35,0);add(g,new THREE.CylinderGeometry(.12,.38,1.1,14),mat(c,{rough:.9}),0,1.2,0);add(g,new THREE.CylinderGeometry(.13,.15,.5,14),mat(c2,{rough:.9}),0,1.9,0);add(g,new THREE.SphereGeometry(.15,14,10),mat('#F0D2C8',{rough:.7}),0,2.3,0);add(g,new THREE.CylinderGeometry(.24,.24,.03,18),mat('#C9A27A'),0,2.42,0);add(g,new THREE.CylinderGeometry(.12,.13,.12,16),mat('#C9A27A'),0,2.5,0);};
  mann2(-9.6,-.4,.6,'#E9A0AE','#F7F3EA');mann2(-2.6,.2,-.5,'#2E4A6A','#E9DCC2');
  for(const z of [-3.6,.2]){const g=new THREE.Group();g.position.set(-11.65,.09,z);g.rotation.y=Math.PI/2;bq.add(g);box(g,.9,2.3,.08,gold,0,0,0,.04);add(g,new THREE.PlaneGeometry(.75,2.1),mat('#E6EEF0',{rough:.05,metalness:.7}),0,1.15,.045,false);}
  {const g=new THREE.Group();g.position.set(-6.6,.09,2.6);bq.add(g);add(g,new THREE.CylinderGeometry(.55,.5,.42,24),velR,0,.25,0);add(g,new THREE.CylinderGeometry(.18,.3,.5,16),velR,0,.65,0);add(g,new THREE.SphereGeometry(.1,10,8),gold,0,.95,0);}}
 // the cashier, a real cash wrap (refs 16, 19): a glass counter case, hats on stands, folded stacks, an umbrella stand, a lantern, framed posters
 {const glass=new THREE.MeshPhysicalMaterial({color:'#F2F8F8',transparent:true,opacity:.2,roughness:.03,side:DS,depthWrite:false});
  {const g=new THREE.Group();g.position.set(2.2,.09,-1.0);g.rotation.y=Math.PI/2;cs.add(g);box(g,1.8,.5,.7,oak,0,0,0,.03);add(g,new THREE.BoxGeometry(1.76,.5,.66),glass,0,.75,0,false);box(g,1.84,.05,.72,gold,0,1.0,0,.005);
   for(let i=0;i<6;i++){box(g,.18,.03,.14,['#C9A24B','#F7F3EA','#8E3B4A','#2E4A3A','#F4B6C2','#C9A24B'][i],-.7+i*.28,.52,(i%2-.5)*.2,.005);}add(g,new THREE.BoxGeometry(1.7,.015,.6),new THREE.MeshBasicMaterial({color:new THREE.Color(1.6,1.45,1.25)}),0,.98,0,false);}
  for(const [x,z,c] of [[11.0,3.6,'#B98A5E'],[11.0,4.4,'#1C1B1F']]){const g=new THREE.Group();g.position.set(x,.09,z);cs.add(g);add(g,new THREE.CylinderGeometry(.02,.02,1.5,6),brass,0,.75,0);add(g,new THREE.CylinderGeometry(.16,.18,.04,12),brass,0,.02,0);add(g,new THREE.CylinderGeometry(.22,.22,.03,16),mat(c),0,1.52,0);add(g,new THREE.CylinderGeometry(.12,.13,.14,16),mat(c),0,1.6,0);}
  {const g=new THREE.Group();g.position.set(1.0,.09,3.8);cs.add(g);add(g,new THREE.CylinderGeometry(.16,.16,.55,14,1,true),mat('#3A2A20',{side:DS}),0,.28,0);for(let i=0;i<3;i++){const u=add(g,new THREE.CylinderGeometry(.02,.02,.9,6),mat(['#2E4A3A','#8E3B4A','#1C1B1F'][i]),(i-1)*.06,.6,(i%2)*.05,false);u.rotation.z=(i-1)*.08;}}
  {const g=new THREE.Group();g.position.set(5.2,.09,3.0);cs.add(g);box(g,1.4,.06,.8,oak,0,.76,0,.02);for(const a of [-1,1])for(const b2 of [-1,1])box(g,.06,.76,.06,mat('#3A2A20'),a*.62,0,b2*.34,.01);for(let i=0;i<3;i++)for(let k=0;k<5;k++)box(g,.34,.055,.3,['#2E4A6A','#3E5A7A','#C9B48E'][i],-.42+i*.42,.82+k*.058,0,.01);}
  framed(cs,.4,3.0,BACK+.36,.8,1.0,0,canvas(128,160,(c,w,h)=>{c.fillStyle='#E9DCC2';c.fillRect(0,0,w,h);c.fillStyle='#1C1B1F';c.font=`700 18px ${SERIF}`;c.textAlign='center';c.fillText('THE CART',w/2,40);c.font=`italic 500 14px ${SERIF}`;c.fillText('& Co.',w/2,60);c.fillStyle='#C9A24B';c.beginPath();c.arc(w/2,105,26,0,7);c.fill();}),'#3A2A20');}
 /* ================= FIFTH CYCLE: the boutique carries on upstairs under the open roof; a smaller VIP lounge behind a panelled screen ================= */
 {const sl=new THREE.Group();vp.add(sl);const HV=TOP+.5+2.6-F,pnl=mat('#fff',{map:pan,rough:.45}),DX=-6.5;
  // the panelled screen with an arched doorway, a stained-glass fanlight and a VIP plaque
  box(sl,.18,3.6,3.05,pnl,DX,.09,-3.675,.02);box(sl,.18,3.6,3.05,pnl,DX,.09,.875,.02);box(sl,.18,1.2,1.5,pnl,DX,2.49,-1.4,.02);box(sl,.3,.14,7.9,gold,DX,3.69,-1.35,.01);
  box(sl,.34,3.74,.34,cream,DX,.09,2.55,.03);box(sl,.42,.16,.42,gold,DX,3.83,2.55,.02);
  const fan=new THREE.MeshBasicMaterial({map:canvas(256,128,(c,w,h)=>{c.fillStyle='#F6E7C8';c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle=['#F4A6B8','#9FD3A8','#F2C14E'][i%3];c.beginPath();c.moveTo(w/2,h);c.arc(w/2,h,h,Math.PI+i/9*Math.PI,Math.PI+(i+.82)/9*Math.PI);c.fill();}}),color:new THREE.Color(1.5,1.35,1.15),side:DS});
  for(const k of [-1,1]){const f=add(sl,new THREE.CircleGeometry(.68,24,0,Math.PI),fan,DX+k*.1,2.49,-1.4,false);f.rotation.y=Math.PI/2;const tr=add(sl,new THREE.TorusGeometry(.72,.045,6,24,Math.PI),gold,DX+k*.1,2.49,-1.4,false);tr.rotation.y=Math.PI/2;}
  {const p=add(sl,new THREE.PlaneGeometry(1.3,.26),mat('#fff',{map:lbl('VIP LOUNGE',{size:86,w:1024,h:200,space:14,border:GOLD}),rough:.3}),DX+.11,3.42,-1.4,false);p.rotation.y=Math.PI/2;}
  {const md=canvas(256,256,(c,w,h)=>{c.fillStyle=BLACKG;c.beginPath();c.arc(w/2,h/2,124,0,7);c.fill();c.strokeStyle=GOLD;c.lineWidth=8;c.beginPath();c.arc(w/2,h/2,110,0,7);c.stroke();c.fillStyle=GOLD;c.textAlign='center';c.textBaseline='middle';c.font=`italic 700 92px ${SERIF}`;c.fillText('VIP',w/2,h/2+6);});
   add(sl,new THREE.PlaneGeometry(.5,.5),new THREE.MeshStandardMaterial({map:md,transparent:true,alphaTest:.5,metalness:.3,roughness:.35}),DX,3.2,2.73,false);}
  // velvet rope across the doorway
  for(const z of [-2.15,-.65]){add(sl,new THREE.CylinderGeometry(.03,.03,.95,10),brass,DX+.45,.56,z);add(sl,new THREE.SphereGeometry(.06,10,8),brass,DX+.45,1.06,z);add(sl,new THREE.CylinderGeometry(.14,.16,.04,14),brass,DX+.45,.11,z);}
  {const r=add(sl,new THREE.TorusGeometry(.75,.03,6,18,Math.PI),mat('#8E1E3A',{rough:.9}),DX+.45,1.0,-1.4,false);r.rotation.set(0,Math.PI/2,Math.PI);r.scale.set(1,.3,1);}
  // a gold-framed mirror on the screen
  {const m=new THREE.Group();m.position.set(DX+.1,.09,.9);m.rotation.y=Math.PI/2;sl.add(m);box(m,1.0,2.5,.06,gold,0,0,0,.04);add(m,new THREE.PlaneGeometry(.84,2.3),mat('#E6EEF0',{rough:.05,metalness:.7}),0,1.25,.035,false);}
  // a tall shoe and bag wall up the back, pink glitter backs, lit shelves, a brass library ladder
  {const g=new THREE.Group();g.position.set(-4.7,.09,BACK+.55);sl.add(g);const lac=mat('#F3E3DA',{rough:.35}),SW=3.0,SH=4.4;
   const gl=canvas(256,256,(c,w,h)=>{c.fillStyle='#F2B6C2';c.fillRect(0,0,w,h);for(let i=0;i<1400;i++){c.fillStyle=['rgba(255,255,255,.7)','rgba(217,180,90,.6)','rgba(200,90,120,.35)'][i%3];c.fillRect(rnd()*w,rnd()*h,2,2);}},{rep:[2,4]});
   box(g,SW,SH,.06,lac,0,0,-.2,.02);add(g,new THREE.PlaneGeometry(SW-.16,SH-.2),mat('#fff',{map:gl,rough:.35,metalness:.25}),0,SH/2,-.165,false);
   box(g,SW+.3,.22,.56,lac,0,SH,0,.03);box(g,SW+.36,.05,.6,gold,0,SH+.22,0,.005);
   for(const k of [-1,1])box(g,.1,SH,.5,lac,k*(SW/2-.05),0,.02,.01);
   for(let k=0;k<8;k++){const y=.3+k*.52;box(g,SW-.2,.04,.4,lac,0,y,.05,.004);box(g,SW-.2,.03,.03,gold,0,y,.25,.002);add(g,new THREE.BoxGeometry(SW-.3,.012,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.75,1.4)}),0,y+.47,.2,false);
    for(let i=0;i<5;i++){const xx=-1.1+i*.55,t=(i+k)%3,col=['#1C1B1F','#E9A0AE','#C9A27A','#F7F3EA','#8E1E3A','#F2C14E'][(i*2+k)%6];
     if(t<2){for(const s2 of [-1,1]){box(g,.09,.07,.24,col,xx+s2*.07,y+.04,.08,.03);add(g,geo('heel',()=>new THREE.CylinderGeometry(.012,.008,.1,6)),mat(col),xx+s2*.07,y+.1,-.02,false);}}
     else{box(g,.28,.22,.1,col,xx,y+.04,.08,.04);add(g,geo('bagh',()=>new THREE.TorusGeometry(.08,.012,6,12,Math.PI)),gold,xx,y+.26,.08,false);}}}
   const rl=add(g,new THREE.CylinderGeometry(.02,.02,SW+.2,8),brass,0,SH-.25,.45,false);rl.rotation.z=Math.PI/2;
   const ld=new THREE.Group();ld.position.set(.6,0,.95);ld.rotation.x=-.2;g.add(ld);for(const k of [-1,1])add(ld,new THREE.CylinderGeometry(.022,.022,4.3,8),brass,k*.22,2.15,0);for(let i=0;i<11;i++){const r2=add(ld,geo('rung',()=>new THREE.CylinderGeometry(.015,.015,.44,6)),brass,0,.3+i*.37,0,false);r2.rotation.z=Math.PI/2;}}
  // two turned-wood rails of garments
  const rail=(x,z,ry,cols)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;sl.add(g);const wd=mat('#5E3A26',{rough:.4});for(const k of [-1,1]){add(g,new THREE.CylinderGeometry(.05,.07,1.7,10),wd,k*1.0,.85,0);add(g,new THREE.SphereGeometry(.08,10,8),wd,k*1.0,1.76,0);box(g,.5,.06,.4,wd,k*1.0,0,0,.02);}
   const bar=add(g,new THREE.CylinderGeometry(.025,.025,2.1,8),brass,0,1.6,0);bar.rotation.z=Math.PI/2;for(let i=0;i<8;i++)garment(g,-.85+i*.24,1.6,0,KINDS[(i+3)%6],cols[i%cols.length],PATS[(i+1)%6],Math.PI/2*.15);};
  rail(-1.7,-2.6,0,['#F4B6C2','#E9D7B8','#9AB6CF','#F6D39A','#C9A0C2']);rail(-4.6,-2.4,0,['#2E4A3A','#E9DCC2','#8E3B4A','#F7F3EA']);
  // a dressed mannequin and a dress form, a rose pouf, plants
  const man=(x,z,ry,c,c2)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;sl.add(g);add(g,new THREE.CylinderGeometry(.2,.24,.05,16),brass,0,.03,0);add(g,new THREE.CylinderGeometry(.02,.02,.6,6),brass,0,.35,0);add(g,dressGeo(),fabric(c,'plain'),0,.6,0).scale.set(1.5,1.5,1.5);add(g,new THREE.CylinderGeometry(.13,.15,.42,14),mat(c2,{rough:.9}),0,1.86,0);add(g,new THREE.SphereGeometry(.14,14,10),mat('#F0D2C8',{rough:.7}),0,2.24,0);add(g,new THREE.CylinderGeometry(.26,.26,.03,18),mat('#C9A27A'),0,2.36,0);add(g,new THREE.CylinderGeometry(.12,.13,.12,16),mat('#C9A27A'),0,2.43,0);};
  man(-5.6,.6,.5,'#E86A9A','#F7F3EA');man(-.8,1.2,-.6,'#2E4A3A','#E9DCC2');
  {const g=new THREE.Group();g.position.set(-1.6,.09,3.3);sl.add(g);add(g,new THREE.CylinderGeometry(.45,.42,.4,24),velR,0,.22,0);add(g,new THREE.SphereGeometry(.08,10,8),gold,0,.46,0);}
  PL.pot(sl,-.7,.09,4.5,.3,.5,'cream');PL.olive(sl,-.7,.55,4.5,2.6);PL.pot(sl,-6.0,.09,4.6,.26,.42,'basket');PL.fern(sl,-6.0,.5,4.6,1.0);
  // the high ceiling: a skylight in the roof and a tall glass-flower chandelier (ref 11)
  {const sk=add(sl,new THREE.PlaneGeometry(3.4,2.4),new THREE.MeshBasicMaterial({color:new THREE.Color(1.25,1.4,1.55)}),-3.4,HV-.06,.4,false);sk.rotation.x=Math.PI/2;for(let i=0;i<=4;i++)box(sl,.05,.05,2.5,brass,-5.1+i*.85,HV-.12,.4,.005);for(let k=0;k<=2;k++)box(sl,3.5,.05,.05,brass,-3.4,HV-.12,-.8+k*1.2,.005);}
  {const ch=new THREE.Group();ch.position.set(-3.3,HV-2.9,.9);sl.add(ch);A.salonCh=ch;add(ch,new THREE.CylinderGeometry(.012,.012,2.8,4),brass,0,1.4,0,false);
   const gm=c=>new THREE.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.9,roughness:.15,transparent:true,opacity:.92});const GM=[gm('#F4A6B8'),gm('#9FD3A8'),gm('#FFF3E2')];
   [[.95,0,16],[.7,-.38,12],[.45,-.74,8]].forEach(([r,y,n],t)=>{const ring=add(ch,new THREE.TorusGeometry(r,.025,6,32),brass,0,y,0,false);ring.rotation.x=Math.PI/2;
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2+t*.3,f=new THREE.Group();f.position.set(Math.cos(a)*r,y-.08,Math.sin(a)*r);ch.add(f);for(let k=0;k<5;k++){const pt=add(f,geo('cpet',()=>{const q=new THREE.SphereGeometry(.5,8,6);q.scale(.07,.02,.12);q.translate(0,0,.06);return q;}),GM[(i+t)%3],0,0,0,false);pt.rotation.set(.7,k*1.2566,0);}
     add(f,geo('cbulb',()=>new THREE.SphereGeometry(.035,8,6)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,2.0,1.4)}),0,.01,0,false);}
    for(let i=0;i<3;i++){const c=add(ch,new THREE.CylinderGeometry(.006,.006,.4,4),brass,Math.cos(i*2.09)*r*.5,y+.2,Math.sin(i*2.09)*r*.5,false);c.rotation.z=.3;}});
   add(ch,new THREE.SphereGeometry(.12,14,10),gm('#F4A6B8'),0,-1.0,0,false);}
  const sll=new THREE.PointLight('#FFE6D2',1.7,13,1.3);sll.position.set(-3.2,3.4,.8);sl.add(sll);}
 /* ===== the orders office screen: a big wall display, a sales dashboard with a live feed ===== */
 {const g=new THREE.Group();g.position.set(6.2,1.2,BACK+.42);g.scale.setScalar(.92);od.add(g);box(g,4.86,2.86,.07,'#141416',0,-.13,0,.03);box(g,.5,.05,.12,'#2A2A2E',0,-.18,.02,.01);
  const PX=4.6/1600,UI={ink:'#1A1F36',mute:'#697386',line:'#E3E8EE',acc:'#E86A9A',grn:'#1EA672',bg:'#F6F8FA'};
  const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();};
  const dash=canvas(1600,900,(c,w,h)=>{c.fillStyle=UI.bg;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,92);c.fillStyle=UI.line;c.fillRect(0,92,w,2);
   c.fillStyle=BLACKG;rr(c,36,22,48,48,12);c.fill();c.fillStyle=GOLD;c.fillRect(48,40,24,20);c.strokeStyle=GOLD;c.lineWidth=3;c.beginPath();c.arc(60,40,7,Math.PI,0);c.stroke();
   c.fillStyle=UI.ink;c.font=`italic 700 34px ${SERIF}`;c.fillText('The Cart',100,58);c.fillStyle=UI.mute;c.font='500 28px system-ui,sans-serif';c.fillText('/',262,58);c.fillStyle=UI.ink;c.font='600 30px system-ui,sans-serif';c.fillText('Orders, live',290,58);
   c.fillStyle='#E6F7EF';rr(c,500,30,104,36,18);c.fill();c.fillStyle=UI.grn;c.beginPath();c.arc(522,48,7,0,7);c.fill();c.font='600 22px system-ui,sans-serif';c.fillText('Live',538,56);
   c.fillStyle='#fff';c.strokeStyle=UI.line;c.lineWidth=2;rr(c,1240,26,320,42,21);c.fill();c.stroke();c.fillStyle=UI.ink;c.font='600 22px system-ui,sans-serif';c.textAlign='center';c.fillText('Cart open  ·  day 2 of 7',1400,55);c.textAlign='left';
   // the chart card: orders by hour across the cart, a spike at open and in the final hours
   c.fillStyle='#fff';rr(c,40,300,1040,570,16);c.fill();c.strokeStyle=UI.line;c.stroke();c.fillStyle=UI.ink;c.font='600 28px system-ui,sans-serif';c.fillText('Orders by hour',72,350);c.fillStyle=UI.mute;c.font='500 21px system-ui,sans-serif';c.fillText('across the 7-day cart',72,382);
   const X0=80,X1=1040,Y0=820,Y1=430;for(let i=0;i<=4;i++){c.fillStyle=UI.line;c.fillRect(X0,Y1+i*(Y0-Y1)/4,X1-X0,2);}
   const f=u=>.85*Math.exp(-Math.pow((u-.05)/.05,2))+.95*Math.exp(-Math.pow((u-.96)/.04,2))+.16+.05*Math.sin(u*60)+.04*Math.sin(u*23);
   const pts=[];for(let i=0;i<=140;i++){const u=i/140;pts.push([X0+u*(X1-X0),Y0-f(u)*(Y0-Y1)]);}
   const gr=c.createLinearGradient(0,Y1,0,Y0);gr.addColorStop(0,'rgba(232,106,154,.35)');gr.addColorStop(1,'rgba(232,106,154,0)');c.fillStyle=gr;c.beginPath();c.moveTo(X0,Y0);pts.forEach(p=>c.lineTo(p[0],p[1]));c.lineTo(X1,Y0);c.fill();
   c.strokeStyle=UI.acc;c.lineWidth=5;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
   const nx=X0+.3*(X1-X0);c.strokeStyle=UI.ink;c.setLineDash([8,8]);c.lineWidth=2;c.beginPath();c.moveTo(nx,Y1-10);c.lineTo(nx,Y0);c.stroke();c.setLineDash([]);c.fillStyle=UI.ink;rr(c,nx-38,Y1-50,76,34,8);c.fill();c.fillStyle='#fff';c.font='600 20px system-ui,sans-serif';c.textAlign='center';c.fillText('now',nx,Y1-27);
   c.fillStyle=UI.mute;c.font='500 20px system-ui,sans-serif';['Cart opens','Day 3','Day 4','Day 5','Day 6','Final hours'].forEach((t,i)=>c.fillText(t,X0+i/5*(X1-X0),Y0+36));c.textAlign='left';
   // the feed card frame (rows scroll on a separate texture)
   c.fillStyle='#fff';rr(c,1110,120,450,750,16);c.fill();c.strokeStyle=UI.line;c.stroke();c.fillStyle=UI.ink;c.font='600 28px system-ui,sans-serif';c.fillText('Latest orders',1140,168);c.fillStyle=UI.line;c.fillRect(1110,190,450,2);});
  add(g,new THREE.PlaneGeometry(4.6,2.6),new THREE.MeshBasicMaterial({map:dash,toneMapped:false,color:new THREE.Color(.94,.94,.94)}),0,1.3,.04,false);
  const feed=canvas(420,1360,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const IT=[['Pay in full','the full course',UI.grn,'Paid'],['VIP upgrade','added in the live room',GOLD,'Paid'],['Payment plan','part 1 of 3',UI.acc,'Paid'],['Pay in full','the full course',UI.grn,'Paid'],['VIP upgrade','added at checkout',GOLD,'Paid'],['Payment plan','part 1 of 3',UI.acc,'Paid'],['Pay in full','the full course',UI.grn,'Paid'],['Payment plan','part 2 of 3',UI.acc,'Paid']];
   IT.forEach((it,i)=>{const y=i*170;c.fillStyle=UI.line;c.fillRect(16,y+168,w-32,2);c.fillStyle=it[2];c.beginPath();c.arc(48,y+62,22,0,7);c.fill();c.fillStyle='#fff';c.font='700 22px system-ui,sans-serif';c.textAlign='center';c.fillText(it[0][0],48,y+70);c.textAlign='left';
    c.fillStyle=UI.ink;c.font='600 26px system-ui,sans-serif';c.fillText(it[0],86,y+58);c.fillStyle=UI.mute;c.font='500 21px system-ui,sans-serif';c.fillText(it[1],86,y+90);c.fillText(['just now','1 min ago','3 min ago','4 min ago','6 min ago','8 min ago','9 min ago','12 min ago'][i],86,y+122);
    c.fillStyle='#E6F7EF';rr(c,w-112,y+40,84,34,17);c.fill();c.fillStyle=UI.grn;c.font='600 20px system-ui,sans-serif';c.fillText(it[3],w-96,y+64);});},{rep:[1,.5]});
  add(g,new THREE.PlaneGeometry(440*PX,660*PX),new THREE.MeshBasicMaterial({map:feed,toneMapped:false,color:new THREE.Color(.94,.94,.94)}),(1335-800)*PX,1.3+(450-530)*PX,.045,false);A.ticker=feed;
  // the three counts above the chart tick up while the cart is open
  const kc=document.createElement('canvas');kc.width=1040;kc.height=170;const kt=new THREE.CanvasTexture(kc);kt.colorSpace=THREE.SRGBColorSpace;
  A.drawKpi=k=>{const c=kc.getContext('2d');c.clearRect(0,0,1040,170);c.fillStyle=UI.bg;c.fillRect(0,0,1040,170);[['Orders',UI.grn,41,3],['VIP upgrades',GOLD,9,7],['Payment plans',UI.acc,14,5]].forEach(([l,col,b0,ev],i)=>{const x=i*350;c.fillStyle='#fff';rr(c,x,10,330,150,16);c.fill();c.strokeStyle=UI.line;c.lineWidth=2;c.stroke();c.fillStyle=col;c.fillRect(x+24,34,10,10);c.fillStyle=UI.mute;c.font='600 22px system-ui,sans-serif';c.fillText(l,x+44,45);c.fillStyle=UI.ink;c.font='700 64px system-ui,sans-serif';c.fillText(String(b0+Math.floor(k/ev)),x+24,126);
    c.strokeStyle=col;c.lineWidth=4;c.beginPath();for(let j=0;j<=12;j++){const xx=x+190+j*10,yy=120-j*4-6*Math.sin(j*1.3+i);j?c.lineTo(xx,yy):c.moveTo(xx,yy);}c.stroke();});kt.needsUpdate=true;};A.drawKpi(0);A.kpi=kt;kt.userData.live=1;
  add(g,new THREE.PlaneGeometry(1040*PX,170*PX),new THREE.MeshBasicMaterial({map:kt,toneMapped:false,color:new THREE.Color(.94,.94,.94)}),(560-800)*PX,1.3+(450-195)*PX,.045,false);
  add(g,new THREE.PlaneGeometry(4.6,.9),new THREE.MeshBasicMaterial({color:new THREE.Color(1,1,1),transparent:true,opacity:.06}),0,-.6,.3,false).rotation.x=-Math.PI/2;}
 detailPlants(B);
 A.spots={
  ines:{x:-9.0,y:.09,z:-1.55,ry:0,room:'boutique',shot:'table'},
  gus:{x:-.9,y:.09,z:3.2,ry:0,room:'foyer',shot:'front'},
  pip:{x:-13.2,y:.09,z:2.2,ry:1.2,room:'boutique',shot:'front'},
  clem:{x:5.6,y:TOP+.56,z:-3.6,ry:Math.PI,room:'loft',shot:'board'},
  wren:{x:10.0,y:.09,z:-2.6,ry:0,room:'cashier',seat:.86,shot:'table'},
  remy:{x:8.0,y:.09,z:-.6,ry:Math.PI,room:'cashier',shot:'board'},
  dash:{x:12.4,y:.09,z:-.5,ry:Math.PI,room:'cashier',shot:'board'},
  you:{x:-10.2,y:F+.09,z:3.0,ry:Math.PI*.9,room:'vip',shot:'front'},
  suki:{x:-4.4,y:F+.09,z:-1.2,ry:Math.PI*.8,room:'salon',shot:'board'},
  bodhi:{x:-11.4,y:F+.09,z:1.6,ry:Math.PI/2,room:'vip',seat:.55,shot:'side'},
  noor:{x:8.0,y:F+.09,z:-.9,ry:Math.PI,room:'orders',seat:.6,shot:'desk'},
  otis:{x:7.4,y:TOP+.56,z:1.5,ry:Math.PI,room:'loft',shot:'table'}};
 return A;}

export function stepShop(A,t){if(A.salonCh)A.salonCh.rotation.y=Math.sin(t*.2)*.1;if(A.kpi){const k=Math.floor(t/2.5);if(k!==A.kpiK){A.kpiK=k;A.drawKpi(k);}}if(A.fchand)A.fchand.rotation.y=Math.sin(t*.25)*.12;if(A.balloons)A.balloons.children.forEach((b,i)=>{b.position.y+=Math.sin(t*1.2+i)*.0015;});if(A.chand)A.chand.rotation.y=Math.sin(t*.3)*.15;if(A.ticker){A.ticker.offset.y=(t*.03)%1;}}
