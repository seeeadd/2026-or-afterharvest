// The Offer workshop: where the offer gets made, wrapped, fitted and priced. Open at the front like a dollhouse.
// Ground: the bench room (jeweller's benches, the walnut master bench, the curved C-bench, the window bench) and the bonus
// studio (the gift-wrap cabinet wall, the pigeonhole wall, the wrapping island, the gingham nook).
// Upstairs, under a sawtooth glass roof: the atelier (dress forms on a lit shelf, the thread wall, sewing machines, the brass
// spool divider, dresses on ribbons) and the sample room (tile drawers and sample boards for the price tiers, the swatch board,
// the ribbed oval desk, the tiger chair corner). Outside: warm red brick, black shopfront windows, gold lettering.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {P,rnd,canvas,woodTex,plasterTex,mat,crystalMat,geo,rbox,add,box} from './kit.js';
import * as PL from './plants.js';
import {tx,screenMat,chair,rug,pendant,track,BLACK,SCR} from './building.js';
import {cityWindow,bookStack,cup,laptop,lamp,framed,photo,hangingPlant,officeChair,macbook,ipad,wallPlane,BOOKC} from './planning_in.js';

export const W=26,D=11,F=4.4,BACK=-D/2,TOP=2*F;
const FONT="'Hanken Grotesk',system-ui,sans-serif";const V=(x,y,z)=>new THREE.Vector3(x,y,z);const DS=THREE.DoubleSide;
export const ROOMS={
 bench:{name:'Bench room',floor:0,x0:-13,x1:0,blurb:'Where your offer gets made, piece by piece.'},
 wrap:{name:'Bonus studio',floor:0,x0:0,x1:13,blurb:'Every bonus, wrapped and labelled.'},
 atelier:{name:'Atelier',floor:1,x0:-13,x1:0,blurb:'Your offer, fitted to the people who buy it.'},
 samples:{name:'Sample room',floor:1,x0:0,x1:13,blurb:'Every package and price, laid out to compare.'}};

/* ---------- views, finishes ---------- */
function gardenView(seed=1){let s=seed*911;const r=()=>((s=(s*9301+49297)%233280)/233280);return canvas(512,640,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#A9CFEA');g.addColorStop(.45,'#E3EFE4');g.addColorStop(1,'#CFE0B8');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<40;i++){c.fillStyle=`rgba(${80+r()*50|0},${120+r()*50|0},${70+r()*30|0},.8)`;c.beginPath();c.arc(r()*w,h*.15+r()*h*.3,30+r()*40,0,7);c.fill();}
 c.fillStyle='#B8A48A';c.fillRect(0,h*.45,w,h*.25);for(let i=0;i<900;i++){c.fillStyle=['#4E7A3C','#5E8A3A','#3E6B34','#6F9C42'][i%4];c.beginPath();c.ellipse(r()*w,h*.42+r()*h*.32,6,4,r()*3,0,7);c.fill();}
 for(let i=0;i<60;i++){c.fillStyle=['#C79BD8','#F4B6C2','#F2C14E','#FFFFFF'][i%4];c.beginPath();c.arc(r()*w,h*.74+r()*h*.22,3+r()*3,0,7);c.fill();}
 c.fillStyle='#7FA552';c.fillRect(0,h*.88,w,h*.12);});}
function warmInside(){return canvas(256,320,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#FFE7C2');g.addColorStop(1,'#E8B878');c.fillStyle=g;c.fillRect(0,0,w,h);for(let k=0;k<4;k++){c.fillStyle='rgba(120,80,40,.35)';c.fillRect(10,60+k*60,w-20,6);for(let i=0;i<14;i++){c.fillStyle=['#C77E82','#3C9AA8','#F2C14E','#8A9068','#6E6079'][(i+k)%5];c.fillRect(14+i*16,30+k*60,10,30);}}});}
const planks=(base='#E6D2B0')=>canvas(256,256,(c,w,h)=>{for(let y=0;y<h;y+=32){c.fillStyle=`hsl(34,${38+((y*7)%10)}%,${76+((y*3)%8)}%)`;c.fillRect(0,y,w,31);c.fillStyle='rgba(120,80,40,.25)';c.fillRect(0,y+31,w,1);for(let i=0;i<5;i++){c.fillStyle='rgba(120,80,40,.15)';c.beginPath();c.ellipse((y*13+i*61)%w,y+16,6,2,0,0,7);c.fill();}}},{rep:[4,2]});
const brickOut=()=>canvas(256,256,(c,w,h)=>{c.fillStyle='#D8C8B4';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=((y/16)%2)*16;x<w+32;x+=32){c.fillStyle=['#B0603F','#A4573A','#BC6B48','#9E5236','#C27852','#B86444'][((x*7+y*3)/16|0)%6];c.fillRect(x+1,y+1,30,14);}},{rep:[8,4]});
const leafPaper=()=>canvas(256,256,(c,w,h)=>{c.fillStyle='#B9C8D4';c.fillRect(0,0,w,h);for(let i=0;i<22;i++){const x=(i*53)%w,y=(i*91)%h;c.save();c.translate(x,y);c.rotate(i);c.fillStyle=['#C9973E','#B07E2E','#D9AE5A'][i%3];c.beginPath();for(let k=0;k<5;k++){const a=k/5*Math.PI*2;c.ellipse(Math.cos(a)*10,Math.sin(a)*10,12,6,a,0,7);}c.fill();c.restore();c.fillStyle='#D98A3A';c.beginPath();c.arc(x+20,y+18,6,0,7);c.fill();}},{rep:[4,2]});
const gingham=()=>canvas(64,64,(c,w,h)=>{c.fillStyle='#FFFFFF';c.fillRect(0,0,w,h);c.fillStyle='rgba(30,30,30,.5)';for(let i=0;i<4;i++){c.fillRect(i*16,0,8,h);c.fillRect(0,i*16,w,8);}},{rep:[18,10]});
const bwMural=()=>canvas(512,256,(c,w,h)=>{c.fillStyle='#9A9A96';c.fillRect(0,0,w,h);for(let i=0;i<22;i++){c.fillStyle=`rgb(${60+((i*37)%120)},${60+((i*37)%120)},${58+((i*37)%120)})`;c.beginPath();c.ellipse((i*61)%w,40+((i*97)%(h-60)),18+(i%3)*8,30+(i%4)*10,0,0,7);c.fill();}for(let i=0;i<8;i++){c.fillStyle='rgba(240,240,235,.5)';c.fillRect(i*66,h*.55,30,h*.45);}});

/* ---------- props for this island ---------- */
const handle=(i)=>['#2E7FD0','#3CB4A8','#E86A6A','#F2C14E','#9B6BDE','#3E5A4A'][i%6];
function pliersRack(p,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const wd=mat('#fff',{map:woodTex('#D9B48A',2,'prack'),rough:.5});box(g,.5,.04,.12,wd,0,0,0,.01);for(const k of [-1,1])box(g,.04,.2,.12,wd,k*.23,0,0,.005);box(g,.46,.02,.02,wd,0,.17,.03,.003);
 for(let i=0;i<8;i++){const pl=new THREE.Group();pl.position.set(-.19+i*.054,.04,0);g.add(pl);for(const k of [-1,1]){const h=add(pl,geo('plh',()=>new THREE.CylinderGeometry(.008,.01,.16,6)),mat(handle(i)),k*.008,.08,0,false);h.rotation.z=k*.06;}add(pl,geo('plm',()=>new THREE.ConeGeometry(.01,.06,6)),mat('#BFC3C7',{metalness:.8,rough:.3}),0,.19,0,false);}return g;}
function burrStand(p,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);box(g,.36,.06,.22,mat('#fff',{map:woodTex('#D9A65A',2,'burr')}),0,0,0,.01);for(let i=0;i<40;i++){const bx=-.16+(i%10)*.035,bz=-.08+Math.floor(i/10)*.05;add(g,geo('bur',()=>new THREE.CylinderGeometry(.003,.003,.07,4)),mat('#BFC3C7',{metalness:.8}),bx,.09,bz,false);if(i%3===0)add(g,geo('burh',()=>new THREE.CylinderGeometry(.012,.012,.012,8)),mat(['#8A6A4A','#C9483E','#E9E1D3','#3C9AA8'][i%4]),bx,.125,bz,false);}return g;}
function pinTower(p,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);for(let k=0;k<4;k++){const r=.15-k*.03;add(g,new THREE.CylinderGeometry(r,r,.06,24),mat('#C8C0E0',{rough:.5}),0,.03+k*.06,0);const n=Math.round(r*90);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;add(g,geo('pin',()=>new THREE.CylinderGeometry(.002,.002,.09,3)),mat('#9AA0A8',{metalness:.8}),Math.cos(a)*(r-.015),.08+k*.06,Math.sin(a)*(r-.015),false);}}return g;}
function anvil(p,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const m=mat('#4A4448',{metalness:.6,rough:.45});box(g,.1,.06,.08,'#8E2A2E',0,0,0,.01);box(g,.06,.05,.05,m,0,.06,0,.005);box(g,.16,.04,.07,m,0,.11,0,.008);add(g,geo('horn',()=>new THREE.ConeGeometry(.03,.1,8)),m,-.12,.13,0,false).rotation.z=Math.PI/2;return g;}
function springLamp(p,x,y,z,ry=0,col='#F4F4F2'){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const m=mat(col,{rough:.35});box(g,.08,.1,.08,m,0,0,0,.01);
 const a1=box(g,.035,.75,.035,m,0,.1,0,.008);a1.rotation.z=.35;const a2=box(g,.035,.7,.035,m,-.26,.78,0,.008);a2.rotation.z=-1.3;add(g,geo('spring',()=>new THREE.CylinderGeometry(.012,.012,.6,6)),mat('#BFC3C7',{metalness:.7}),-.08,.4,.03,false).rotation.z=.35;
 const hd=new THREE.Group();hd.position.set(.42,.86,0);g.add(hd);add(hd,new RoundedBoxGeometry(.34,.06,.12,2,.02),m,0,0,0);add(hd,new THREE.BoxGeometry(.3,.01,.09),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,2.2,2.1)}),0,-.03,0,false);const l=new THREE.PointLight('#FFF6E8',.8,2.2,1.6);l.position.set(0,-.2,0);hd.add(l);return g;}
function bottle(p,x,y,z,liq='#F2E84A'){add(p,geo('btl',()=>new THREE.CylinderGeometry(.03,.035,.12,12)),new THREE.MeshPhysicalMaterial({color:'#F2F4F4',transparent:true,opacity:.6,roughness:.1}),x,y+.06,z);add(p,geo('btll',()=>new THREE.CylinderGeometry(.028,.032,.07,12)),mat(liq,{rough:.2}),x,y+.035,z,false);add(p,geo('btlt',()=>new THREE.ConeGeometry(.012,.07,8)),mat('#F2F4F4'),x,y+.155,z,false);}
function dome(p,x,y,z){add(p,geo('dbase',()=>new THREE.CylinderGeometry(.14,.14,.02,20)),mat('#1E1C1E'),x,y+.01,z);add(p,geo('dglass',()=>{const q=new THREE.SphereGeometry(.14,20,12,0,Math.PI*2,0,Math.PI/2);q.scale(1.3,.7,1);return q;}),new THREE.MeshPhysicalMaterial({color:'#EAF4F6',transparent:true,opacity:.3,roughness:.03,side:DS}),x,y+.02,z,false);box(p,.12,.003,.03,'#D9DCE0',x,y+.025,z,.001);}
function scallopTop(w,d){const s=new THREE.Shape();const r=.32;s.moveTo(-w/2,-d/2);s.lineTo(w/2,-d/2);s.lineTo(w/2,d/2);s.lineTo(r,d/2);s.absarc(0,d/2,r,0,Math.PI,true);s.lineTo(-w/2,d/2);s.closePath();return s;}
function jBench(p,x,z,ry,{tools=true,micro=false,seed=0}={}){const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;p.add(g);const oak=mat('#fff',{map:woodTex('#E2C79E',3,'jbench'),rough:.45});const blue=mat('#A9CBD6',{rough:.5});
 const tg=new THREE.ExtrudeGeometry(scallopTop(2.3,.85),{depth:.05,bevelEnabled:false,curveSegments:20});tg.rotateX(Math.PI/2);add(g,tg,oak,0,1.0,0);const eg=new THREE.ExtrudeGeometry(scallopTop(2.32,.87),{depth:.035,bevelEnabled:false,curveSegments:20});eg.rotateX(Math.PI/2);add(g,eg,blue,0,.95,0);
 for(const k of [-1,1]){box(g,.55,.95,.8,oak,k*.86,0,-.02,.01);for(let i=0;i<4;i++)box(g,.5,.18,.02,'#D6BC94',k*.86,.1+i*.2,.39,.004);}
 const ct=add(g,geo('catch',()=>{const q=new THREE.SphereGeometry(.4,16,8,0,Math.PI*2,Math.PI/2,Math.PI/3);q.scale(1,.35,1);return q;}),mat('#B58A5E',{rough:.9,side:DS}),0,.82,.2,false);
 box(g,.08,.03,.18,'#8A6448',0,.96,.5,.005);
 if(tools){pliersRack(g,.55,1.0,-.28);burrStand(g,-.7,1.0,.05);anvil(g,.2,1.0,.18,.4);bottle(g,.85,1.0,.12);bottle(g,.95,1.0,.05,'#F7F7F2');dome(g,-.45,1.0,-.2);pinTower(g,-.85,1.0,-.25);
  const block=box(g,.42,.025,.28,'#C9BBA6',.25,1.0,-.05,.004);block.rotation.y=.2;const fl=add(g,geo('file',()=>new THREE.CylinderGeometry(.006,.006,.22,5)),mat('#9AA0A8'),.3,1.04,-.05,false);fl.rotation.z=Math.PI/2;
  for(let i=0;i<6;i++){const f=add(g,geo('fileH',()=>new THREE.CylinderGeometry(.015,.012,.09,8)),mat('#8A6448'),-.15+i*.03,1.06,-.33,false);}}
 if(micro){const m=new THREE.Group();m.position.set(.1,1.0,-.2);g.add(m);box(m,.22,.04,.22,'#1E1C1E',0,0,0,.01);box(m,.05,.5,.05,'#1E1C1E',0,.04,-.08,.01);const arm=box(m,.05,.05,.32,'#1E1C1E',0,.5,.06,.01);
  add(m,new RoundedBoxGeometry(.16,.18,.2,3,.05),mat('#F4F4F2',{rough:.3}),0,.42,.18);for(const k of [-1,1]){const e=add(m,geo('eyep',()=>new THREE.CylinderGeometry(.025,.025,.12,12)),mat('#262119'),k*.04,.55,.24,false);e.rotation.x=-.6;}}
 springLamp(g,-1.05,1.0,-.35,.3);return g;}
// a person-height sewing machine on a white table, with a foot pedal
function sewing(p,x,z,ry){const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;p.add(g);const wht=mat('#F4F2EE',{rough:.4});box(g,1.1,.04,.55,wht,0,.78,0,.01);for(const a of [-1,1])for(const b of [-1,1])box(g,.04,.78,.04,'#E6E4E0',a*.5,0,b*.24,.005);
 const m=new THREE.Group();m.position.set(0,.82,0);g.add(m);add(m,new RoundedBoxGeometry(.6,.16,.2,3,.04),wht,0,.08,0);add(m,new RoundedBoxGeometry(.14,.32,.18,3,.04),wht,.23,.3,0);add(m,new RoundedBoxGeometry(.5,.12,.16,3,.04),wht,.02,.5,0);add(m,new RoundedBoxGeometry(.1,.2,.14,3,.03),wht,-.22,.36,0);
 add(m,new THREE.CylinderGeometry(.06,.06,.04,16),mat('#D9DCE0',{metalness:.6}),.3,.48,.08,false).rotation.x=Math.PI/2;add(m,geo('spool',()=>new THREE.CylinderGeometry(.025,.025,.06,10)),mat('#C9483E'),.1,.6,0);box(m,.16,.02,.04,'#C9483E',.0,.3,.1,.004);
 box(g,.3,.03,.22,'#262119',.1,0,.4,.01);return g;}
function dressForm(p,x,y,z,s=1,col='#EFE6D6',lines=true,top=null){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 const torso=add(g,geo('torso',()=>{const pts=[[0,0],[.13,0],[.16,.05],[.12,.2],[.1,.3],[.13,.42],[.15,.5],[.12,.58],[.06,.62],[.04,.66],[0,.66]].map(([a,b])=>new THREE.Vector2(a,b));const q=new THREE.LatheGeometry(pts,24);q.scale(1,1,.72);return q;}),mat(col,{rough:.9}),0,.95,0);
 if(lines){add(g,geo('tline',()=>new THREE.TorusGeometry(.105,.004,4,24)),mat('#1E1C1E'),0,1.25,0,false).rotation.x=Math.PI/2;add(g,geo('tline2',()=>new THREE.TorusGeometry(.138,.004,4,24)),mat('#1E1C1E'),0,1.42,0,false).rotation.x=Math.PI/2;box(g,.004,.6,.004,'#1E1C1E',0,.98,.115,.001);}
 if(top)add(g,geo('bust2',()=>{const pts=[[.128,0],[.13,.08],[.15,.2],[.155,.28],[0,.28]].map(([a,b])=>new THREE.Vector2(a,b));const q=new THREE.LatheGeometry(pts,24);q.scale(1.02,1,.75);return q;}),mat(top,{rough:.35,metalness:.25}),0,1.2,0);
 add(g,geo('fcap',()=>new THREE.CylinderGeometry(.03,.03,.04,10)),mat('#C9A86A',{metalness:.6}),0,1.63,0);add(g,geo('fpole',()=>new THREE.CylinderGeometry(.015,.015,.95,8)),mat('#C9A86A',{metalness:.6}),0,.48,0);
 for(let i=0;i<3;i++){const l=add(g,geo('fleg',()=>new THREE.CylinderGeometry(.012,.012,.32,6)),mat('#C9A86A',{metalness:.6}),Math.cos(i*2.1)*.12,.06,Math.sin(i*2.1)*.12,false);l.rotation.set(Math.sin(i*2.1)*1.1,0,-Math.cos(i*2.1)*1.1);}return g;}
function giftBox(p,x,y,z,w,h,d,paper,ribbon='#C9282E',label=null){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=(rnd()-.5)*.4;p.add(g);add(g,new THREE.BoxGeometry(w,h,d),mat('#fff',{map:paper,rough:.6}),0,h/2,0);box(g,w+.004,h+.004,.03,ribbon,0,0,0,.002);box(g,.03,h+.004,d+.004,ribbon,0,0,0,.002);
 for(const k of [-1,1]){const lp=add(g,geo('bow',()=>new THREE.TorusGeometry(.04,.012,6,12)),mat(ribbon),k*.04,h+.02,0,false);lp.rotation.set(Math.PI/2,0,k*.5);lp.scale.set(1,1.6,1);}
 if(label){const t=canvas(128,64,(c,w2,h2)=>{c.fillStyle='#F7F3EA';c.fillRect(0,0,w2,h2);c.fillStyle='#262119';c.font=`700 22px Georgia,serif`;c.textAlign='center';c.fillText(label,w2/2,40);});const tg=add(g,new THREE.PlaneGeometry(.16,.08),mat('#fff',{map:t}),w*.2,h+.005,d*.2,false);tg.rotation.set(-Math.PI/2,0,.3);}return g;}
const papers=[];function paper(i){if(papers[i])return papers[i];const P2=[['#F4B6C2','#FFFFFF','dots'],['#C9282E','#FFFFFF','plaid'],['#3C6E58','#F2C14E','plaid'],['#F7F3EA','#C77E82','flower'],['#2E4A7A','#F2C14E','dots'],['#D9A441','#F7F3EA','stripe'],['#9EE0C8','#FFFFFF','stripe'],['#F7F3EA','#9AA88A','flower']][i%8];
 return papers[i]=canvas(128,128,(c,w,h)=>{c.fillStyle=P2[0];c.fillRect(0,0,w,h);c.fillStyle=P2[1];if(P2[2]==='dots'){for(let y=8;y<h;y+=16)for(let x=((y/16)%2)*8+4;x<w;x+=16){c.beginPath();c.arc(x,y,3,0,7);c.fill();}}else if(P2[2]==='stripe'){for(let x=0;x<w;x+=16)c.fillRect(x,0,7,h);}else if(P2[2]==='plaid'){c.globalAlpha=.5;for(let i=0;i<w;i+=24){c.fillRect(i,0,6,h);c.fillRect(0,i,w,6);}c.globalAlpha=1;}else{for(let i=0;i<14;i++){const x=(i*37)%w,y=(i*53)%h;for(let k=0;k<5;k++){c.beginPath();c.arc(x+Math.cos(k*1.26)*5,y+Math.sin(k*1.26)*5,4,0,7);c.fill();}}}});}
function spoolCone(p,x,y,z,col,s=1){add(p,geo('cone2',()=>new THREE.CylinderGeometry(.06,.085,.2,14)),mat(col,{rough:.85}),x,y+.1*s,z).scale.setScalar(s);add(p,geo('conec',()=>new THREE.CylinderGeometry(.03,.03,.04,10)),mat('#F2994A'),x,y+.21*s,z,false);}

export function buildOffer(B){const X=tx();const A={screens:[],holo:[]};const ink=mat('#1E1C1E',{rough:.4,metalness:.3}),cream=mat('#F6EFE3',{rough:.6}),gold=mat('#C9973E',{rough:.3,metalness:.7});
 /* ===== shell ===== */
 box(B,W+1.3,.28,D+1.3,'#C9B79C',0,-.78,0,.08);box(B,W+.7,.5,D+.7,'#D6C8B4',0,-.5,0,.16);
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.concrete,rough:.8}),-6.5,.04,0,false);add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.herring,bump:.12,rough:.5}),6.5,.04,0,false);
 box(B,W,.42,D,'#E6DCCB',0,F-.42,0,.05);box(B,W,.5,.18,'#DDD1BE',0,F-.46,D/2-.05,.05);
 const washed=canvas(256,256,(c,w,h)=>{for(let x=0;x<w;x+=32){c.fillStyle=`hsl(36,${12+(x%5)}%,${86+((x*3)%6)}%)`;c.fillRect(x,0,31,h);c.fillStyle='rgba(120,100,80,.2)';c.fillRect(x+31,0,1,h);for(let i=0;i<6;i++){c.fillStyle='rgba(150,120,90,.18)';c.fillRect(x+4+(i*7)%22,(i*53+x)%h,2,30);}}},{rep:[4,4]});
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:washed,rough:.7}),-6.5,F+.04,0,false);add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.terrazzo,rough:.4}),6.5,F+.04,0,false);
 const shell=mat('#F1EBE0',{map:plasterTex('#F1EBE0'),bump:.05});box(B,W,TOP,.3,shell,0,0,BACK+.15,.04);box(B,.3,TOP,D,shell,-W/2+.15,0,0,.04);box(B,.3,TOP,D,shell,W/2-.15,0,0,.04);
 box(B,.22,F-.42,D-1.6,'#F1EBE0',0,.08,-.8,.03);box(B,.22,TOP-F-.1,D-1.6,'#F1EBE0',0,F+.08,-.8,.03);
 // outside: warm red brick, cream stone trims, a rusticated base, corner quoins
 const outer=mat('#fff',{map:brickOut(),bump:.2,rough:.85});box(B,.16,TOP+.3,D+.4,outer,-W/2-.06,0,0,.04);box(B,.16,TOP+.3,D+.4,outer,W/2+.06,0,0,.04);box(B,W+.4,TOP+.3,.16,outer,0,0,BACK-.06,.04);
 for(const x of [-W/2-.2,W/2+.2]){box(B,.3,.9,D+.7,'#E3D6C1',x,0,0,.04);for(const y of [F-.3,TOP])box(B,.4,.3,D+.9,cream,x,y,0,.04);}box(B,W+.7,.9,.3,'#E3D6C1',0,0,BACK-.2,.04);for(const y of [F-.3,TOP])box(B,W+.9,.3,.4,cream,0,y,BACK-.2,.04);
 for(const x of [-W/2-.15,W/2+.15])for(let k=0;k<11;k++)box(B,.36,.36,.36,'#EDE3D1',x,.9+k*.72,BACK-.05+(k%2)*.06,.03);
 // black steel shopfront windows on both sides, warm and full of shelves from outside, with gold lettering on a black fascia
 for(const side of [-1,1])for(const z of [-2.6,1.6]){const x=side*(W/2+.15);cityWindow(B,x,.55,z,2.6,2.9,side<0?-Math.PI/2:Math.PI/2,{cols:4,rows:3,shaft:false,view:warmInside()});}
 for(const side of [-1,1])for(const z of [-2.6,1.6]){const x=side*(W/2+.15);cityWindow(B,x,F+.5,z,2.2,2.6,side<0?-Math.PI/2:Math.PI/2,{arch:true,cols:3,rows:3,shaft:false,view:warmInside()});}
 {const fs=canvas(1024,96,(c,w,h)=>{c.fillStyle='#1E1C1E';c.fillRect(0,0,w,h);c.fillStyle='#D9AE5A';c.font=`700 58px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('THE OFFER WORKSHOP',w/2,h/2+4);});
  for(const side of [-1,1]){const m=add(B,new THREE.PlaneGeometry(D-.6,.6),mat('#fff',{map:fs,rough:.4}),side*(W/2+.36),3.85,0,false);m.rotation.y=side*Math.PI/2;}
  const st=canvas(256,256,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#F7F3EA':'#2E4A7A';c.fillRect(i*w/8,0,w/8+1,h*.75);c.beginPath();c.arc(i*w/8+w/16,h*.75,w/16,0,Math.PI);c.fill();}});
  for(const side of [-1,1])for(const z of [-2.6,1.6]){const a=add(B,new THREE.PlaneGeometry(2.9,.9),new THREE.MeshStandardMaterial({map:st,transparent:true,alphaTest:.5,side:DS,roughness:.8}),side*(W/2+.65),3.35,z,false);a.rotation.order='YXZ';a.rotation.y=side*Math.PI/2;a.rotation.x=-.75;}}
 // a hanging bracket sign at the front corner: a gold-cut gem
 {const g=new THREE.Group();g.position.set(-W/2-.4,F+2.6,D/2-.2);B.add(g);box(g,1.2,.05,.05,ink,-.55,0,0,.01);const sc=add(g,new THREE.TorusGeometry(.12,.015,6,16,Math.PI),ink,-.2,-.05,0,false);
  box(g,.02,.3,.02,ink,-.85,-.3,0,.003);box(g,.02,.3,.02,ink,-.25,-.3,0,.003);box(g,.8,.8,.06,'#1E1C1E',-.55,-1.25,0,.02);const gm=add(g,new THREE.OctahedronGeometry(.28,0),crystalMat('#F4B6C2'),-.55,-.85,.06,false);gm.scale.set(1,1.3,.4);}
 // the sawtooth roof: five teeth of slate slopes and glass north lights, so the upstairs rooms are full of daylight
 {const n=6,tw=W/n,h=1.7,R=new THREE.Group();R.position.y=TOP;B.add(R);const glass=new THREE.MeshPhysicalMaterial({color:'#DCEEF6',transparent:true,opacity:.25,roughness:.05,side:DS,depthWrite:false});const slate=mat('#5E6875',{rough:.55,metalness:.15});
  for(let i=0;i<n;i++){const x0=-W/2+i*tw,L=Math.hypot(tw,h);const sl=add(R,new THREE.BoxGeometry(L,.1,D+.6),slate,x0+tw/2,h/2,0,false);sl.rotation.z=Math.atan2(h,tw);sl.castShadow=true;
   add(R,new THREE.PlaneGeometry(D+.4,h),glass,x0+tw,h/2,0,false).rotation.y=Math.PI/2;box(R,.1,h,.1,ink,x0+tw,0,D/2+.25,.01);box(R,.1,h,.1,ink,x0+tw,0,BACK-.25,.01);for(let k=1;k<5;k++)box(R,.05,h,.05,ink,x0+tw,0,BACK+k*D/5,.005);
   const tri=new THREE.Shape();tri.moveTo(0,0);tri.lineTo(tw,0);tri.lineTo(tw,h);tri.closePath();add(R,new THREE.ShapeGeometry(tri),mat('#fff',{map:brickOut(),side:DS}),x0,0,BACK-.06,false);}
  box(R,W+.8,.22,.5,cream,0,0,D/2+.1,.04);}
 const H0=F-.42,H1=TOP-F;

 /* ================= BENCH ROOM ================= */
 const bn=new THREE.Group();B.add(bn);
 wallPlane(bn,12.6,H0-.1,-6.6,.09,BACK+.31,0,planks());wallPlane(bn,D-.4,H0-.1,-W/2+.31,.09,0,Math.PI/2,planks());
 // three jeweller's benches along the back wall, the last with a microscope; pegboards and a long jar shelf above
 [[-11.2,0],[-8.4,1],[-5.6,2]].forEach(([x,i])=>jBench(bn,x,-4.7,0,{micro:i===2,seed:i}));
 {const pg=canvas(256,128,(c,w,h)=>{c.fillStyle='#F4EEE2';c.fillRect(0,0,w,h);for(let y=6;y<h;y+=12)for(let x=6;x<w;x+=12){c.fillStyle='rgba(0,0,0,.2)';c.beginPath();c.arc(x,y,1.6,0,7);c.fill();}});
  for(const x of [-11.2,-8.4,-5.6]){add(bn,new THREE.PlaneGeometry(2.2,1.1),mat('#fff',{map:pg,rough:.8}),x,2.15,BACK+.33,false);for(let i=0;i<9;i++){const t=i%3;if(t===0){const h=add(bn,geo('hammer',()=>new THREE.CylinderGeometry(.012,.012,.3,6)),mat('#B98A5E'),x-.9+i*.22,2.2,BACK+.38,false);box(bn,.12,.05,.05,'#4A4448',x-.9+i*.22,2.33,BACK+.38,.01);}else if(t===1){for(const k of [-1,1]){const pl=add(bn,geo('plh',()=>new THREE.CylinderGeometry(.008,.01,.16,6)),mat(handle(i)),x-.9+i*.22+k*.012,2.15,BACK+.38,false);pl.rotation.z=k*.08;}}else add(bn,geo('saw',()=>new THREE.TorusGeometry(.09,.01,4,4,Math.PI)),mat('#262119'),x-.9+i*.22,2.3,BACK+.38,false);}}
  const sw=mat('#fff',{map:woodTex('#C9A16B',2,'jshelf'),rough:.5});box(bn,10.4,.05,.3,sw,-7.2,3.0,BACK+.45,.01);for(let i=0;i<34;i++){const x=-12.2+i*.3;add(bn,geo('jar',()=>new THREE.CylinderGeometry(.06,.06,.14,12)),new THREE.MeshPhysicalMaterial({color:'#EEF4F4',transparent:true,opacity:.5,roughness:.05}),x,3.12,BACK+.45);add(bn,geo('jarl',()=>new THREE.CylinderGeometry(.063,.063,.03,12)),mat(['#C9973E','#262119','#F7F3EA','#C77E82'][i%4]),x,3.205,BACK+.45,false);
   if(i%2)add(bn,geo('jarc',()=>new THREE.CylinderGeometry(.05,.05,.08,10)),mat(['#C9483E','#3CB4A8','#F2C14E','#9B6BDE','#E9E1D3'][i%5],{rough:.4}),x,3.09,BACK+.45,false);}}
 // YOUR BENCH: the walnut master bench with brass rails, a curved steel apron, claw feet, a brass lamp and an orbit of tool trays
 {const g=new THREE.Group();g.position.set(-7.2,.09,-1.0);bn.add(g);const wal=mat('#fff',{map:woodTex('#5A3424',4,'mbench'),rough:.3}),brass=mat('#C9973E',{metalness:.75,rough:.25}),steel=mat('#BFC3C7',{metalness:.7,rough:.3});
  add(g,new RoundedBoxGeometry(2.6,.8,1.0,3,.08),wal,0,.5,0);for(const x of [-1.1,1.1])for(const z of [-.4,.4]){const cl=add(g,geo('claw',()=>{const q=new THREE.SphereGeometry(.1,12,10);q.scale(1.1,.7,1.3);return q;}),brass,x,.07,z);for(let k=0;k<3;k++)add(g,geo('toe',()=>new THREE.SphereGeometry(.04,8,6)),brass,x+(k-1)*.05,.04,z+.1,false);}
  const tg=new THREE.ExtrudeGeometry(scallopTop(2.9,1.2),{depth:.05,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20});tg.rotateX(Math.PI/2);add(g,tg,wal,0,.96,.0);
  const ap=add(g,geo('apron',()=>new THREE.TorusGeometry(.42,.06,8,24,Math.PI)),steel,0,.92,.6,false);ap.rotation.x=Math.PI/2;ap.rotation.z=Math.PI;
  for(const k of [-1,1]){const r=add(g,geo('rail',()=>new THREE.TorusGeometry(.5,.02,6,20,Math.PI)),brass,k*1.48,.75,0,false);r.rotation.y=Math.PI/2;}
  const lp=new THREE.Group();lp.position.set(.9,.96,-.4);g.add(lp);add(lp,new THREE.CylinderGeometry(.07,.09,.04,14),brass,0,.02,0);const st=box(lp,.03,.6,.03,brass,0,0,0,.005);add(lp,geo('banker',()=>new THREE.CylinderGeometry(.12,.12,.35,16,1,true,0,Math.PI)),new THREE.MeshStandardMaterial({color:'#C9973E',metalness:.7,roughness:.25,side:DS}),0,.62,0,false).rotation.set(0,0,Math.PI/2);const ll=new THREE.PointLight('#FFE2B0',1.0,2.6,1.6);ll.position.set(0,.55,.15);lp.add(ll);
  for(let k=0;k<3;k++){const tr=add(g,new THREE.CylinderGeometry(.22-k*.04,.22-k*.04,.02,24),brass,-1.0,1.3+k*.3,-.3,false);add(g,new THREE.CylinderGeometry(.006,.006,.3,6),brass,-1.0,1.15+k*.3,-.3,false);for(let i=0;i<5;i++)add(g,geo('gemS',()=>new THREE.OctahedronGeometry(.025,0)),crystalMat(['#F4B6C2','#BFE3EA','#F6D39A'][i%3]),-1.0+Math.cos(i*1.26)*(.14-k*.03),1.33+k*.3,-.3+Math.sin(i*1.26)*(.14-k*.03),false);}
  // on the bench: the offer being made, a ring box, a loupe, a notebook, a tiny gold model of the 3 days
  const rb=new THREE.Group();rb.position.set(-.2,.98,.15);g.add(rb);add(rb,new RoundedBoxGeometry(.16,.1,.14,3,.03),mat('#C77E82',{rough:.9}),0,.05,0);const lid=add(rb,new RoundedBoxGeometry(.16,.1,.02,3,.01),mat('#C77E82',{rough:.9}),0,.14,-.07);lid.rotation.x=-.5;add(rb,geo('ring',()=>new THREE.TorusGeometry(.03,.008,8,20)),gold,0,.12,0,false);add(rb,new THREE.OctahedronGeometry(.018,0),crystalMat('#FFFFFF'),0,.16,0,false);
  const nb=new THREE.Group();nb.position.set(.35,.985,.2);nb.rotation.y=-.3;g.add(nb);for(const k of [-1,1]){const pg=box(nb,.18,.012,.26,'#FFFFFF',k*.09,0,0,.002);pg.rotation.z=k*-.06;}
  const lu=add(g,geo('loupe',()=>new THREE.CylinderGeometry(.03,.04,.05,14)),mat('#262119'),.6,1.0,.25);for(let i=0;i<3;i++)box(g,.08,.04+i*.04,.08,gold,-.55+i*.12,.98,.25,.005);}
 chair(bn,-7.2,.09,-2.0,0,'#5A3424',{type:'velvet'});
 // the curved C-bench on steel legs with a drawer tower, tools all round it
 {const g=new THREE.Group();g.position.set(-3.0,.09,1.2);g.rotation.y=-.3;bn.add(g);const ply=mat('#fff',{map:woodTex('#E2C79E',3,'cply'),rough:.45});const s=new THREE.Shape();s.absarc(0,0,1.5,-.4,Math.PI+.4,false);s.absarc(0,0,.9,Math.PI+.4,-.4,true);s.closePath();
  const tg=new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false,curveSegments:32});tg.rotateX(Math.PI/2);add(g,tg,ply,0,1.0,0);const s2=new THREE.Shape();s2.absarc(0,0,1.62,.3,Math.PI-.3,false);s2.absarc(0,0,1.5,Math.PI-.3,.3,true);s2.closePath();const rg=new THREE.ExtrudeGeometry(s2,{depth:.08,bevelEnabled:false,curveSegments:24});rg.rotateX(Math.PI/2);add(g,rg,ply,0,1.08,0);
  for(const a of [Math.PI+.2,Math.PI/2])add(g,geo('sleg',()=>new THREE.CylinderGeometry(.05,.05,.95,12)),mat('#C9CCD0',{metalness:.7,rough:.25}),Math.cos(a)*1.2,.47,Math.sin(a)*1.2);
  const tw=new THREE.Group();tw.position.set(Math.cos(-.2)*1.2,0,Math.sin(-.2)*1.2);g.add(tw);box(tw,.4,.98,.5,ply,0,0,0,.02);for(let i=0;i<6;i++)box(tw,.36,.12,.02,'#D6BC94',0,.1+i*.15,.26,.003);
  for(let i=0;i<10;i++){const a=i/9*(Math.PI)+.0;const t=add(g,geo('ctool',()=>new THREE.CylinderGeometry(.012,.012,.2,6)),mat(['#B98A5E','#262119','#C9483E'][i%3]),Math.cos(a)*1.56,1.18,Math.sin(a)*1.56,false);}
  springLamp(g,-1.3,1.0,-.2,-.6,'#C9CCD0');bottle(g,1.1,1.0,.6,'#F7F7F2');bottle(g,.5,1.0,1.25,'#F2C14E');burrStand(g,-.6,1.0,1.2);
  for(const a of [Math.PI*.3,Math.PI*.7])officeChair(bn,-3.0+Math.cos(a-.3)*.55,.09,1.2+Math.sin(a-.3)*.55,a-.3+Math.PI,'#262119');}
 // the window bench on the left wall: a garden view, a vice, a pot of pens, a white tool caddy, a shallow clay tray
 cityWindow(bn,-W/2+.32,.95,1.6,2.8,2.4,Math.PI/2,{cols:3,rows:2,view:gardenView(3)});
 {const g=new THREE.Group();g.position.set(-12.2,.09,1.6);g.rotation.y=Math.PI/2;bn.add(g);const wb=mat('#fff',{map:woodTex('#7A5236',3,'wbench'),rough:.45});box(g,2.8,.07,.75,wb,0,.92,0,.02);for(const x of [-1.3,1.3])box(g,.08,.92,.65,wb,x,0,0,.01);
  const vc=new THREE.Group();vc.position.set(.9,.99,.32);g.add(vc);box(vc,.16,.12,.14,'#2E6FD0',0,0,0,.02);box(vc,.04,.04,.25,'#BFC3C7',0,.06,.18,.005);box(vc,.2,.02,.02,'#BFC3C7',0,.06,.3,.003);
  const tr=add(g,geo('ctray',()=>{const q=new THREE.CylinderGeometry(.28,.22,.06,24);return q;}),mat('#B06A4A',{rough:.7}),-.6,1.0,.1);for(let i=0;i<5;i++)box(g,.14,.18,.08,['#F7F3EA','#E9E1D3'][i%2],-1.15+(i%2)*.15,.99,-.25+Math.floor(i/2)*.0,.01);
  PL.pot(g,0,.99,-.25,.07,.12,'terracotta');for(let i=0;i<8;i++){const pn=add(g,geo('pen2',()=>new THREE.CylinderGeometry(.006,.006,.2,5)),mat(['#C9483E','#2E6FD0','#F2C14E','#262119'][i%4]),(rnd()-.5)*.06,1.17,-.25+(rnd()-.5)*.06,false);pn.rotation.z=(rnd()-.5)*.4;}
  springLamp(g,1.25,.99,-.3,-2.4,'#262119');}
 for(const x of [-11.2,-8.4,-5.6])chair(bn,x,.09,-3.75,Math.PI,'#E2C79E',{type:'stool'});
 PL.pot(bn,-12.3,.09,4.6,.34,.5,'terracotta');PL.monstera2(bn,-12.3,.55,4.6,1.0);PL.pot(bn,-.8,.09,-4.5,.3,.5,'cream');PL.fiddle(bn,-.8,.55,-4.5,2.0);hangingPlant(bn,-9.8,H0,2.2,.8);
 for(const x of [-10.5,-6.5,-3.0]){add(bn,geo('pcord',()=>new THREE.CylinderGeometry(.006,.006,1,4)),mat(BLACK),x,H0-.4,0,false).scale.y=.8;add(bn,geo('enamel',()=>new THREE.ConeGeometry(.3,.22,24,1,true)),new THREE.MeshStandardMaterial({color:'#2E4A5E',side:DS,roughness:.4}),x,H0-.9,0);const l=new THREE.PointLight('#FFE6C4',1.0,5,1.5);l.position.set(x,H0-1.1,0);bn.add(l);}
 const bnl=new THREE.PointLight('#FFF1DC',1.4,10,1.4);bnl.position.set(-7,3.0,0);bn.add(bnl);

 /* ================= BONUS STUDIO ================= */
 const wr=new THREE.Group();B.add(wr);
 wallPlane(wr,12.6,H0-.1,6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#F8F5EF';c.fillRect(0,0,w,h);}));
 // the gift-wrap cabinet wall: upper doors lifted on struts, a pegboard bay of wire baskets, a bay of paper rolls on dowels,
 // a ribbon rod over the counter, a drawer pulled out with wooden dividers, labelled cane baskets below
 {const g=new THREE.Group();g.position.set(4.3,.09,BACK+.62);wr.add(g);const wht=mat('#FBFAF7',{rough:.45}),knob=mat('#C9A86A',{metalness:.6,rough:.3});
  box(g,6.4,.88,.62,wht,0,0,0,.02);box(g,6.5,.05,.66,wht,0,.88,0,.01);box(g,6.4,1.6,.4,wht,0,2.3,-.1,.02);
  for(let i=0;i<6;i++){box(g,1.0,.16,.02,'#F1EDE6',-2.7+i*1.08,.7,.32,.004);add(g,geo('gknob',()=>new THREE.CylinderGeometry(.015,.015,.08,8)),new THREE.MeshPhysicalMaterial({color:'#E8F2F4',transparent:true,opacity:.6}),-2.7+i*1.08,.78,.35,false).rotation.z=Math.PI/2;}
  const dr=new THREE.Group();dr.position.set(-2.16,.7,.55);g.add(dr);box(dr,1.0,.16,.6,wht,0,0,0,.01);box(dr,.96,.01,.56,'#A0714F',0,.03,0,.002);for(let i=0;i<4;i++)box(dr,.01,.12,.56,'#A0714F',-.36+i*.24,.04,0,.002);box(dr,.96,.12,.01,'#A0714F',0,.04,.0,.002);for(let i=0;i<6;i++)box(dr,.08,.03,.05,['#C9483E','#F2C14E','#3C9AA8','#E9E1D3','#7DB047','#C79BD8'][i],-.4+i*.16,.06,(i%2?.15:-.15),.003);
  const cane=canvas(64,64,(c,w,h)=>{c.fillStyle='#E9D2A8';c.fillRect(0,0,w,h);c.fillStyle='rgba(120,80,40,.6)';for(let y=4;y<h;y+=8)for(let x=4;x<w;x+=8){c.beginPath();c.arc(x,y,2.4,0,7);c.fill();}},{rep:[2,2]});
  for(let i=0;i<4;i++){const bk=new THREE.Group();bk.position.set(.55+i*.72,.12,.22);g.add(bk);box(bk,.62,.4,.36,'#8A5A34',0,0,0,.01);add(bk,new THREE.PlaneGeometry(.54,.32),mat('#fff',{map:cane,rough:1}),0,.2,.185,false);const lt=canvas(96,40,(c,w,h)=>{c.fillStyle='#F7F3EA';c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`600 14px ${FONT}`;c.textAlign='center';c.fillText(['TISSUE','RIBBON','TAGS','BOXES'][i],w/2,26);});add(bk,new THREE.PlaneGeometry(.18,.07),mat('#fff',{map:lt}),0,.3,.19,false);}
  // the open bays
  box(g,6.2,1.5,.02,'#F4F1EA',0,1.25,-.28,.003);const pg=canvas(128,128,(c,w,h)=>{c.fillStyle='#FBFAF7';c.fillRect(0,0,w,h);for(let y=6;y<h;y+=12)for(let x=6;x<w;x+=12){c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.arc(x,y,2,0,7);c.fill();}});add(g,new THREE.PlaneGeometry(2.0,1.45),mat('#fff',{map:pg}),-2.0,1.98,-.26,false);
  for(let i=0;i<3;i++){const wb2=new THREE.Group();wb2.position.set(-2.6+i*.6,1.5+(i%2)*.5,-.15);g.add(wb2);for(let k=0;k<4;k++)box(wb2,.4,.005,.005,'#262119',0,k*.06,.12,.001);for(const a of [-1,1])box(wb2,.005,.18,.22,'#262119',a*.2,0,0,.001);for(let k=0;k<4;k++)box(wb2,.04,.22,.18,['#F7F3EA','#E9A0AE','#BFE3EA','#F6D39A'][(i+k)%4],-.12+k*.08,.02,0,.003);}
  for(let i=0;i<8;i++){const r=add(g,geo('wroll',()=>new THREE.CylinderGeometry(.045,.045,2.0,14)),mat('#fff',{map:paper(i),rough:.6}),1.8,1.2+i*.13,-.12,false);r.rotation.z=Math.PI/2;box(g,.03,.03,.1,'#F4F1EA',.8,1.2+i*.13,-.18,.003);}
  add(g,geo('rrod',()=>new THREE.CylinderGeometry(.01,.01,2.6,8)),mat('#BFC3C7',{metalness:.7}),1.6,1.05,-.1,false).rotation.z=Math.PI/2;for(let i=0;i<14;i++){add(g,geo('rib',()=>new THREE.CylinderGeometry(.05,.05,.07,16)),mat(['#C9282E','#F2C14E','#2E4A7A','#F7F3EA','#3C6E58','#E9A0AE','#D9A441'][i%7],{rough:.5}),.45+i*.17,1.05,-.1,false).rotation.z=Math.PI/2;}
  const ribM=mat('#3C6E58');const tail=add(g,new THREE.PlaneGeometry(.05,.4),mat('#E9A0AE',{side:DS}),.62,.88,.05,false);tail.rotation.x=-.4;
  // the doors held up on gas struts
  for(let i=0;i<3;i++){const dg=new THREE.Group();dg.position.set(-2.1+i*2.1,3.1,.1);dg.rotation.x=-1.1;g.add(dg);box(dg,2.0,.04,.75,wht,0,0,.37,.01);const str=add(g,new THREE.BoxGeometry(.02,.02,.7),mat('#8C9096',{metalness:.6}),-2.1+i*2.1-.9,2.75,.3,false);str.rotation.x=.9;}
  const lst=add(g,new THREE.BoxGeometry(6.2,.012,.03),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.8,1.4)}),0,2.0,-.05,false);
  // on the counter: a gift with a red bow and pine cones, a gold tape dispenser, a tin of pens
  giftBox(g,2.3,.89,.05,.4,.18,.3,paper(1),'#C9282E');box(g,.12,.08,.07,'#C9973E',1.4,.89,.15,.01);add(g,new THREE.CylinderGeometry(.04,.04,.1,12),mat('#C9282E'),.4,.94,.18);}
 // the pigeonhole wall: oak, scooped fronts full of napkins and papers, pink doors with round pulls, finger-hole base cupboards
 {const g=new THREE.Group();g.position.set(10.5,.09,BACK+.5);wr.add(g);const oak=mat('#fff',{map:woodTex('#C69A64',3,'pigeon'),rough:.45});box(g,3.8,.9,.55,oak,0,0,0,.02);box(g,3.9,.04,.6,'#F4F2EE',0,.9,0,.005);
  for(let i=0;i<4;i++){add(g,new THREE.CircleGeometry(.07,16),mat('#8A6A44'),-1.42+i*.95,.6,.28,false);}
  box(g,3.8,1.5,.36,oak,0,.95,-.08,.02);for(let c2=0;c2<3;c2++)for(let r=0;r<4;r++){const sc=add(g,geo('scoop',()=>{const s=new THREE.Shape();s.moveTo(-.55,0);s.lineTo(.55,0);s.lineTo(.55,.3);s.quadraticCurveTo(0,-.02,-.55,.3);s.closePath();return new THREE.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false});}),oak,-1.2+c2*1.2,1.0+r*.35,.12,false);
   for(let k=0;k<4;k++)box(g,.18,.05,.14,['#F7F3EA','#BFE3EA','#F4B6C2','#C9E3B3','#F6D39A','#E9A0AE'][(c2*3+r+k)%6],-1.5+c2*1.2+k*.22,1.05+r*.35,.02,.004);}
  box(g,3.8,.9,.4,oak,0,2.45,-.08,.02);for(const k of [-1,1]){box(g,1.15,.82,.02,'#F2D4CF',k*.62,2.49,.13,.008);add(g,new THREE.CircleGeometry(.07,16),mat('#E9B8B0'),k*.62,2.9,.145,false);}}
 // the wrapping island: white, stacked with the bonuses, tissue, rolls, scissors, ribbon; grey felt chairs with oak arms
 {const g=new THREE.Group();g.position.set(6.6,.09,.2);wr.add(g);const wht=mat('#FBFAF7',{rough:.45});box(g,3.4,.86,1.4,wht,0,0,0,.03);box(g,3.5,.05,1.5,'#F4F2EE',0,.86,0,.01);for(let i=0;i<4;i++)box(g,.78,.6,.02,'#F1EDE6',-1.2+i*.8,.12,.71,.004);
  [[-1.0,'Bonus 1',3,.45],[-.25,'Bonus 2',5,.35],[.55,'Bonus 3',6,.4]].forEach(([x,l,pi,s])=>{giftBox(g,x,.91,-.1,s,s*.6,s*.8,paper(pi),['#C9282E','#2E4A7A','#D9A441'][pi%3],l);giftBox(g,x+.05,.91+s*.6,-.1,s*.7,s*.4,s*.55,paper(pi+2),'#F7F3EA');});
  const roll=add(g,geo('wroll',()=>null),mat('#fff',{map:paper(3)}),1.2,.95,.35,false);roll.rotation.z=Math.PI/2;roll.scale.y=.45;const sh=add(g,new THREE.PlaneGeometry(.9,.6),mat('#fff',{map:paper(3),side:DS}),1.1,.912,.0,false);sh.rotation.x=-Math.PI/2;
  for(let i=0;i<5;i++){const t=box(g,.3,.01,.25,['#F7F3EA','#F4B6C2','#BFE3EA'][i%3],-1.4+i*.05,.91+i*.01,.45,.002);t.rotation.y=rnd();}
  const sc=new THREE.Group();sc.position.set(.3,.92,.45);sc.rotation.y=.6;g.add(sc);for(const k of [-1,1]){const b=box(sc,.2,.006,.016,'#BFC3C7',.08,0,k*.01,.002);b.rotation.y=k*.12;add(sc,new THREE.TorusGeometry(.03,.009,6,12),mat('#C9282E'),-.06,.005,k*.04,false).rotation.x=Math.PI/2;}
  for(const [x,z,ry] of [[-1.0,1.15,Math.PI],[.6,1.15,Math.PI],[-1.0,-1.15,0],[.6,-1.15,0]]){const c=new THREE.Group();c.position.set(x,0,z);c.rotation.y=ry+Math.PI;g.add(c);const felt=mat('#C9CCD0',{map:X.boucle,bump:.3,rough:1});add(c,new RoundedBoxGeometry(.52,.08,.5,3,.03),felt,0,.48,0);add(c,new RoundedBoxGeometry(.52,.42,.06,3,.03),felt,0,.82,.24);for(const a of [-1,1]){box(c,.03,.5,.03,BLACK,a*.25,0,.2,.005);box(c,.03,.5,.03,BLACK,a*.25,0,-.2,.005);box(c,.06,.04,.42,mat('#fff',{map:woodTex('#C69A64',2,'arm')}),a*.27,.68,0,.01);}}
  pendant(wr,6.6,H0,.2,1.0,'#F7F3EA');}
 // the gingham nook on the right wall: a photo collage, a white desk, peonies, a gold trophy, a white stool
 {add(wr,new THREE.PlaneGeometry(4.2,H0-.1),mat('#fff',{map:gingham(),rough:.9}),W/2-.32,.09+(H0-.1)/2,1.8,false).rotation.y=-Math.PI/2;
  for(let i=0;i<22;i++){const z=.4+(i%6)*.45+(rnd()-.5)*.1,y=2.0+Math.floor(i/6)*.42+(rnd()-.5)*.08;const ph=add(wr,new THREE.PlaneGeometry(.3,.36),mat('#fff',{map:photo(i),rough:.9}),W/2-.34,y,z,false);ph.rotation.set(0,-Math.PI/2,(rnd()-.5)*.25);}
  const g=new THREE.Group();g.position.set(W/2-.6,.09,1.8);g.rotation.y=-Math.PI/2;wr.add(g);const wht=mat('#FBFAF7');box(g,1.8,.05,.6,wht,0,.78,0,.01);box(g,.6,.78,.6,wht,-.6,0,0,.01);box(g,.05,.78,.55,wht,.88,0,0,.005);
  const tr=new THREE.Group();tr.position.set(-.6,.83,-.1);g.add(tr);add(tr,new THREE.CylinderGeometry(.08,.1,.05,16),gold,0,.025,0);add(tr,new THREE.CylinderGeometry(.008,.008,.22,6),gold,0,.16,0);add(tr,new THREE.TorusGeometry(.08,.008,6,20),gold,0,.32,0,false);add(tr,new THREE.TorusGeometry(.08,.008,6,20),gold,0,.32,0,false).rotation.y=Math.PI/2;
  const v=add(g,geo('pvase',()=>new THREE.CylinderGeometry(.05,.06,.18,12)),new THREE.MeshPhysicalMaterial({color:'#7FC8D8',transparent:true,opacity:.55,roughness:.05}),-.1,.92,-.15);for(let i=0;i<5;i++)PL.bigBloom(g,-.1+(i%3-1)*.06,1.12+(i%2)*.06,-.15+(i>2?.05:-.04),'#E9A0AE',1.2,V(i%3-1,1,.4),'#F2C14E');
  const im=new THREE.Group();im.position.set(.3,.83,-.1);g.add(im);box(im,.5,.36,.03,'#F4F4F2',0,.12,0,.01);add(im,new THREE.PlaneGeometry(.46,.3),screenMat(SCR.slide,200,130),0,.3,.016,false);box(im,.08,.12,.04,'#D9DCE0',0,0,0,.005);box(g,.3,.012,.1,'#F4F4F2',.3,.83,.15,.003);
  const fr=new THREE.Group();fr.position.set(.0,.83,-.22);fr.rotation.x=-.15;g.add(fr);box(fr,.36,.44,.03,'#FFFFFF',0,0,0,.005);add(fr,new THREE.PlaneGeometry(.28,.36),mat('#fff',{map:photo(7)}),0,.22,.017,false);
  const st=new THREE.Group();st.position.set(0,0,.55);g.add(st);add(st,new THREE.CylinderGeometry(.18,.16,.05,20),mat('#FBFAF7'),0,.7,0);add(st,new THREE.CylinderGeometry(.03,.03,.7,8),mat('#D9DCE0',{metalness:.7}),0,.35,0);add(st,new THREE.CylinderGeometry(.2,.2,.02,20),mat('#D9DCE0',{metalness:.7}),0,.01,0);}
 PL.pot(wr,W/2-.8,.09,-2.6,.34,.55,'basket');PL.palm2(wr,W/2-.8,.6,-2.6,2.4);PL.pot(wr,.8,.09,4.4,.3,.5,'cream');PL.fern(wr,.8,.58,4.4,1.0);
 for(let i=0;i<5;i++)add(wr,geo('rspot',()=>new THREE.CircleGeometry(.1,16)),new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.9,1.6)}),2.4+i*2.2,H0-.005,-1.2,false).rotation.x=Math.PI/2;
 const wrl=new THREE.PointLight('#FFF1DC',1.4,10,1.4);wrl.position.set(7,3.0,0);wr.add(wrl);
 for(let i=0;i<12;i++)box(wr,1.1,.14,.5,mat('#fff',{map:woodTex('#6E5434',2,'ost'),rough:.6}),.75,i*(F/12),3.2-i*.42,.03);

 /* ================= ATELIER (upstairs left) ================= */
 const at=new THREE.Group();at.position.y=F;B.add(at);
 wallPlane(at,12.6,H1-.1,-6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#5E7A92';c.fillRect(0,0,w,h);}));wallPlane(at,D-.4,H1-.1,-W/2+.31,.09,0,Math.PI/2,canvas(64,64,(c,w,h)=>{c.fillStyle='#5E7A92';c.fillRect(0,0,w,h);}));
 // the lit shelf of dress forms over a black-and-white photo mural, and the white cutting table with a white work lamp
 {add(at,new THREE.PlaneGeometry(6.4,1.8),mat('#fff',{map:bwMural(),rough:.9}),-9.0,1.1+.9,BACK+.33,false);box(at,6.6,.08,.5,'#FBFAF7',-9.0,2.75,BACK+.55,.01);add(at,new THREE.BoxGeometry(6.4,.015,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(2.1,2.1,2.0)}),-9.0,2.735,BACK+.7,false);
  for(let i=0;i<7;i++)dressForm(at,-11.7+i*.9,2.0,BACK+.55,.75,i%2?'#F3ECE0':'#E9E0D0',true);
  for(let i=0;i<3;i++)dressForm(at,-11.4+i*1.0,.09,BACK+.75,.9,'#EFE6D6',false,['#E9E1D3','#F3ECE0','#DCD3C2'][i]);
  const g=new THREE.Group();g.position.set(-8.4,.09,-2.9);at.add(g);const wht=mat('#FBFAF7',{rough:.45});box(g,3.6,.08,1.2,wht,0,.84,0,.02);for(const x of [-1.75,1.75])box(g,.08,.84,1.1,wht,x,0,0,.01);
  for(let i=0;i<3;i++){const f=add(g,new THREE.PlaneGeometry(1.1,.8),mat(['#F3ECE0','#E9E1D3','#F7F3EA'][i],{rough:1,side:DS}),-1.0+i*.9,.886+i*.002,(i-1)*.15,false);f.rotation.set(-Math.PI/2,0,(i-1)*.3);}
  const kraft=add(g,new THREE.PlaneGeometry(.9,.6),mat('#C9A27A',{rough:1}),1.1,.89,.1,false);kraft.rotation.set(-Math.PI/2,0,.2);
  const tape=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V(-.4,.9,.3),V(-.1,.9,.45),V(.2,.9,.2),V(.4,.9,.4)]),20,.012,4),mat('#E8C340'));tape.scale.y=1;g.add(tape);
  const sc=new THREE.Group();sc.position.set(.6,.9,-.2);sc.rotation.y=.8;g.add(sc);for(const k of [-1,1]){const b=box(sc,.26,.006,.02,'#BFC3C7',.1,0,k*.012,.002);b.rotation.y=k*.1;add(sc,new THREE.TorusGeometry(.035,.011,6,12),mat('#F2994A'),-.08,.005,k*.045,false).rotation.x=Math.PI/2;}
  box(g,.18,.12,.12,'#7B5BDE',-.1,.88,-.4,.02);const jl=new THREE.Group();jl.position.set(1.45,.88,-.35);g.add(jl);add(jl,new THREE.CylinderGeometry(.14,.16,.04,20),wht,0,.02,0);const a1=box(jl,.04,.55,.04,wht,0,.02,0,.01);a1.rotation.z=-.4;const a2=box(jl,.04,.55,.04,wht,.22,.5,0,.01);a2.rotation.z=-1.3;add(jl,geo('jhead',()=>new THREE.SphereGeometry(.13,16,10,0,Math.PI*2,0,Math.PI/2)),new THREE.MeshStandardMaterial({color:'#FBFAF7',side:DS}),-.12,.58,0,false).rotation.z=2.0;const jll=new THREE.PointLight('#FFF6E8',1.0,2.6,1.6);jll.position.set(-.2,.45,0);jl.add(jll);
  for(const x of [-1.0,.6])chair(at,-8.4+x,.09,-2.0,Math.PI,'#E2C79E',{type:'stool'});}
 // the thread wall on the left: shelves of spools, wooden hands on top, a zipper rail; two sewing machines in front
 {const g=new THREE.Group();g.position.set(-W/2+.45,.09,-.4);g.rotation.y=Math.PI/2;at.add(g);const pine=mat('#fff',{map:woodTex('#C9A16B',2,'twall'),rough:.55});box(g,6.0,.05,.32,pine,0,1.9,0,.01);box(g,6.0,.05,.32,pine,0,2.3,0,.01);box(g,6.0,.05,.32,pine,0,2.7,0,.01);
  for(let r=0;r<3;r++)for(let i=0;i<30;i++)add(g,geo('spoolS',()=>new THREE.CylinderGeometry(.045,.05,.16,10)),mat(['#C9282E','#F2994A','#F2C14E','#7DB047','#3C9AA8','#2E4A7A','#9B6BDE','#E9A0AE','#F7F3EA','#262119'][(i+r*3)%10],{rough:.85}),-2.9+i*.2,1.95+r*.4+.08,0);
  for(let i=0;i<8;i++){const hd=new THREE.Group();hd.position.set(-2.6+i*.75,2.8,0);hd.rotation.z=(i%2?.1:-.1);g.add(hd);const wd=mat('#D9B48A',{rough:.6});add(hd,geo('palm',()=>{const q=new THREE.BoxGeometry(.12,.16,.04);return q;}),wd,0,.12,0);for(let k=0;k<4;k++)add(hd,geo('fing',()=>new THREE.CapsuleGeometry(.014,.09,3,6)),wd,-.045+k*.03,.26,0,false);add(hd,geo('thumb',()=>new THREE.CapsuleGeometry(.015,.06,3,6)),wd,.07,.15,0,false).rotation.z=-.7;add(hd,new THREE.CylinderGeometry(.03,.03,.08,8),wd,0,.03,0);}
  add(g,geo('zrail',()=>new THREE.CylinderGeometry(.012,.012,6.0,8)),mat('#BFC3C7',{metalness:.7}),0,1.65,.12,false).rotation.z=Math.PI/2;for(let i=0;i<60;i++){const z2=add(g,geo('zip',()=>new THREE.BoxGeometry(.03,.5,.004)),mat(['#3E2A22','#5A3424','#C9282E','#2E4A7A','#7B5BDE','#E9A0AE','#F7F3EA','#3C6E58'][i%8],{rough:.8}),-2.95+i*.1,1.38,.12+(rnd()-.5)*.02,false);z2.rotation.z=(rnd()-.5)*.08;}}
 sewing(at,-11.6,-.8,Math.PI/2);sewing(at,-11.6,.9,Math.PI/2);chair(at,-10.8,.09,-.8,-Math.PI/2,'#F4F2EE',{type:'stool'});
 // the brass spool divider: poles of stacked thread cones between floor and ceiling
 {const g=new THREE.Group();g.position.set(-4.2,.09,-.2);at.add(g);const br=mat('#C9973E',{metalness:.8,rough:.2});box(g,.2,.06,3.2,br,0,0,0,.01);box(g,.2,.06,3.2,br,0,H1-.15,0,.01);
  const cols=[['#C9282E','#E8574A','#F2994A','#F4B6C2','#E9A0AE'],['#D9A441','#F2C14E','#C69A64','#9A6E44','#E3C27A'],['#9AB6CF','#C8D8E8','#7E93A8','#E9EEF2','#5E7A92'],['#3C6E58','#7DB047','#2E5A3E','#9CC95A','#C9E3B3'],['#2E4A7A','#1E2E4A','#6E8DB0','#3E5A8A','#A9C6E2'],['#C79BD8','#9B6BDE','#E7D9F2','#6E6079','#D7C2F0']];
  cols.forEach((cs,ci)=>{const z=-1.4+ci*.56;add(g,geo('bpole',()=>new THREE.CylinderGeometry(.018,.018,1,8)),br,0,(H1-.1)/2,z,false).scale.y=H1-.1;for(let k=0;k<11;k++)spoolCone(g,0,.15+k*.33,z,cs[k%cs.length],1.1);});}
 // dresses hung on ribbons from the ceiling with bulbs between them
 for(let i=0;i<5;i++){const x=-9.6+i*1.1,z=2.4+(i%2)*.5;const dg=new THREE.Group();dg.position.set(x,2.2,z);dg.rotation.y=(rnd()-.5)*.6;at.add(dg);
  for(const k of [-1,1])add(dg,geo('rbn',()=>new THREE.BoxGeometry(.015,1,.003)),mat('#F4B6C2'),k*.1,(H1-2.2)/2+.3,0,false).scale.y=H1-2.2;add(dg,new THREE.TorusGeometry(.18,.012,4,12,Math.PI),mat('#C69A64'),0,.32,0,false);
  add(dg,geo('bodice',()=>{const q=new THREE.CylinderGeometry(.12,.14,.3,16);q.scale(1,1,.7);return q;}),mat('#fff',{map:paper(i+3),rough:.8}),0,.12,0);
  add(dg,geo('skirt2',()=>{const pts=[[.14,0],[.3,-.3],[.42,-.62],[.44,-.65]].map(([a,b])=>new THREE.Vector2(a,b));const q=new THREE.LatheGeometry(pts,24);const ps=q.attributes.position;for(let j=0;j<ps.count;j++){const a=Math.atan2(ps.getZ(j),ps.getX(j));const f=1+.06*Math.sin(a*9);ps.setX(j,ps.getX(j)*f);ps.setZ(j,ps.getZ(j)*f*.8);}q.computeVertexNormals();return q;}),mat('#fff',{map:paper(i),rough:.8,side:DS}),0,-.03,0);
  if(i<4){const bl=new THREE.Group();bl.position.set(x+.55,H1-1.0-(i%2)*.4,z-.2);at.add(bl);add(bl,geo('bcord2',()=>new THREE.CylinderGeometry(.004,.004,1,4)),mat(BLACK),0,.5+(i%2)*.2,0,false).scale.y=1+(i%2)*.4;add(bl,geo('edison',()=>{const q=new THREE.SphereGeometry(.09,14,12);q.scale(1,1.25,1);return q;}),new THREE.MeshBasicMaterial({color:new THREE.Color(2.3,1.7,1.0),transparent:true,opacity:.9}),0,0,0,false);}}
 // the couture corner: a dress form with a blue bustier and a sketch pinned to it, a shelf of bead jars
 dressForm(at,-1.6,.09,-3.6,1.0,'#C9A27A',false,'#5E8AC8');
 {const g=new THREE.Group();g.position.set(-2.8,.09,BACK+.45);at.add(g);const wht=mat('#FBFAF7');box(g,2.2,.9,.45,wht,0,0,0,.02);for(let i=0;i<3;i++)box(g,2.0,.25,.02,'#F1EDE6',0,.1+i*.28,.23,.004);for(let r=0;r<3;r++){box(g,2.2,.04,.32,wht,0,1.35+r*.45,-.05,.005);for(let i=0;i<9;i++){add(g,geo('bjar',()=>new THREE.CylinderGeometry(.06,.06,.16,12)),new THREE.MeshPhysicalMaterial({color:'#EEF4F4',transparent:true,opacity:.45,roughness:.05}),-.95+i*.24,1.47+r*.45,-.05);add(g,geo('bead',()=>new THREE.CylinderGeometry(.055,.055,.08,12)),mat(['#F4B6C2','#BFE3EA','#E9E1D3','#C9973E','#9AB6CF','#C79BD8'][(i+r)%6],{rough:.3,metalness:.3}),-.95+i*.24,1.44+r*.45,-.05,false);add(g,geo('blid',()=>new THREE.CylinderGeometry(.062,.062,.03,12)),mat(['#C9973E','#E9A0AE','#F7F3EA'][(i+r)%3]),-.95+i*.24,1.56+r*.45,-.05,false);}}}
 rug(at,-7.6,.09,.6,4.4,2.6,X.jute);PL.pot(at,-.8,.09,4.4,.32,.5,'terracotta');PL.monstera2(at,-.8,.55,4.4,1.0);hangingPlant(at,-12.0,H1,3.6,.9);
 const atl=new THREE.PointLight('#FFF4E2',1.6,11,1.4);atl.position.set(-7,3.4,0);at.add(atl);

 /* ================= SAMPLE ROOM (upstairs right) ================= */
 const sm=new THREE.Group();sm.position.y=F;B.add(sm);
 wallPlane(sm,12.6,H1-.1,6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#F5EFE4';c.fillRect(0,0,w,h);}));add(sm,new THREE.PlaneGeometry(D-.4,H1-.1),mat('#fff',{map:leafPaper(),rough:.85}),W/2-.31,.09+(H1-.1)/2,0,false).rotation.y=-Math.PI/2;
 // the tile showroom: a pine chest of pulled-out drawers of samples, tilted sample boards for the tiers, clamped samples on a rail
 {const g=new THREE.Group();g.position.set(3.6,.09,BACK+.65);sm.add(g);const pine=mat('#fff',{map:woodTex('#E2C79E',3,'tchest'),rough:.5});box(g,4.6,.95,.75,pine,0,0,0,.02);box(g,4.7,.04,.8,pine,0,.95,0,.005);
  for(let i=0;i<7;i++){const open=i%2===0;const dw=new THREE.Group();dw.position.set(-1.2,.08+i*.12,open?.45:.36);g.add(dw);box(dw,2.0,.1,.7,pine,0,0,0,.005);if(open)for(let k=0;k<6;k++)box(dw,.28,.012,.2,['#C9282E','#F2C14E','#3C9AA8','#E9E1D3','#2E4A7A','#7DB047'][(i+k)%6],-.75+k*.3,.1,(k%2)*.1,.002);}
  for(let i=0;i<7;i++){const dw=new THREE.Group();dw.position.set(1.2,.08+i*.12,i===3||i===5?.5:.36);g.add(dw);box(dw,2.0,.1,.7,pine,0,0,0,.005);}
  const tiers=[['Essential','#E9E1D3',['#F7F3EA','#E9E1D3','#D9D3C7','#C9C2B8']],['Full program','#BFE3EA',['#3C9AA8','#BFE3EA','#7FB3D5','#2E4A7A']],['VIP','#F6D39A',['#C9973E','#F2C14E','#C9282E','#3C6E58']]];
  tiers.forEach(([n,bg,cs],i)=>{const bd=new THREE.Group();bd.position.set(-1.5+i*1.5,.97,-.1);bd.rotation.x=-.45;g.add(bd);box(bd,1.35,1.0,.04,pine,0,0,0,.01);
   const t=canvas(256,192,(c,w,h)=>{c.fillStyle='#F7F3EA';c.fillRect(0,0,w,h);cs.forEach((col,k)=>{c.fillStyle=col;c.fillRect(16+(k%2)*114,40+Math.floor(k/2)*70,106,62);});c.fillStyle='#262119';c.font=`700 22px Georgia,serif`;c.fillText(n,16,30);c.strokeStyle='#C9C2D6';c.setLineDash([5,4]);c.lineWidth=2;c.strokeRect(160,10,80,26);c.fillStyle='#8C8399';c.font=`700 14px ${FONT}`;c.fillText('$ price',172,28);});
   add(bd,new THREE.PlaneGeometry(1.28,.94),mat('#fff',{map:t,rough:.7}),0,.5,.025,false);});
  add(g,geo('srail',()=>new THREE.CylinderGeometry(.02,.02,4.6,8)),mat('#BFC3C7',{metalness:.7}),0,2.85,-.15,false).rotation.z=Math.PI/2;box(g,4.6,.04,.35,pine,0,3.15,-.2,.005);
  for(let i=0;i<6;i++){const cl=new THREE.Group();cl.position.set(-2.0+i*.8,2.85,-.15);g.add(cl);box(cl,.06,.12,.06,'#BFC3C7',0,-.12,0,.005);const sw=box(cl,.42,.55,.02,['#F4B6C2','#2E4A7A','#C9A27A','#3C6E58','#E9E1D3','#C9282E'][i],0,-.72,0,.005);}
  for(let i=0;i<5;i++)add(g,geo('svase2',()=>new THREE.CylinderGeometry(.06,.08,.24,14)),mat(['#E9E1D3','#C77E82','#262119','#C9973E','#F7F3EA'][i],{rough:.3}),-1.9+i*.9,3.29,-.2);
  const ls=add(g,new THREE.BoxGeometry(4.4,.012,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.8,1.4)}),0,3.13,-.02,false);}
 // the linen swatch board over a white flat-file chest, a brass picture light, a terracotta bowl, peonies, book stacks
 {const g=new THREE.Group();g.position.set(9.6,.09,BACK+.6);sm.add(g);const wht=mat('#FBFAF7',{rough:.45});box(g,4.0,.9,.62,wht,0,0,0,.02);box(g,4.1,.04,.68,'#F4F2EE',0,.9,0,.005);for(let r=0;r<4;r++)for(const k of [-1,1]){box(g,1.85,.18,.02,'#F1EDE6',k*.98,.06+r*.2,.32,.004);add(g,new THREE.TorusGeometry(.05,.01,6,12,Math.PI),gold,k*.98,.16+r*.2,.34,false).rotation.z=Math.PI;}
  const linen=canvas(256,256,(c,w,h)=>{c.fillStyle='#CFC8B8';c.fillRect(0,0,w,h);for(let i=0;i<4000;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,245':'120,110,90'},.12)`;c.fillRect(rnd()*w,rnd()*h,2,1);}});box(g,3.4,2.4,.06,'#CFC8B8',0,1.0,-.22,.01);add(g,new THREE.PlaneGeometry(3.3,2.3),mat('#fff',{map:linen,rough:1}),0,2.2,-.185,false);
  const swc=(i)=>canvas(96,128,(c,w,h)=>{const cs=[['#F7F3EA','#5E8AC8'],['#3C6E58','#E9E1D3'],['#8E2A2E','#E9A0AE'],['#F2C14E','#3C6E58'],['#2E4A7A','#F7F3EA'],['#E07A4E','#262119'],['#F4B6C2','#C9282E'],['#E9E1D3','#C9973E']][i%8];c.fillStyle=cs[0];c.fillRect(0,0,w,h);c.fillStyle=cs[1];if(i%3===0)for(let k=0;k<10;k++){c.beginPath();c.ellipse((k*29)%w,(k*41)%h,10,5,k,0,7);c.fill();}else if(i%3===1)for(let y=0;y<h;y+=16){c.beginPath();c.moveTo(0,y);for(let x=0;x<w;x+=12)c.lineTo(x+6,y+(x%24?8:-2));c.lineTo(w,y);c.lineTo(w,y+6);c.lineTo(0,y+6);c.fill();}else for(let k=0;k<6;k++){c.fillRect((k*23)%w,(k*37)%h,14,14);}c.fillStyle='#F7F3EA';c.fillRect(0,0,w,14);c.fillStyle='#8C8273';c.fillRect(6,4,40,5);});
  for(let i=0;i<16;i++){const sw=add(g,new THREE.PlaneGeometry(.42,.56),mat('#fff',{map:swc(i),rough:.9}),-1.1+(i%5)*.48+(rnd()-.5)*.05,1.75+Math.floor(i/5)*.42-(i%2)*.06,-.15+i*.001,false);sw.rotation.z=(rnd()-.5)*.08;}
  const pl=new THREE.Group();pl.position.set(0,3.55,-.1);g.add(pl);box(pl,2.4,.06,.06,gold,0,0,.18,.01);for(const k of [-1,1]){box(pl,.08,.12,.08,gold,k*.6,-.12,.08,.01);}add(pl,new THREE.BoxGeometry(2.3,.01,.04),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.9,1.4)}),0,-.035,.2,false);const pll=new THREE.SpotLight('#FFE2B0',2.5,4,.9,.6,1.4);pll.position.set(0,0,.3);pll.target.position.set(0,-1.2,-.1);pl.add(pll);pl.add(pll.target);
  add(g,geo('tbowl',()=>new THREE.SphereGeometry(.25,20,10,0,Math.PI*2,Math.PI/2,Math.PI/2)),mat('#D9967A',{rough:.6,side:DS}),.1,1.18,.05,false);bookStack(g,-1.4,.94,.05,4,1.0);bookStack(g,1.3,.94,.05,5,.9,.3);
  const v=add(g,geo('pvase2',()=>new THREE.CylinderGeometry(.07,.06,.2,12)),mat('#F7F3EA',{rough:.3}),-.75,1.04,.0);for(let i=0;i<7;i++)PL.bigBloom(g,-.75+(i%3-1)*.08,1.24+(i%2)*.06,(i>3?.06:-.05),['#F4B6C2','#E9A0AE','#F7F3EA'][i%3],1.1,V(i%3-1,1,.3));
  add(g,new THREE.CylinderGeometry(.05,.05,.12,14),mat('#262119'),.85,1.0,.1);}
 // the designer's corner: a ribbed oval desk, a mustard lamp, a coral chair, a framed sketch grid on the divider, books, flowers
 {for(let r=0;r<3;r++)for(let i=0;i<4;i++){const sk=canvas(96,128,(c,w,h)=>{c.fillStyle='#FBF8F1';c.fillRect(0,0,w,h);const cs=['#5E8AC8','#E9A0AE','#3C6E58','#C9973E','#C9282E'];c.fillStyle=cs[(r+i)%5];c.beginPath();c.moveTo(w/2,20);c.lineTo(w/2+16,40);c.lineTo(w/2+26,h-20);c.lineTo(w/2-26,h-20);c.lineTo(w/2-16,40);c.closePath();c.fill();c.fillStyle='#262119';c.beginPath();c.arc(w/2,14,6,0,7);c.fill();});
   framed(sm,.14,1.45+r*.82+.66,-3.6+i*.74,.5,.62,Math.PI/2,sk,'#8A6448');}
  const g=new THREE.Group();g.position.set(2.4,.09,-1.4);g.rotation.y=Math.PI/2;sm.add(g);const wal=mat('#fff',{map:woodTex('#7A5236',3,'oval'),rough:.35});const s=new THREE.Shape();s.absarc(-.55,0,.42,Math.PI/2,Math.PI*1.5,false);s.absarc(.55,0,.42,-Math.PI/2,Math.PI/2,false);s.closePath();const tg=new THREE.ExtrudeGeometry(s,{depth:.05,bevelEnabled:true,bevelSize:.015,bevelThickness:.015,bevelSegments:2,curveSegments:20});tg.rotateX(Math.PI/2);add(g,tg,wal,0,.8,0);
  const rib=canvas(128,64,(c,w,h)=>{c.fillStyle='#7A5236';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x,0,2,h);c.fillStyle='rgba(255,230,200,.15)';c.fillRect(x+3,0,3,h);}},{rep:[3,1]});for(const k of [-1,1])add(g,new THREE.CylinderGeometry(.34,.34,.75,24),mat('#fff',{map:rib,rough:.4}),k*.55,.375,0);
  const lp=new THREE.Group();lp.position.set(.7,.85,-.15);g.add(lp);add(lp,geo('mbase',()=>{const pts=[[0,0],[.07,0],[.08,.05],[.05,.12],[.07,.25],[.04,.38],[.02,.45],[0,.45]].map(([a,b])=>new THREE.Vector2(a,b));return new THREE.LatheGeometry(pts,16);}),mat('#E0B83A',{rough:.25}),0,0,0);add(lp,geo('mshade',()=>new THREE.CylinderGeometry(.12,.22,.24,24,1,true)),new THREE.MeshStandardMaterial({color:'#C9A23A',emissive:'#FFD27A',emissiveIntensity:.5,side:DS}),0,.55,0);const ll=new THREE.PointLight('#FFE2A0',.9,2.6,1.6);ll.position.set(0,.45,0);lp.add(ll);
  bookStack(g,-.75,.85,.1,6,1.0,.1);for(let i=0;i<5;i++){const pp=box(g,.3,.01,.4,i%2?'#FFFFFF':'#F4D8DE',-.1+i*.03,.86+i*.008,.05,.002);pp.rotation.y=(rnd()-.5)*.5;}cup(g,.3,.85,.2,'#F7F3EA');
  const tb=new THREE.Group();tb.position.set(.2,.85,-.15);g.add(tb);add(tb,new RoundedBoxGeometry(.2,.13,.13,3,.03),mat('#7A9A5A',{rough:.6}),0,.065,0);add(tb,new THREE.TorusGeometry(.05,.01,6,12,Math.PI),gold,0,.14,0,false);
  const v=add(g,geo('clay',()=>{const pts=[[0,0],[.09,0],[.13,.1],[.12,.2],[.07,.27],[.06,.3],[0,.3]].map(([a,b])=>new THREE.Vector2(a,b));return new THREE.LatheGeometry(pts,16);}),mat('#8A6A4A',{rough:.7}),-.75,1.15,-.05);for(let i=0;i<10;i++)PL.bigBloom(g,-.75+(rnd()-.5)*.35,1.55+rnd()*.25,-.05+(rnd()-.5)*.3,'#E9A0AE',.75,V(rnd()-.5,1,rnd()-.5));
  const ch=new THREE.Group();ch.position.set(3.25,.09,-1.4);ch.rotation.y=-Math.PI/2;sm.add(ch);const cm=mat('#E8826E',{rough:.9});box(ch,.6,.1,.55,cm,0,.42,0,.04);add(ch,new RoundedBoxGeometry(.6,.75,.1,3,.05),cm,0,.85,-.24);box(ch,.64,.06,.6,'#7A5236',0,.36,0,.01);for(const a of [-1,1])for(const b of [-1,1])box(ch,.05,.36,.05,'#7A5236',a*.27,0,b*.24,.01);}
 // the tiger corner: a tiger-print armchair, a burl console with red gourd lamps, a ledge of books, an X-bench with pink pillows
 {const tig=canvas(128,128,(c,w,h)=>{c.fillStyle='#E9C77A';c.fillRect(0,0,w,h);c.fillStyle='#2A1E16';for(let i=0;i<16;i++){c.beginPath();const y=(i*23)%h;c.moveTo(0,y);c.quadraticCurveTo(w*.3,y+8,w*.5,y-4);c.quadraticCurveTo(w*.7,y-14,w,y+2);c.lineTo(w,y+5);c.quadraticCurveTo(w*.7,y-6,w*.5,y+3);c.quadraticCurveTo(w*.3,y+14,0,y+5);c.fill();}});
  const a=new THREE.Group();a.position.set(11.2,.09,3.2);a.rotation.y=-2.3;sm.add(a);const tm=mat('#fff',{map:tig,rough:.9});add(a,new RoundedBoxGeometry(.95,.42,.9,4,.12),tm,0,.25,0);add(a,new RoundedBoxGeometry(.95,.55,.24,4,.1),tm,0,.65,-.34);for(const k of [-1,1])add(a,new RoundedBoxGeometry(.22,.55,.85,4,.1),tm,k*.44,.4,0);
  const burl=canvas(128,128,(c,w,h)=>{c.fillStyle='#D9B07A';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.strokeStyle=`rgba(${120+rnd()*40|0},${80+rnd()*30|0},40,.45)`;c.beginPath();c.ellipse(rnd()*w,rnd()*h,4+rnd()*10,2+rnd()*5,rnd()*3,0,7);c.stroke();}});
  const g=new THREE.Group();g.position.set(W/2-.62,.09,.6);g.rotation.y=-Math.PI/2;sm.add(g);const bm=mat('#fff',{map:burl,rough:.35});box(g,2.0,.08,.5,bm,0,.78,0,.02);for(const x of [-.95,.95])box(g,.1,.78,.5,bm,x,0,0,.01);
  for(const x of [-.65,.65]){const lp=new THREE.Group();lp.position.set(x,.86,-.05);g.add(lp);add(lp,geo('gourd',()=>{const pts=[[0,0],[.07,0],[.11,.06],[.1,.14],[.06,.18],[.09,.25],[.07,.33],[.03,.36],[0,.36]].map(([a2,b])=>new THREE.Vector2(a2,b));return new THREE.LatheGeometry(pts,18);}),mat('#8E1E2E',{rough:.15,metalness:.1}),0,0,0);
   add(lp,geo('pleat',()=>{const q=new THREE.CylinderGeometry(.11,.18,.2,20,1,true);const ps=q.attributes.position;for(let i=0;i<ps.count;i++){const an=Math.atan2(ps.getZ(i),ps.getX(i));const f=1+.06*Math.sign(Math.sin(an*20));ps.setX(i,ps.getX(i)*f);ps.setZ(i,ps.getZ(i)*f);}q.computeVertexNormals();return q;}),new THREE.MeshStandardMaterial({color:'#F2D6CC',emissive:'#FFD7C0',emissiveIntensity:.55,side:DS}),0,.48,0);const l=new THREE.PointLight('#FFD7C0',.7,2.4,1.6);l.position.set(0,.4,.1);lp.add(l);}
  for(let r=0;r<2;r++){box(g,1.4,.03,.12,'#FBFAF7',0,1.6+r*.55,-.2,.004);for(let i=0;i<4;i++){const bk=box(g,.24,.34,.03,['#F2C14E','#2E4A7A','#C77E82','#3C6E58','#E07A4E','#9B6BDE'][(i+r*2)%6],-.45+i*.3,1.63+r*.55,-.16,.004);bk.rotation.x=-.12;}}
  PL.pot(g,0,.86,0,.07,.1,'terracotta');PL.fern(g,0,.96,0,.3);const xb=new THREE.Group();xb.position.set(0,0,.55);g.add(xb);add(xb,new RoundedBoxGeometry(1.1,.16,.45,3,.05),mat('#F4EEE3',{rough:.9}),0,.5,0);for(const k of [-1,1]){const l1=box(xb,.05,.6,.05,'#F4EEE3',k*.45,0,0,.01);l1.rotation.x=.5;const l2=box(xb,.05,.6,.05,'#F4EEE3',k*.45,0,0,.01);l2.rotation.x=-.5;}for(const k of [-1,1])add(xb,new RoundedBoxGeometry(.4,.26,.1,3,.05),mat('#E9A0AE',{rough:.9}),k*.25,.7,-.12);}
 // a chinoiserie panel and wavy gold mirrors on the leaf-paper wall
 {const ch=canvas(256,384,(c,w,h)=>{c.fillStyle='#2E4A7A';c.fillRect(0,0,w,h);c.strokeStyle='#E8D5A8';c.lineWidth=4;for(let i=0;i<6;i++){c.beginPath();c.moveTo(w/2+(i-3)*12,h);c.bezierCurveTo(w/2+(i-3)*40,h*.6,(i%2?w*.2:w*.8),h*.4,w/2+(i-3)*30,h*.1);c.stroke();}c.fillStyle='#E8D5A8';for(let i=0;i<40;i++){c.beginPath();c.arc(rnd()*w,rnd()*h*.8,4+rnd()*5,0,7);c.fill();}c.fillStyle='#D9C090';c.fillRect(0,h*.88,w,h*.12);});
  framed(sm,W/2-.33,3.6,-3.4,1.4,2.2,-Math.PI/2,ch,'#6E4A34');
  for(const z of [-1.1,-.2]){const s=new THREE.Shape();const pts=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI*2;const r=1+.12*Math.sin(a*3+z*5)+.06*Math.sin(a*5);pts.push([Math.cos(a)*.42*r,Math.sin(a)*1.15*r]);}pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));
   const mg=new THREE.ShapeGeometry(s,24);const m=add(sm,mg,new THREE.MeshPhysicalMaterial({color:'#E4ECEE',roughness:.02,metalness:.85}),W/2-.34,1.4,z,false);m.rotation.y=-Math.PI/2;
   const ol=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(([x,y])=>V(x,y,0)),true),80,.035,6,true),gold);ol.position.set(W/2-.32,1.4,z);ol.rotation.y=-Math.PI/2;sm.add(ol);}}
 {const st=canvas(128,128,(c,w,h)=>{c.fillStyle='#F7F3EA';c.fillRect(0,0,w,h);c.fillStyle='#2E4A7A';for(let i=0;i<8;i++)c.fillRect(0,i*16,w,8);});rug(sm,6.4,.09,.4,5.6,3.6,st);}
 PL.pot(sm,.9,.09,4.4,.32,.5,'blush');PL.palm2(sm,.9,.55,4.4,2.6);hangingPlant(sm,8.6,H1,2.8,.9);
 // a crystal chandelier over the room
 {const c=new THREE.Group();c.position.set(6.6,H1-1.1,.3);sm.add(c);add(c,geo('chc2',()=>new THREE.CylinderGeometry(.01,.01,1.0,4)),gold,0,.6,0,false);for(let i=0;i<26;i++){const a=i/26*Math.PI*2,r=.2+(i%3)*.12;const sp=add(c,geo('spike',()=>new THREE.CylinderGeometry(.02,.002,.6,6)),crystalMat('#FFFFFF'),Math.cos(a)*r,-.1-(i%3)*.12,Math.sin(a)*r,false);sp.rotation.set(Math.sin(a)*.5*(r/.4),0,-Math.cos(a)*.5*(r/.4));}add(c,new THREE.SphereGeometry(.1,12,10),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,2.0,1.6)}),0,0,0,false);const l=new THREE.PointLight('#FFF0DA',1.4,7,1.5);l.position.set(0,-.3,0);c.add(l);}
 const sml=new THREE.PointLight('#FFF4E2',1.3,11,1.4);sml.position.set(6.6,3.4,0);sm.add(sml);
 // railings along the open front of the upper floor
 for(let i=0;i<27;i++){const x=-12.5+i*.96;if(x>12.6)continue;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,25.2,.05,.06,BLACK,0,F+.95,D/2-.18,.02);

 A.spots={
  you:{x:-7.2,y:.09,z:-1.95,ry:0,room:'bench',seat:.62,shot:'table'},
  rocco:{x:-8.4,y:.09,z:-3.75,ry:Math.PI,room:'bench',seat:.86,shot:'desk'},
  remy:{x:-11.5,y:.09,z:1.6,ry:-Math.PI/2,room:'bench',shot:'remy'},
  kofi:{x:-3.4,y:.09,z:1.55,ry:Math.PI*.75,room:'bench',seat:.6,shot:'front'},
  pip:{x:6.4,y:.09,z:1.4,ry:Math.PI,room:'wrap',shot:'table'},
  ines:{x:4.0,y:.09,z:-4.25,ry:Math.PI,room:'wrap',shot:'board'},
  dash:{x:W/2-1.25,y:.09,z:1.8,ry:Math.PI/2,room:'wrap',seat:.72,shot:'side'},
  lotte:{x:-8.9,y:F+.09,z:-2.0,ry:Math.PI,room:'atelier',seat:.86,shot:'table'},
  suki:{x:-1.9,y:F+.09,z:-2.8,ry:-.6,room:'atelier',shot:'front'},
  wren:{x:3.2,y:F+.09,z:-1.4,ry:-Math.PI/2,room:'samples',seat:.6,shot:'remy'},
  noor:{x:9.6,y:F+.09,z:-3.9,ry:Math.PI,room:'samples',shot:'board'},
  gus:{x:11.2,y:F+.09,z:3.2,ry:-2.3,room:'samples',seat:.58,shot:'facing'}};
 return A;}
