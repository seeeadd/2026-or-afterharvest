// The Post office: the Promotion island, where the invites go out. Open at the front like a dollhouse.
// Ground: the counter hall (brass teller grilles, the PO box wall, a card-catalogue chest, a brass wall letterbox, a parcel
// scale, enamel pendants, a queue rope, a corkboard) and the sorting room (the pigeonhole wall full of coloured letters,
// a sorting table, cage trolleys, mail sacks, a hand truck, the lived-in clerk desk).
// Upstairs: the parcel loft (parcels to the ceiling, a rolling ladder, a cashier booth, globe pendants) and the campaign desk
// (the cluttered office where the emails get scheduled). Outside: a green Victorian shopfront with gold serif lettering,
// arched windows full of posters, bow windows with shutters, a pillar box, a cream upper floor with a pediment,
// and a flock of envelopes leaving the roof.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {P,rnd,canvas,woodTex,plasterTex,mat,crystalMat,geo,rbox,add,box} from './kit.js?v=1202091943';
import * as PL from './plants.js?v=1202091943';
import {tx,screenMat,chair,rug,pendant,track,BLACK,SCR} from './building.js?v=1202091943';
import {cityWindow,bookStack,cup,laptop,lamp,framed,photo,hangingPlant,officeChair,macbook,ipad,wallPlane,BOOKC} from './planning_in.js?v=1202091943';
import {gardenView,planks,brickOut,paper} from './offer.js?v=1202091943';

export const W=26,D=11,F=4.4,BACK=-D/2,TOP=2*F;
const FONT="'Fraunces',Georgia,serif";const V=(x,y,z)=>new THREE.Vector3(x,y,z);const DS=THREE.DoubleSide;
export const ROOMS={
 counter:{name:'Counter hall',floor:0,x0:-13,x1:0,blurb:'Where every invite gets stamped and sent.'},
 sorting:{name:'Sorting room',floor:0,x0:0,x1:13,blurb:'Every email, sorted to the right people.'},
 loft:{name:'Parcel loft',floor:1,x0:-13,x1:0,blurb:'The reminders, packed and ready to go.'},
 campaign:{name:'Campaign desk',floor:1,x0:0,x1:13,blurb:'Where the whole promotion gets scheduled.'}};

const GREEN='#1F4A3A',GREEN2='#2C5E4A',CREAM='#F3EADB';
const kraft=(i=0)=>canvas(64,64,(c,w,h)=>{c.fillStyle=['#C9A27A','#B8916A','#D4B28A','#C29A70'][i%4];c.fillRect(0,0,w,h);for(let k=0;k<40;k++){c.fillStyle='rgba(90,60,30,.12)';c.fillRect(rnd()*w,rnd()*h,3,1);}c.fillStyle='#EDE3D0';c.fillRect(w*.45,0,3,h);c.fillRect(0,h*.45,w,3);if(i%3===0){c.fillStyle='#F7F3EA';c.fillRect(8,8,22,14);c.fillStyle='#C9282E';c.fillRect(44,8,10,12);}});
const KM=[];const kraftMat=(i)=>KM[i%4]||(KM[i%4]=mat('#fff',{map:kraft(i),rough:.9}));
function parcel(p,x,y,z,w,h,d,i=0,ry=0){const m=add(p,new THREE.BoxGeometry(w,h,d),kraftMat(i),x,y+h/2,z);m.rotation.y=ry;return m;}
const ENVC=['#F7F3EA','#F4B6C2','#BFE3EA','#F6D39A','#C9E3B3','#E07A4E','#FFFFFF','#E9A0AE','#D7C2F0','#F2C14E'];
const envTex=(i)=>canvas(64,40,(c,w,h)=>{c.fillStyle=ENVC[i%ENVC.length];c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,.18)';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(w/2,h*.55);c.lineTo(w,0);c.stroke();c.fillStyle='#C9282E';c.fillRect(w-14,4,10,12);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(8,h-14,26,2);c.fillRect(8,h-9,18,2);});
const EM=[];const envMat=(i)=>EM[i%ENVC.length]||(EM[i%ENVC.length]=new THREE.MeshStandardMaterial({map:envTex(i),side:DS,roughness:.8}));
function sign(text,{bg=GREEN,fg='#E8C774',w=1024,h=128,size=74,font='Olivera,Georgia,serif',weight=700,border=null,glow=false}={}){return canvas(w,h,(c,W2,H)=>{c.fillStyle=bg;c.fillRect(0,0,W2,H);if(border){c.strokeStyle=border;c.lineWidth=6;c.strokeRect(8,8,W2-16,H-16);}c.fillStyle=fg;c.font=`${weight} ${size}px ${font}`;c.textAlign='center';c.textBaseline='middle';if(glow){c.shadowColor=fg;c.shadowBlur=14;}c.fillText(text,W2/2,H/2+4);});}

export function buildPost(B){const X=tx();const A={screens:[],holo:[],flock:[]};const ink=mat('#1E1C1E',{rough:.4,metalness:.3}),cream=mat(CREAM,{rough:.6}),gold=mat('#C9973E',{rough:.3,metalness:.7}),brass=mat('#C9A24B',{rough:.25,metalness:.8}),green=mat(GREEN,{rough:.45}),green2=mat(GREEN2,{rough:.45});
 const paint=(kind,seed)=>canvas(256,320,(c,w,h)=>{let s=seed*97;const r=()=>((s=(s*9301+49297)%233280)/233280);
  if(kind==='still'){c.fillStyle=['#E9DCC4','#C9D4C2','#E6CFC2'][seed%3];c.fillRect(0,0,w,h);c.fillStyle='#8A6A4A';c.beginPath();c.ellipse(w/2,h*.78,60,22,0,0,7);c.fill();c.fillStyle=['#5E8AC8','#C77E82','#3C6E58'][seed%3];c.beginPath();c.moveTo(w/2-30,h*.78);c.quadraticCurveTo(w/2-44,h*.45,w/2,h*.42);c.quadraticCurveTo(w/2+44,h*.45,w/2+30,h*.78);c.fill();for(let i=0;i<14;i++){c.fillStyle=['#F2C14E','#E86A9A','#F7F3EA','#E07A4E','#9B6BDE'][i%5];c.beginPath();c.arc(w/2+(r()-.5)*150,h*.12+r()*h*.32,10+r()*12,0,7);c.fill();}}
  else if(kind==='abstract'){c.fillStyle='#F4EEE3';c.fillRect(0,0,w,h);for(let i=0;i<6;i++){c.fillStyle=['#C9973E','#2E4A7A','#E9A0AE','#3C6E58','#E07A4E','#262119'][(i+seed)%6];c.beginPath();if(i%2)c.arc(r()*w,r()*h,30+r()*50,0,7);else c.fillRect(r()*w*.7,r()*h*.7,50+r()*80,40+r()*90);c.fill();}}
  else{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#BFD6E6');g.addColorStop(.6,'#F2E3C8');g.addColorStop(1,'#9AB07A');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<4;i++){c.fillStyle=['#7E93A8','#94A8BA','#6F8C6A','#8FA36A'][i];c.beginPath();c.moveTo(0,h*(.55+i*.08));for(let x=0;x<=w;x+=16)c.lineTo(x,h*(.55+i*.08)-Math.sin(x*.03+i+seed)*18-r()*6);c.lineTo(w,h);c.lineTo(0,h);c.fill();}}});
 const ornate=(p,x,y,z,w,h,ry,tex)=>{const g=framed(p,x,y,z,w,h,ry,tex,'#B8862E');const t=.06;for(const k of [-1,1]){box(g,.05,h+.2,.05,gold,k*(w/2+.07),-(h+.2),.03,.01);box(g,w+.2,.05,.05,gold,0,k>0?-.0:-(h+.15),.03,.01);}return g;};
 const sconce=(p,x,y,z,ry,shade='#F6EBD6')=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);box(g,.1,.16,.04,gold,0,-.08,0,.01);const arm=box(g,.025,.025,.2,gold,0,0,.1,.005);add(g,geo('scs',()=>new THREE.CylinderGeometry(.08,.12,.16,18,1,true)),new THREE.MeshStandardMaterial({color:shade,emissive:'#FFD9A0',emissiveIntensity:.8,side:DS}),0,.08,.22);const l=new THREE.PointLight('#FFD9A0',.7,3.2,1.6);l.position.set(0,.05,.35);g.add(l);
  const glow=canvas(64,128,(c,w,h)=>{const gr=c.createRadialGradient(w/2,h*.4,0,w/2,h*.4,w);gr.addColorStop(0,'rgba(255,214,150,.55)');gr.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);});add(g,new THREE.PlaneGeometry(.9,1.6),new THREE.MeshBasicMaterial({map:glow,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),0,0,.01,false);return g;};
 const shelfObj=(p,x,y,z,ry,w,seed=1)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);box(g,w,.05,.26,mat('#fff',{map:woodTex('#B98A5E',2,'fshelf'),rough:.5}),0,0,0,.01);for(const k of [-1,1])box(g,.03,.12,.2,gold,k*(w/2-.1),-.12,-.02,.005);let xx=-w/2+.12;let s=seed*71;const r=()=>((s=(s*9301+49297)%233280)/233280);
  while(xx<w/2-.15){const t=r();if(t<.3){for(let i=0;i<4;i++){box(g,.04,.2+r()*.08,.18,BOOKC[Math.floor(r()*BOOKC.length)],xx,.05,0,.003);xx+=.045;}}else if(t<.5){add(g,geo('svase3',()=>{const pts=[[0,0],[.05,0],[.07,.06],[.05,.16],[.03,.2],[.035,.24],[0,.24]].map(([a,b])=>new THREE.Vector2(a,b));return new THREE.LatheGeometry(pts,16);}),mat(['#E9E1D3','#C77E82','#2E4A7A','#C9973E','#9AA88A'][Math.floor(r()*5)],{rough:.3}),xx+.06,.05,0);xx+=.16;}
   else if(t<.65){PL.pot(g,xx+.07,.05,0,.06,.08,'terracotta');PL.fern(g,xx+.07,.13,0,.2);xx+=.16;}else if(t<.78){add(g,geo('cndl',()=>new THREE.CylinderGeometry(.025,.025,.16,10)),mat('#F6EFE3'),xx+.04,.13,0);add(g,geo('fl2',()=>{const q=new THREE.SphereGeometry(.013,8,6);q.scale(1,1.8,1);return q;}),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.8,1.0)}),xx+.04,.23,0,false);xx+=.1;}
   else if(t<.9){box(g,.18,.22,.02,'#262119',xx+.1,.05,-.06,.004);add(g,new THREE.PlaneGeometry(.14,.18),mat('#fff',{map:photo(Math.floor(r()*8)),rough:.9}),xx+.1,.16,-.048,false);xx+=.22;}else{add(g,geo('bowl3',()=>new THREE.SphereGeometry(.08,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2)),mat('#D9967A',{side:DS}),xx+.08,.13,0,false);xx+=.18;}}
  const lt=add(g,new THREE.BoxGeometry(w-.1,.01,.02),new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,1.5,1.1)}),0,-.03,.1,false);return g;};
 const cove=(p,x,y,z,len,ry=0)=>{const m=add(p,new THREE.BoxGeometry(len,.025,.03),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.6,1.1)}),x,y,z,false);m.rotation.y=ry;const glow=canvas(32,128,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'rgba(255,210,150,.5)');gr.addColorStop(1,'rgba(255,210,150,0)');c.fillStyle=gr;c.fillRect(0,0,w,h);});const pl=add(p,new THREE.PlaneGeometry(len,1.4),new THREE.MeshBasicMaterial({map:glow,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),x,y-.7,z,false);pl.rotation.y=ry;pl.position.x+=Math.sin(ry)*.02;pl.position.z+=Math.cos(ry)*.02;};

 /* ===== shell ===== */
 box(B,W+1.3,.28,D+1.3,'#C9B79C',0,-.78,0,.08);box(B,W+.7,.5,D+.7,'#D6C8B4',0,-.5,0,.16);
 const tile=canvas(256,256,(c,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#E9E1D3':'#2C4A3E';c.fillRect(x*32,y*32,32,32);}for(let i=0;i<1200;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'0,0,0'},.06)`;c.fillRect(rnd()*w,rnd()*h,2,2);}},{rep:[6,3]});
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:tile,rough:.4}),-6.5,.04,0,false);add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.55}),6.5,.04,0,false);
 box(B,W,.42,D,'#E6DCCB',0,F-.42,0,.05);box(B,W,.5,.18,'#DDD1BE',0,F-.46,D/2-.05,.05);
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.herringDark,rough:.5}),-6.5,F+.04,0,false);add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.carpet,rough:1}),6.5,F+.04,0,false);
 const shell=mat('#F1EBE0',{map:plasterTex('#F1EBE0'),bump:.05});box(B,W,TOP,.3,shell,0,0,BACK+.15,.04);box(B,.3,TOP,D,shell,-W/2+.15,0,0,.04);box(B,.3,TOP,D,shell,W/2-.15,0,0,.04);
 box(B,.22,F-.42,D-1.6,'#F1EBE0',0,.08,-.8,.03);box(B,.22,TOP-F-.1,D-1.6,'#F1EBE0',0,F+.08,-.8,.03);box(B,W+.5,.5,D+.5,'#E6DCCB',0,TOP,0,.1);
 const H0=F-.42,H1=TOP-F;

 /* ===== OUTSIDE ===== */
 // ground floor: a green Victorian shopfront on both sides (pilasters with corbels, a deep fascia with gold serif lettering,
 // arched multi-pane windows full of posters and postcards, a stallriser); upstairs: cream stucco, sash windows, a pediment
 const stucco=mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#EFE6D6';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32){c.fillStyle='rgba(150,130,100,.22)';c.fillRect(0,y,w,2);}},{rep:[6,3]}),bump:.1,rough:.8});
 const posterTex=(i)=>canvas(128,160,(c,w,h)=>{c.fillStyle=['#F2C14E','#F7F3EA','#BFE3EA','#F4B6C2'][i%4];c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`700 20px Olivera,Georgia,serif`;c.textAlign='center';c.fillText(['YOU\'RE','SAVE THE','FREE','DAY 1'][i%4],w/2,34);c.fillText(['INVITED','DATE','3 DAYS','LIVE'][i%4],w/2,58);c.fillStyle=['#C9282E','#2C5E4A','#C77E82','#2E4A7A'][i%4];c.beginPath();c.arc(w/2,104,26,0,7);c.fill();});
 const glassIn=(view)=>canvas(256,320,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#FFE6BE');g.addColorStop(1,'#E2B880');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<10;i++){c.save();c.translate(20+(i%4)*60,40+Math.floor(i/4)*90);c.rotate((rnd()-.5)*.2);c.fillStyle=['#F2C14E','#F7F3EA','#BFE3EA','#F4B6C2','#C9E3B3'][i%5];c.fillRect(0,0,44,58);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(6,10,30,4);c.fillRect(6,20,24,3);c.restore();}});
 for(const side of [-1,1]){const x=side*(W/2+.15),ry=side<0?-Math.PI/2:Math.PI/2;
  box(B,.2,F+.1,D+.5,green,x+side*.05,0,0,.03);
  for(const z of [-2.6,1.6]){cityWindow(B,x+side*.08,.75,z,2.4,2.6,ry,{arch:true,cols:4,rows:3,shaft:false,frame:GREEN,view:glassIn()});box(B,.32,.75,2.7,green2,x+side*.18,0,z,.04);}
  for(const z of [-4.75,-.5,3.85]){box(B,.42,F-.4,.42,green2,x+side*.22,.1,z,.04);box(B,.5,.4,.5,brass,x+side*.24,F-1.05,z,.06);add(B,new THREE.SphereGeometry(.12,12,8),green2,x+side*.42,F-.55,z);}
  box(B,.4,.9,D+.8,green,x+side*.25,F-.5,0,.04);box(B,.46,.08,D+.9,brass,x+side*.27,F-.52,0,.01);box(B,.46,.08,D+.9,brass,x+side*.27,F+.36,0,.01);
  const fs=add(B,new THREE.PlaneGeometry(D-.2,.66),mat('#fff',{map:sign('THE POST OFFICE',{size:78}),rough:.35}),x+side*.46,F-.05,0,false);fs.rotation.y=ry;
  // upstairs: stucco, sash windows with shutters and window boxes, a cornice and a pediment
  box(B,.18,H1+.4,D+.5,stucco,x+side*.06,F,0,.03);
  for(const z of [-2.8,0,2.8]){cityWindow(B,x+side*.1,F+.7,z,1.2,2.2,ry,{cols:2,rows:3,shaft:false,frame:'#F7F3EA',view:gardenView(z+5)});for(const k of [-1,1]){const sh=box(B,.06,2.2,.55,green2,x+side*.18,F+.7,z+k*.9,.01);}
   const wb=new THREE.Group();wb.position.set(x+side*.32,F+.55,z);B.add(wb);box(wb,.26,.22,1.3,'#B06A4A',0,-.2,0,.03);for(let i=0;i<7;i++)PL.bigBloom(wb,(rnd()-.5)*.1,.04,-.55+i*.18,['#C9282E','#F7F3EA','#E86A9A'][i%3],1.0,V(side,.8,0));}
  box(B,.5,.3,D+.9,cream,x+side*.14,TOP-.25,0,.04);for(let i=0;i<11;i++)box(B,.2,.16,.12,cream,x+side*.3,TOP-.42,-5+i*1.0,.02);
  const ped=new THREE.Shape();ped.moveTo(-2.4,0);ped.lineTo(2.4,0);ped.lineTo(0,1.1);ped.closePath();const pg=add(B,new THREE.ExtrudeGeometry(ped,{depth:.3,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:2}),cream,x+side*.05,TOP+.05,0,false);pg.rotation.y=ry;
  const pl=add(B,new THREE.PlaneGeometry(1.6,.4),mat('#fff',{map:sign('EST. DAY 1',{bg:CREAM,fg:'#5A4A32',size:62,w:512,h:128}),rough:.5}),x+side*.38,TOP+.42,0,false);pl.rotation.y=ry;}
 // the front corner: a hanging oval sign, a red pillar box, an A-board, a gas lamp
 {const g=new THREE.Group();g.position.set(-W/2-.55,F+.6,D/2-.3);B.add(g);box(g,1.0,.05,.05,ink,-.45,0,0,.01);const sc=add(g,new THREE.TorusGeometry(.14,.015,6,16,Math.PI*1.5),ink,-.25,-.1,0,false);
  const ov=canvas(256,320,(c,w,h)=>{c.fillStyle='#C9282E';c.beginPath();c.ellipse(w/2,h/2,w/2-6,h/2-6,0,0,7);c.fill();c.strokeStyle='#E8C774';c.lineWidth=8;c.stroke();c.fillStyle='#F7F3EA';c.font=`700 52px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('POST',w/2,h/2-10);c.fillText('OFFICE',w/2,h/2+50);});
  for(const k of [1,-1]){const m=add(g,new THREE.PlaneGeometry(.75,.95),mat('#fff',{map:ov,transparent:true,alphaTest:.5,side:DS}),-.7,-.6,k*.02,false);m.rotation.y=Math.PI/2+(k<0?Math.PI:0);}}
 const pillar=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);B.add(g);const red=mat('#C9282E',{rough:.35});add(g,new THREE.CylinderGeometry(.32,.34,1.2,24),red,0,.6,0);add(g,new THREE.CylinderGeometry(.38,.38,.12,24),red,0,1.26,0);add(g,geo('pcap',()=>{const q=new THREE.SphereGeometry(.36,24,10,0,Math.PI*2,0,Math.PI/2);q.scale(1,.5,1);return q;}),red,0,1.32,0);add(g,new THREE.CylinderGeometry(.36,.38,.22,24),mat('#1E1C1E'),0,.11,0);box(g,.34,.05,.06,'#1E1C1E',0,.98,.31,.01);const pl=add(g,new THREE.PlaneGeometry(.24,.14),mat('#F7F3EA'),0,.75,.335,false);};
 pillar(-W/2-1.1,3.6);pillar(W/2+1.1,3.6);
 {const g=new THREE.Group();g.position.set(-W/2-1.4,0,1.6);g.rotation.y=-1.2;B.add(g);const t=canvas(160,256,(c,w,h)=>{c.fillStyle='#F3E6CC';c.fillRect(0,0,w,h);c.fillStyle='#2C5E4A';c.font=`700 34px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('Invites',w/2,60);c.fillText('go out',w/2,100);c.fillText('today',w/2,140);c.fillStyle='#C9282E';c.font=`italic 600 26px 'Fraunces',Georgia,serif`;c.fillText('Day 1 soon',w/2,200);});
  for(const k of [-1,1]){const pn=new THREE.Group();pn.rotation.x=k*.2;g.add(pn);box(pn,.6,.95,.04,'#1E1C1E',0,0,0,.01);add(pn,new THREE.PlaneGeometry(.5,.8),mat('#fff',{map:t}),0,.47,k*.025,false).rotation.y=k>0?0:Math.PI;}}
 // upstairs back wall: a painted sign; the roof: a mail chute box and the envelope flock
 {const gs=canvas(1024,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.globalAlpha=.75;c.fillStyle='#F3E6CC';c.font=`700 92px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('INVITES & REMINDERS',w/2,110);c.font=`italic 600 54px 'Fraunces',Georgia,serif`;c.fillText('sent on time, every time',w/2,190);});
  box(B,W+.4,TOP,.16,mat('#fff',{map:brickOut(),bump:.2}),0,0,BACK-.06,.03);const gp=add(B,new THREE.PlaneGeometry(9,2.25),new THREE.MeshStandardMaterial({map:gs,transparent:true,roughness:1}),0,6.2,BACK-.15,false);gp.rotation.y=Math.PI;}
 {const R=new THREE.Group();R.position.y=TOP+.5;B.add(R);box(R,W+.2,.5,.3,cream,0,0,D/2,.04);box(R,W+.2,.5,.3,cream,0,0,BACK,.04);for(const x of [-6,6]){box(R,1.6,1.4,1.6,green,x,0,-1.5,.06);add(R,new THREE.ConeGeometry(1.25,.7,4),mat('#5E6875',{rough:.5}),x,1.75,-1.5).rotation.y=Math.PI/4;const t=add(R,new THREE.PlaneGeometry(1.2,.3),mat('#fff',{map:sign('OUTGOING',{size:66,w:512,h:128})}),x,.9,-.69,false);}
  const big=canvas(1024,160,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#E8C774';c.font=`700 130px Olivera,Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('POST',w/2,h/2+8);});const lt=new THREE.Mesh(new THREE.PlaneGeometry(4.0,.65),new THREE.MeshBasicMaterial({map:big,transparent:true,side:DS,color:new THREE.Color(1.3,1.2,1.0)}));lt.position.set(0,1.0,D/2-.4);R.add(lt);for(const x of [-1.6,1.6])box(R,.05,.8,.05,'#1E1C1E',x,0,D/2-.45,.005);
  for(let i=0;i<26;i++){const m=new THREE.Mesh(geo('envfly',()=>new THREE.PlaneGeometry(.32,.2)),envMat(i));const lane=(i%6);m.userData={o:i/26,lane,side:i%2?1:-1};R.add(m);A.flock.push(m);}}

 /* ================= COUNTER HALL ================= */
 const ch=new THREE.Group();B.add(ch);
 const wains=mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#8A4E2C';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle=`hsl(22,${42+(x%5)}%,${32+((x*3)%8)}%)`;c.fillRect(x,0,30,h);c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x+30,0,2,h);}},{rep:[6,1]}),rough:.4});
 wallPlane(ch,12.6,H0-1.6,-6.6,1.5,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#E9E1D3';c.fillRect(0,0,w,h);}));add(ch,new THREE.PlaneGeometry(12.6,1.4),wains,-6.6,.8,BACK+.32,false);box(ch,12.6,.06,.08,'#5A3424',-6.6,1.5,BACK+.36,.01);
 wallPlane(ch,D-.4,H0-1.6,-W/2+.31,1.5,0,Math.PI/2,canvas(64,64,(c,w,h)=>{c.fillStyle='#E9E1D3';c.fillRect(0,0,w,h);}));{const m=add(ch,new THREE.PlaneGeometry(D-.4,1.4),wains,-W/2+.32,.8,0,false);m.rotation.y=Math.PI/2;}
 // the counter: green panelled front, brass grille teller windows, glass screens, a parcel scale, stamps, forms, a till, a bell
 {const g=new THREE.Group();g.position.set(-6.6,.09,-2.4);ch.add(g);box(g,8.0,1.05,.8,green,0,0,0,.03);for(let i=0;i<8;i++){box(g,.85,.6,.02,green2,-3.5+i*1.0,.22,.41,.01);box(g,.85,.03,.03,brass,-3.5+i*1.0,.86,.42,.003);}box(g,8.2,.06,.95,'#5A3424',0,1.05,.05,.02);
  box(g,8.0,1.4,.05,green,0,2.3,-.1,.02);const t=add(g,new THREE.PlaneGeometry(7.6,.32),mat('#fff',{map:sign('POSTAL SERVICES · STAMPS · PARCELS · INVITES',{bg:'#EDE4D2',fg:'#262119',size:46,font:"'Fraunces',Georgia,serif",border:'#262119'})}),0,3.25,-.06,false);
  for(let w=0;w<3;w++){const wx=-2.6+w*2.6;add(g,new THREE.PlaneGeometry(1.6,1.1),new THREE.MeshPhysicalMaterial({color:'#E8F2F4',transparent:true,opacity:.18,roughness:.03,side:DS,depthWrite:false}),wx,1.65,-.08,false);for(let i=0;i<12;i++)box(g,.018,1.1,.018,brass,wx-.75+i*.137,1.1,-.06,.002);box(g,1.7,.05,.05,brass,wx,2.2,-.06,.005);box(g,1.7,.05,.05,brass,wx,1.1,-.06,.005);
   const n=add(g,new THREE.PlaneGeometry(.6,.14),mat('#fff',{map:sign(['STAMPS','PARCELS','INVITES'][w],{bg:'#1E1C1E',fg:'#E8C774',size:70,w:512,h:128})}),wx,2.33,-.06,false);}
  // on the counter
  const sc=new THREE.Group();sc.position.set(-3.4,1.11,.1);g.add(sc);box(sc,.36,.2,.3,'#2C8C7A',0,0,0,.04);add(sc,new THREE.CylinderGeometry(.16,.16,.04,24),mat('#F7F3EA'),0,.32,.06,false).rotation.x=Math.PI/2;add(sc,new THREE.TorusGeometry(.16,.02,6,24),brass,0,.32,.08,false);box(sc,.4,.03,.34,'#BFC3C7',0,.2,0,.004);parcel(sc,0,.23,0,.26,.14,.2,1);
  box(g,.4,.18,.3,'#2C2A30',2.9,1.11,.05,.03);box(g,.36,.1,.2,'#1E1C1E',2.9,1.29,-.05,.01);add(g,geo('bell',()=>new THREE.SphereGeometry(.06,14,8,0,Math.PI*2,0,Math.PI/2)),brass,1.3,1.11,.25);
  for(let i=0;i<5;i++){const f=box(g,.24,.01,.32,['#F7F3EA','#F4B6C2','#BFE3EA'][i%3],-.6+i*.07,1.11+i*.006,.2,.002);f.rotation.y=(rnd()-.5)*.4;}
  for(let i=0;i<4;i++){const st=add(g,new THREE.PlaneGeometry(.06,.07),mat(['#C9282E','#2E4A7A','#2C5E4A','#C9973E'][i]),.4+i*.08,1.115,.3,false);st.rotation.x=-Math.PI/2;}
  const ol=new THREE.Group();ol.position.set(2.0,2.5,-.04);g.add(ol);box(ol,.02,.4,.02,'#C9A27A',0,0,0,.003);add(ol,new THREE.PlaneGeometry(.6,.36),mat('#fff',{map:canvas(256,160,(c,w,h)=>{c.fillStyle='#D9B68A';c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`700 40px Caveat,cursive`;c.textAlign='center';c.fillText('Back in 5',w/2,70);c.font=`600 26px Caveat,cursive`;c.fillText('(sending invites)',w/2,112);})}),0,-.2,.01,false);}
 // stools for the clerks, a queue rope with brass posts
 for(const x of [-9.2,-6.6,-4.0])chair(ch,x,.09,-3.4,0,'#5A3424',{type:'stool'});
 for(let i=0;i<4;i++){const x=-11+i*1.1;add(ch,new THREE.CylinderGeometry(.04,.06,.9,10),brass,x,.54,0);add(ch,new THREE.CylinderGeometry(.16,.16,.04,16),brass,x,.11,0);if(i<3){const r=add(ch,new THREE.TorusGeometry(.5,.03,6,16,Math.PI),mat('#8E1E2E'),x+.55,.95,0,false);r.rotation.z=Math.PI;}}
 // the PO box wall on the left: brass boxes with little windows and dials
 {const pob=canvas(512,512,(c,w,h)=>{c.fillStyle='#3A2A20';c.fillRect(0,0,w,h);for(let y=0;y<10;y++)for(let x=0;x<10;x++){const px=6+x*50.6,py=6+y*50.6;c.fillStyle='#B8902E';c.fillRect(px,py,46,46);c.fillStyle='#8A6A20';c.fillRect(px+4,py+4,38,38);c.fillStyle='#2A2A2A';c.fillRect(px+10,py+8,26,14);c.fillStyle='#E8D08A';c.beginPath();c.arc(px+23,py+32,6,0,7);c.fill();c.fillStyle='#F7F3EA';c.font='bold 9px sans-serif';c.fillText(100+y*10+x,px+12,py+44);}});
  box(ch,.3,3.0,4.0,'#3A2A20',-W/2+.45,.09,-2.4,.02);const m=add(ch,new THREE.PlaneGeometry(3.8,2.8),mat('#fff',{map:pob,rough:.35,metalness:.4}),-W/2+.61,1.6,-2.4,false);m.rotation.y=Math.PI/2;
  const t=add(ch,new THREE.PlaneGeometry(3.8,.3),mat('#fff',{map:sign('POST OFFICE BOXES',{bg:'#F7F3EA',fg:'#262119',size:66,border:'#262119'})}),-W/2+.62,3.27,-2.4,false);t.rotation.y=Math.PI/2;}
 // the card-catalogue chest with brass pulls, two drawers open; a corkboard "CORRESPONDENTS WANTED"; a brass wall letterbox
 {const g=new THREE.Group();g.position.set(-W/2+.65,.09,1.8);g.rotation.y=Math.PI/2;ch.add(g);const wd=mat('#fff',{map:woodTex('#7A3E22',2,'cat'),rough:.4});box(g,1.4,1.7,.55,wd,0,0,0,.03);
  for(let r=0;r<7;r++)for(let c2=0;c2<4;c2++){const open=(r===2&&c2===1)||(r===4&&c2===2);const dz=open?.25:0;box(g,.3,.2,.04,'#8A4A2A',-.5+c2*.33,.1+r*.22,.28+dz,.005);box(g,.1,.03,.03,brass,-.5+c2*.33,.2+r*.22,.31+dz,.003);if(open){box(g,.3,.18,.3,'#8A4A2A',-.5+c2*.33,.11+r*.22,.13+dz,.003);for(let k=0;k<5;k++)box(g,.26,.12,.005,'#F7F3EA',-.5+c2*.33,.15+r*.22,.02+dz+k*.05,.001);}}
  box(g,1.4,1.0,.05,'#7A3E22',0,1.95,-.2,.01);add(g,new THREE.PlaneGeometry(1.3,.9),mat('#fff',{map:canvas(256,192,(c,w,h)=>{c.fillStyle='#C69A64';c.fillRect(0,0,w,h);for(let i=0;i<300;i++){c.fillStyle='rgba(90,60,30,.25)';c.fillRect(rnd()*w,rnd()*h,2,2);}for(let i=0;i<7;i++){c.save();c.translate(20+(i%4)*58,20+Math.floor(i/4)*84);c.rotate((rnd()-.5)*.2);c.fillStyle=['#F7F3EA','#FFFBE8','#1E1C1E'][i%3];c.fillRect(0,0,44,64);c.restore();}}),rough:1}),0,2.45,-.17,false);
  add(g,new THREE.PlaneGeometry(1.3,.22),mat('#fff',{map:sign('CORRESPONDENTS WANTED',{bg:'#EDE4D2',fg:'#262119',size:58,font:"'Fraunces',Georgia,serif"})}),0,3.05,-.17,false);}
 {const g=new THREE.Group();g.position.set(-2.2,1.2,BACK+.38);ch.add(g);add(g,new RoundedBoxGeometry(.34,.5,.1,3,.03),brass,0,0,0);add(g,geo('lbtop',()=>{const q=new THREE.CylinderGeometry(.17,.17,.1,20,1,false,0,Math.PI);q.rotateX(Math.PI/2);q.rotateZ(Math.PI/2);return q;}),brass,0,.25,0);box(g,.2,.03,.02,'#1E1C1E',0,.1,.06,.004);add(g,new THREE.CircleGeometry(.05,12),mat('#8A6A20'),0,-.1,.051,false);}
 // a wall clock, enamel pendants, posters, a red letter box on a stand, sacks and parcels, a fragile crate
 {const cl=canvas(128,128,(c,w,h)=>{c.fillStyle='#FBF8F1';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle='#262119';c.font='bold 13px sans-serif';c.textAlign='center';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;c.fillText(i,64+Math.cos(a)*48,68+Math.sin(a)*48);}c.strokeStyle='#262119';c.lineWidth=4;c.beginPath();c.moveTo(64,64);c.lineTo(64,24);c.moveTo(64,64);c.lineTo(92,70);c.stroke();});
  const g=new THREE.Group();g.position.set(-9.4,3.1,BACK+.36);ch.add(g);add(g,new THREE.TorusGeometry(.38,.05,8,32),mat('#1E1C1E'),0,0,0,false);add(g,new THREE.CircleGeometry(.38,32),mat('#fff',{map:cl}),0,0,.01,false);}
 for(const x of [-9.2,-6.6,-4.0]){add(ch,geo('pcord',()=>new THREE.CylinderGeometry(.006,.006,1,4)),mat(BLACK),x,H0-.4,-1.6,false).scale.y=.8;add(ch,geo('enamel2',()=>new THREE.CylinderGeometry(.1,.38,.26,24,1,true)),new THREE.MeshStandardMaterial({color:'#1E1C1E',side:DS,roughness:.35}),x,H0-.9,-1.6);add(ch,geo('enamelIn',()=>new THREE.CircleGeometry(.36,24)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.0,1.8,1.4)}),x,H0-1.02,-1.6,false).rotation.x=Math.PI/2;const l=new THREE.PointLight('#FFE6C4',1.2,5,1.5);l.position.set(x,H0-1.2,-1.6);ch.add(l);}
 for(let i=0;i<3;i++)framed(ch,-12.2+i*.0,2.9,-1.4+i*.0,.5,.6,Math.PI/2,canvas(128,160,(c,w,h)=>{c.fillStyle=['#F2C14E','#BFE3EA','#F4B6C2'][i];c.fillRect(0,0,w,h);}),'#1E1C1E');
 for(let i=0;i<4;i++)framed(ch,-11.6+i*.0+(i*1.4),2.9,BACK+.36,.5,.65,0,posterTex(i),'#1E1C1E');
 for(let i=0;i<3;i++){const s=add(ch,geo('sack',()=>{const q=new THREE.SphereGeometry(.32,16,12);q.scale(1,1.3,.9);const ps=q.attributes.position;for(let k=0;k<ps.count;k++)if(ps.getY(k)>.25)ps.setX(k,ps.getX(k)*.5);q.computeVertexNormals();return q;}),mat('#C9B48E',{rough:1}),-1.4+i*.6,.45,3.6+(i%2)*.3);s.rotation.y=i;}
 for(let i=0;i<7;i++)parcel(ch,-3.4+(i%3)*.55,.09+Math.floor(i/3)*.32,3.9,.5,.3,.4,i,(rnd()-.5)*.4);
 {const cr=new THREE.Group();cr.position.set(-12,.09,4.2);ch.add(cr);box(cr,.8,.6,.6,mat('#fff',{map:woodTex('#B98A5E',2,'crate2')}),0,0,0,.02);const t=add(cr,new THREE.PlaneGeometry(.6,.16),mat('#fff',{map:sign('FRAGILE',{bg:'#C69A64',fg:'#262119',size:80,w:512,h:128}),transparent:true}),0,.35,.31,false);}
 PL.pot(ch,-.8,.09,-4.6,.32,.5,'cream');PL.monstera2(ch,-.8,.55,-4.6,1.0);PL.pot(ch,-12.3,.09,-4.6,.3,.5,'terracotta');PL.fiddle(ch,-12.3,.55,-4.6,2.0);
 rug(ch,-6.6,.09,1.2,5.0,2.4,X.persian);cove(ch,-6.6,H0-.08,BACK+.4,12.4);sconce(ch,-.15,2.4,-1.0,-Math.PI/2);sconce(ch,-.15,2.4,1.8,-Math.PI/2);
 const chl=new THREE.PointLight('#FFEBD0',1.4,10,1.4);chl.position.set(-7,2.8,1.5);ch.add(chl);

 /* ================= SORTING ROOM ================= */
 const so=new THREE.Group();B.add(so);
 wallPlane(so,12.6,H0-.1,6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#F3EEE4';c.fillRect(0,0,w,h);}));
 // the pigeonhole wall: a big oak grid, every cubby with letters leaning in, a sorting desk in front
 {const g=new THREE.Group();g.position.set(4.6,.09,BACK+.55);so.add(g);const oak=mat('#fff',{map:woodTex('#A0683E',3,'pigeon2'),rough:.45});const cols=16,rows=9,cw=.32,chh=.3,x0=-cols*cw/2;
  box(g,cols*cw+.1,.9,.75,oak,0,0,.1,.03);box(g,cols*cw+.2,.06,.85,'#7A4A2A',0,.9,.12,.01);const rl=box(g,cols*cw,.01,.04,'#F7F3EA',0,.93,.3,.002);
  box(g,cols*cw+.1,rows*chh+.1,.04,'#5A3A22',0,.96,-.18,.01);for(let i=0;i<=cols;i++)box(g,.02,rows*chh,.34,oak,x0+i*cw,.96,-.02,.002);for(let k=0;k<=rows;k++)box(g,cols*cw,.02,.34,oak,0,.96+k*chh,-.02,.002);
  const im=new THREE.InstancedMesh(geo('slot',()=>{const q=new THREE.PlaneGeometry(.22,.16);return q;}),new THREE.MeshStandardMaterial({map:envTex(0),side:DS,roughness:.8,color:'#fff'}),rows*cols*2);const mm=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),col=new THREE.Color();let n=0;
  for(let k=0;k<rows;k++)for(let i=0;i<cols;i++){const cnt=(i*7+k*3)%3;for(let j=0;j<cnt;j++){e.set(-.3-rnd()*.4,(rnd()-.5)*.3,(rnd()-.5)*.5);q.setFromEuler(e);mm.compose(V(x0+i*cw+cw/2+(j-.5)*.05,.96+k*chh+.1,-.05+j*.04),q,V(1,1,1));im.setMatrixAt(n,mm);im.setColorAt(n,col.set(ENVC[(i+k*3+j)%ENVC.length]));n++;}}
  im.count=n;g.add(im);box(g,cols*cw+.2,.08,.4,'#5A3A22',0,.96+rows*chh,0,.01);
  add(g,new THREE.PlaneGeometry(2.0,.3),mat('#fff',{map:sign('SORTED BY SEGMENT',{bg:'#1E1C1E',fg:'#E8C774',size:62,w:1024,h:128})}),0,.96+rows*chh+.3,.02,false);
  const ck=new THREE.Group();ck.position.set(1.6,.96+rows*chh+.08,0);g.add(ck);box(ck,.5,.26,.12,'#E9E6E1',0,0,0,.02);add(ck,new THREE.PlaneGeometry(.44,.18),mat('#fff',{map:sign('22:22',{bg:'#2A2A2E',fg:'#F7F3EA',size:96,w:256,h:96,font:'monospace'})}),0,.13,.061,false);
  PL.pot(g,-2.2,.96+rows*chh+.04,0,.13,.3,'cream');for(let i=0;i<3;i++){const c=add(g,geo('cap',()=>new THREE.SphereGeometry(.1,14,8,0,Math.PI*2,0,Math.PI/2)),mat('#F7F3EA'),-1.2+i*1.2,.96+rows*chh+.04,0,false);}
  add(g,geo('dish',()=>new THREE.SphereGeometry(.18,16,6,0,Math.PI*2,Math.PI/2,Math.PI/3)),mat('#BFC3C7',{metalness:.7,rough:.3,side:DS}),-1.8,1.1,.3,false);add(g,new THREE.CylinderGeometry(.06,.06,.16,12),mat('#F7F3EA'),-1.2,1.0,.35);}
 // the sorting table, cage trolleys of parcels, a hand truck, mail sacks, a mail screen
 {const g=new THREE.Group();g.position.set(6.4,.09,.6);so.add(g);box(g,3.2,.05,1.3,mat('#fff',{map:woodTex('#C69A64',3,'stable')}),0,.86,0,.02);for(const a of [-1,1])for(const b of [-1,1])box(g,.07,.86,.07,'#5A3A22',a*1.5,0,b*.55,.01);
  const im=new THREE.InstancedMesh(geo('slot',()=>null),envMat(3),60);const mm=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();for(let i=0;i<60;i++){e.set(-Math.PI/2,0,rnd()*6);q.setFromEuler(e);mm.compose(V(-1.3+rnd()*2.6,.89+(i%6)*.005,-.5+rnd()*1.0),q,V(1.3,1.3,1));im.setMatrixAt(i,mm);}g.add(im);
  for(let i=0;i<5;i++)box(g,.3,.16,.2,['#F7F3EA','#E9A0AE','#BFE3EA'][i%3],-1.0+i*.5,.89,.45,.01);macbook(g,1.1,.89,-.3,0,SCR.mail);}
 const cage=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,.09,z);g.rotation.y=ry;so.add(g);const st=mat('#BFC3C7',{metalness:.6,rough:.35});box(g,.9,.05,.7,st,0,.1,0,.01);for(const a of [-1,1])for(const b of [-1,1])add(g,new THREE.CylinderGeometry(.05,.05,.06,10),mat(BLACK),a*.4,.03,b*.3).rotation.x=Math.PI/2;
  for(let i=0;i<6;i++){box(g,.015,1.3,.015,st,-.44+i*.176,.15,-.34,.002);box(g,.015,1.3,.015,st,-.44+i*.176,.15,.34,.002);}for(let k=0;k<4;k++){box(g,.9,.015,.015,st,0,.15+k*.43,-.34,.002);box(g,.9,.015,.015,st,0,.15+k*.43,.34,.002);box(g,.015,.015,.7,st,-.45,.15+k*.43,0,.002);box(g,.015,.015,.7,st,.45,.15+k*.43,0,.002);}
  for(let i=0;i<6;i++)parcel(g,-.2+(i%2)*.4,.15+Math.floor(i/2)*.32,(i%3-1)*.1,.36,.28,.34,i,(rnd()-.5)*.3);};
 cage(10.4,-3.2,.3);cage(11.6,-1.8,-.2);
 {const g=new THREE.Group();g.position.set(9.0,.09,3.2);g.rotation.y=-.5;so.add(g);const bl=mat('#2E5A9A');box(g,.5,.04,.4,'#8C9096',0,.05,.1,.01);for(const k of [-1,1]){box(g,.04,1.3,.04,bl,k*.22,.05,-.1,.005);add(g,new THREE.CylinderGeometry(.09,.09,.05,14),mat(BLACK),k*.24,.09,-.14).rotation.z=Math.PI/2;}box(g,.48,.04,.04,bl,0,1.3,-.1,.005);for(let i=0;i<3;i++)parcel(g,0,.09+i*.3,.1,.42,.28,.34,i+1);}
 for(let i=0;i<4;i++){const s=add(so,geo('sack',()=>null),mat(['#C9B48E','#B8A07A'][i%2],{rough:1}),12.2,.45,1.0+i*.65);s.rotation.y=i;}
 {const g=new THREE.Group();g.position.set(W/2-.6,.09,-.6);g.rotation.y=-Math.PI/2;so.add(g);for(const [c,x] of [['#2E4A7A',-.6],['#C9282E',.6]]){const m=new THREE.Group();m.position.set(x,0,0);g.add(m);const mt=mat(c,{rough:.4});add(m,new RoundedBoxGeometry(.55,.95,.5,4,.08),mt,0,.6,0);add(m,geo('mbtop',()=>{const q=new THREE.CylinderGeometry(.25,.25,.55,20,1,false,0,Math.PI);q.rotateZ(Math.PI/2);q.rotateY(Math.PI/2);return q;}),mt,0,1.07,0);box(m,.4,.03,.04,'#1E1C1E',0,.92,.26,.005);for(const a of [-1,1])box(m,.06,.15,.06,'#1E1C1E',a*.2,0,0,.01);add(m,new THREE.PlaneGeometry(.3,.12),mat('#fff',{map:sign('POST',{bg:'#F7F3EA',fg:'#262119',size:80,w:256,h:96})}),0,.7,.252,false);}}
 // the clerk desk, lived in: paper stacks, a monitor, a desk fan, a mug of pens, binders, a calendar, a framed stitch, flag magnets
 {const g=new THREE.Group();g.position.set(11.6,.09,1.6);g.rotation.y=-Math.PI/2;so.add(g);box(g,2.2,.06,.8,mat('#fff',{map:woodTex('#B07A4F',3,'cdesk2')}),0,.76,0,.02);box(g,2.1,.76,.04,'#D9D3C7',0,0,.38,.005);for(const x of [-1.0,1.0])box(g,.06,.76,.75,'#D9D3C7',x,0,0,.005);
  for(let k=0;k<4;k++)bookStack(g,-.6+k*.35,.82,(k%2?.1:-.1),2+k%3,.9);const mon=new THREE.Group();mon.position.set(.5,.82,-.2);g.add(mon);box(mon,.1,.2,.1,'#2A2A2E',0,0,0,.01);box(mon,.6,.42,.04,'#2A2A2E',0,.2,0,.01);add(mon,new THREE.PlaneGeometry(.55,.36),screenMat(SCR.mail,256,160),0,.41,.025,false);
  const fan=new THREE.Group();fan.position.set(-.85,.82,-.2);g.add(fan);box(fan,.04,.3,.04,'#F7F3EA',0,0,0,.005);add(fan,new THREE.TorusGeometry(.17,.01,6,24),mat('#F7F3EA'),0,.42,0,false);for(let i=0;i<3;i++){const b=box(fan,.04,.15,.005,'#9AB6CF',0,.42,.0,.002);b.rotation.z=i*2.1;b.position.x=Math.sin(i*2.1)*.06;}A.fan=fan;
  add(g,new THREE.CylinderGeometry(.05,.05,.14,12),mat('#3C6E9A'),.95,.89,.2);for(let i=0;i<6;i++){const p=add(g,geo('pen3',()=>new THREE.CylinderGeometry(.006,.006,.2,5)),mat(['#C9282E','#262119','#2E4A7A'][i%3]),.95+(rnd()-.5)*.04,1.0,.2+(rnd()-.5)*.04,false);p.rotation.z=(rnd()-.5)*.4;}cup(g,.2,.82,.25,'#F7F3EA');}
 {const cal=canvas(160,200,(c,w,h)=>{c.fillStyle='#FFFFFF';c.fillRect(0,0,w,h);c.fillStyle='#2E5A9A';c.fillRect(0,0,w,40);c.fillStyle='#fff';c.font=`700 22px 'Fraunces',Georgia,serif`;c.textAlign='center';c.fillText('LAUNCH',w/2,28);c.strokeStyle='#C9CCD0';for(let r=0;r<5;r++)for(let k=0;k<7;k++)c.strokeRect(4+k*22,48+r*30,22,30);c.fillStyle='#C9282E';c.fillRect(4+3*22,48+3*30,66,30);});
  const p=add(so,new THREE.PlaneGeometry(.7,.9),mat('#fff',{map:cal}),W/2-.33,2.1,2.8,false);p.rotation.y=-Math.PI/2;framed(so,W/2-.33,2.9,1.4,.9,.55,-Math.PI/2,canvas(160,96,(c,w,h)=>{c.fillStyle='#F7F3EA';c.fillRect(0,0,w,h);for(let i=0;i<40;i++){c.fillStyle=['#C77E82','#8A9068','#F2C14E'][i%3];c.fillRect(10+(i%10)*14,20+Math.floor(i/10)*16,8,8);}}),'#8A6448');}
 cityWindow(so,W/2-.32,.8,-3.4,2.2,2.6,-Math.PI/2,{cols:3,rows:3,view:gardenView(14)});
 PL.pot(so,1.0,.09,4.4,.3,.5,'basket');PL.palm2(so,1.0,.6,4.4,2.2);hangingPlant(so,8.0,H0,3.4,.8);cove(so,6.6,H0-.08,BACK+.4,12.4);
 for(let i=0;i<6;i++)add(so,geo('tube',()=>new THREE.BoxGeometry(2.2,.04,.12)),new THREE.MeshBasicMaterial({color:new THREE.Color(1.9,1.9,1.8)}),2.6+(i%3)*3.6,H0-.06,-1.6+Math.floor(i/3)*3.2,false);
 const sol=new THREE.PointLight('#FFF3E2',1.4,10,1.4);sol.position.set(7,2.8,0);so.add(sol);
 for(let i=0;i<12;i++)box(so,1.1,.14,.5,mat('#fff',{map:woodTex('#6E5434',2,'pst3'),rough:.6}),.75,i*(F/12),3.2-i*.42,.03);

 /* ================= PARCEL LOFT ================= */
 const lf=new THREE.Group();lf.position.y=F;B.add(lf);
 wallPlane(lf,12.6,H1-.1,-6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#4E6A5A';c.fillRect(0,0,w,h);}));wallPlane(lf,D-.4,H1-.1,-W/2+.31,.09,0,Math.PI/2,canvas(64,64,(c,w,h)=>{c.fillStyle='#4E6A5A';c.fillRect(0,0,w,h);}));
 // shelving to the ceiling on the back wall, every shelf crammed with brown paper parcels tied with string
 {const g=new THREE.Group();g.position.set(-6.8,.09,BACK+.6);lf.add(g);const sg=mat('#5E7A6A',{rough:.5});const rows=6,rh=.68;box(g,11.4,rows*rh,.05,'#3E5A4A',0,0,-.28,.01);for(let i=0;i<=6;i++)box(g,.08,rows*rh,.6,sg,-5.7+i*1.9,0,0,.01);for(let k=0;k<=rows;k++)box(g,11.4,.05,.6,sg,0,k*rh,0,.005);
  for(let k=0;k<rows;k++){let x=-5.6;while(x<5.5){const w=.25+rnd()*.35,h=.15+rnd()*(rh-.25),d=.3+rnd()*.2;parcel(g,x+w/2,k*rh+.025,(rnd()-.5)*.08,w,h,d,Math.floor(rnd()*4),(rnd()-.5)*.2);if(rnd()<.35)parcel(g,x+w/2,k*rh+.025+h,0,w*.8,Math.min(.12,rh-h-.08),d*.8,Math.floor(rnd()*4));x+=w+.03;}}
  const lad=new THREE.Group();lad.position.set(-1.8,0,.5);lad.rotation.x=-.18;g.add(lad);for(const k of [-1,1])box(lad,.05,4.0,.05,ink,k*.25,0,0,.005);for(let i=0;i<11;i++)box(lad,.5,.03,.04,ink,0,.3+i*.35,0,.004);for(const k of [-1,1])add(lad,new THREE.CylinderGeometry(.05,.05,.04,12),mat(BLACK),k*.25,.02,0).rotation.z=Math.PI/2;box(g,11.4,.03,.03,brass,0,rows*rh-.1,.45,.004);}
 // a mountain of parcels piled on the top of the cashier booth; the cashier booth with brass bars
 {const g=new THREE.Group();g.position.set(-11.2,.09,.6);lf.add(g);box(g,2.2,1.1,1.5,green,0,0,0,.03);box(g,2.3,.06,1.6,'#5A3424',0,1.1,0,.01);for(let i=0;i<14;i++)box(g,.02,1.0,.02,brass,-1.0+i*.155,1.16,.7,.002);box(g,2.2,.05,.05,brass,0,2.16,.7,.004);box(g,2.2,.3,1.5,green,0,2.2,0,.02);
  add(g,new THREE.PlaneGeometry(1.2,.24),mat('#fff',{map:sign('CASHIER',{bg:GREEN,fg:'#E8C774',size:80,w:512,h:128})}),0,2.35,.76,false);for(let i=0;i<14;i++)parcel(g,-.8+(i%5)*.4,2.5+Math.floor(i/5)*.3,(rnd()-.5)*.6,.36+rnd()*.15,.24+rnd()*.1,.3,i,(rnd()-.5)*.6);}
 // a packing table with string, tape, paper, labels and a parcel being tied
 {const g=new THREE.Group();g.position.set(-6.8,.09,1.2);lf.add(g);box(g,3.0,.06,1.2,mat('#fff',{map:woodTex('#8A5A34',3,'pack')}),0,.86,0,.02);for(const a of [-1,1])for(const b of [-1,1])box(g,.07,.86,.07,'#5A3424',a*1.4,0,b*.5,.01);
  const roll=add(g,new THREE.CylinderGeometry(.12,.12,1.1,16),mat('#C9A27A'),-1.0,1.0,-.2,false);roll.rotation.z=Math.PI/2;const sh=add(g,new THREE.PlaneGeometry(1.0,.6),mat('#C9A27A',{rough:1,side:DS}),-.2,.895,0,false);sh.rotation.x=-Math.PI/2;
  parcel(g,.3,.89,0,.45,.22,.35,0,.2);add(g,new THREE.TorusGeometry(.08,.03,8,16),mat('#E9DCC2'),.9,.93,.2,false).rotation.x=Math.PI/2;add(g,new THREE.TorusGeometry(.05,.022,8,14),mat('#C9973E'),1.15,.91,-.25,false).rotation.x=Math.PI/2;
  for(let i=0;i<6;i++){const lb=box(g,.12,.005,.08,'#F7F3EA',.6+(i%3)*.15,.895,-.35+Math.floor(i/3)*.12,.001);}for(const x of [-.9,.9])chair(lf,-6.8+x,.09,2.15,Math.PI,'#C9B48E',{type:'stool'});}
 for(const x of [-9.8,-6.8,-3.8]){const c=new THREE.Group();c.position.set(x,H1-1.2,0);lf.add(c);add(c,geo('chc3',()=>new THREE.CylinderGeometry(.01,.01,1,4)),brass,0,.6,0,false);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;add(c,new THREE.CylinderGeometry(.01,.01,.4,4),brass,Math.cos(a)*.2,0,Math.sin(a)*.2,false).rotation.z=Math.PI/2;add(c,geo('globe3',()=>new THREE.SphereGeometry(.13,14,10)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.8,1.2)}),Math.cos(a)*.38,.08,Math.sin(a)*.38,false);}const l=new THREE.PointLight('#FFD8A8',1.0,5,1.5);c.add(l);}
 cityWindow(lf,-W/2+.32,.8,3.4,1.8,2.6,Math.PI/2,{arch:true,cols:3,rows:3,view:gardenView(17)});
 for(let i=0;i<5;i++){const s=add(lf,geo('sack',()=>null),mat('#C9B48E',{rough:1}),-1.2-(i%2)*.6,.45,3.6+Math.floor(i/2)*.6);s.rotation.y=i*1.3;}
 PL.pot(lf,-.8,.09,-4.6,.3,.5,'terracotta');PL.fern(lf,-.8,.58,-4.6,1.0);rug(lf,-6.8,.09,1.2,4.6,2.6,X.jute);
 const lfl=new THREE.PointLight('#FFEBD0',1.3,10,1.4);lfl.position.set(-7,2.8,1.6);lf.add(lfl);

 /* ================= CAMPAIGN DESK ================= */
 const cp=new THREE.Group();cp.position.y=F;B.add(cp);
 wallPlane(cp,12.6,H1-.1,6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#F2ECE2';c.fillRect(0,0,w,h);}));
 cityWindow(cp,W/2-.32,.6,-2.6,2.4,3.4,-Math.PI/2,{cols:3,rows:4,seed:31});cityWindow(cp,W/2-.32,.6,1.4,2.4,3.4,-Math.PI/2,{cols:3,rows:4,seed:37});
 for(const z of [-3.95,-1.25,.05,2.75]){const cg=new THREE.CylinderGeometry(.28,.34,3.6,12,1,true,0,Math.PI);const c=add(cp,cg,new THREE.MeshStandardMaterial({color:'#FBF6EE',transparent:true,opacity:.6,side:DS,roughness:1}),W/2-.5,.09+1.8,z,false);c.rotation.y=Math.PI/2;}
 // the big campaign wall: the send schedule as a stitched-paper board with envelopes pinned to days
 {const sb=canvas(1024,512,(c,w,h)=>{c.fillStyle='#EFE7D6';c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`700 40px Olivera,Georgia,serif`;c.fillText('The send schedule',30,56);const days=['D-14','D-10','D-7','D-5','D-3','D-1','DAY 1','DAY 2','DAY 3','CART'];days.forEach((d,i)=>{const x=30+i*98;c.fillStyle=i>=6?'#C9282E':'#2C5E4A';c.fillRect(x,80,88,30);c.fillStyle='#F7F3EA';c.font=`700 18px 'Fraunces',Georgia,serif`;c.textAlign='center';c.fillText(d,x+44,101);c.textAlign='left';
   for(let k=0;k<1+((i*5)%3);k++){c.save();c.translate(x+8,130+k*96);c.rotate((rnd()-.5)*.15);c.fillStyle=ENVC[(i+k)%ENVC.length];c.fillRect(0,0,74,54);c.strokeStyle='rgba(0,0,0,.25)';c.beginPath();c.moveTo(0,0);c.lineTo(37,30);c.lineTo(74,0);c.stroke();c.fillStyle='#C9282E';c.fillRect(56,4,12,14);c.restore();c.fillStyle='#262119';c.font=`600 16px Caveat,cursive`;c.fillText(['invite','reminder','story','bonus'][(i+k)%4],x+12,200+k*96);}});
   c.strokeStyle='#C9282E';c.lineWidth=3;c.setLineDash([8,6]);c.beginPath();c.moveTo(30,470);c.lineTo(w-30,470);c.stroke();});
  box(cp,7.8,3.0,.08,'#8A6448',5.8,.95,BACK+.36,.02);add(cp,new THREE.PlaneGeometry(7.6,2.85),mat('#fff',{map:sb,rough:.9}),5.8,.95+1.5,BACK+.41,false);}
 // the cluttered desk, after the real office: an L-shape, stacks of paper, binders, a monitor, a desk fan, plants, a mug, a calendar
 {const g=new THREE.Group();g.position.set(5.6,.09,-2.3);cp.add(g);const top=mat('#fff',{map:woodTex('#B07A4F',3,'cdesk3'),rough:.4});box(g,3.6,.06,.9,top,0,.76,0,.02);box(g,.9,.06,1.8,top,1.35,.76,.9,.02);box(g,3.5,.76,.04,'#D9D3C7',0,0,-.4,.005);
  for(let i=0;i<5;i++){const sx=-1.4+i*.45;for(let k=0;k<6+(i%3)*4;k++){const pp=box(g,.3,.008,.4,k%5===0?'#FFF7D6':'#FFFFFF',sx+(rnd()-.5)*.03,.82+k*.009,(rnd()-.5)*.03,.001);pp.rotation.y=(rnd()-.5)*.3;}}
  macbook(g,.6,.82,-.15,0,SCR.mail);const mon=new THREE.Group();mon.position.set(1.4,.82,.3);mon.rotation.y=-.6;g.add(mon);box(mon,.1,.2,.1,'#2A2A2E',0,0,0,.01);box(mon,.7,.46,.04,'#2A2A2E',0,.22,0,.01);add(mon,new THREE.PlaneGeometry(.64,.4),screenMat(SCR.sheet||SCR.slide,256,160),0,.45,.025,false);
  bookStack(g,-1.6,.82,.25,4,1.0);PL.pot(g,1.6,.82,1.2,.1,.14,'basket');PL.fern(g,1.6,.96,1.2,.35);cup(g,.1,.82,.3,'#3C6E9A');lamp(g,-.2,.82,-.3,'#F6EBD6','#C98F2E',.4);
  for(let i=0;i<4;i++)box(g,.28,.2,.22,['#BFE3EA','#F7F3EA','#C9E3B3','#F4B6C2'][i],1.4,.82+i*.0,1.6-i*.25,.02);
  officeChair(cp,5.6,.09,-1.4,Math.PI,'#3C6E9A');}
 // binders on a bookcase, a framed cross-stitch, a little flag of stickers, a globe, a radio
 {const g=new THREE.Group();g.position.set(1.0,.09,BACK+.55);cp.add(g);const wd=mat('#F4EEE2',{rough:.5});box(g,1.4,3.0,.45,'#EFE7D8',0,0,0,.02);for(let k=0;k<5;k++){box(g,1.34,.04,.42,wd,0,.05+k*.6,.02,.005);for(let i=0;i<7;i++)box(g,.14,.48,.32,['#3C9AA8','#BFE3EA','#F7F3EA','#C9E3B3','#3C9AA8','#F2C14E','#E9E1D3'][(i+k)%7],-.5+i*.17,.1+k*.6,.02,.01);}}
 framed(cp,3.2,3.4,BACK+.36,1.2,.6,0,canvas(192,96,(c,w,h)=>{c.fillStyle='#F7F3EA';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=['#C77E82','#8A9068','#F2C14E','#2E4A7A'][i%4];c.fillRect(8+(i%15)*12,14+Math.floor(i/15)*18,8,8);}}),'#8A6448');
 {const g=new THREE.Group();g.position.set(10.2,.09,2.6);cp.add(g);add(g,new THREE.CylinderGeometry(.35,.35,.7,20),mat('#fff',{map:woodTex('#8A6448',2,'stbl3')}),0,.35,0);add(g,new THREE.CylinderGeometry(.08,.12,.05,16),mat('#6E4A34'),0,.72,0);add(g,new THREE.SphereGeometry(.18,20,14),mat('#9CC3D8'),0,.98,0);}
 {const a=new THREE.Group();a.position.set(9.2,.09,3.6);a.rotation.y=Math.PI-.5;cp.add(a);const cm=mat('#fff',{map:X.boucle,bump:.5,rough:1});box(a,.95,.42,.9,cm,0,0,0,.18);box(a,.95,.7,.24,cm,0,.3,-.36,.12);[-.42,.42].forEach(x=>box(a,.18,.55,.9,cm,x,.2,0,.09));}
 PL.pot(cp,W/2-.8,.09,4.4,.34,.55,'basket');PL.monstera2(cp,W/2-.8,.6,4.4,1.1);PL.pot(cp,.9,.09,3.6,.3,.5,'cream');PL.olive(cp,.9,.55,3.6,2.0);hangingPlant(cp,7.4,H1,1.6,.9);
 cove(cp,6.6,H1-.15,BACK+.4,12.4);pendant(cp,5.6,H1,-2.0,1.4,'#2C5E4A');rug(cp,6.6,.09,.6,5.0,3.0,X.persian);
 const cpl=new THREE.PointLight('#FFF4E2',1.3,11,1.4);cpl.position.set(6.6,3.2,0);cp.add(cpl);
 for(let i=0;i<27;i++){const x=-12.5+i*.96;if(x>12.6)continue;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,25.2,.05,.06,BLACK,0,F+.95,D/2-.18,.02);

 A.spots={
  ines:{x:-9.2,y:.09,z:-3.4,ry:0,room:'counter',seat:.86,shot:'table'},
  wren:{x:-4.0,y:.09,z:-3.4,ry:0,room:'counter',seat:.86,shot:'table'},
  you:{x:-6.6,y:.09,z:-1.2,ry:Math.PI,room:'counter',shot:'board'},
  gus:{x:-10.4,y:.09,z:.5,ry:Math.PI*.6,room:'counter',shot:'front'},
  clem:{x:4.4,y:.09,z:BACK+1.45,ry:Math.PI,room:'sorting',shot:'board'},
  pip:{x:6.4,y:.09,z:1.5,ry:Math.PI,room:'sorting',shot:'table'},
  remy:{x:10.85,y:.09,z:1.6,ry:Math.PI/2,room:'sorting',seat:.6,shot:'remy'},
  bodhi:{x:-6.4,y:F+.09,z:2.15,ry:Math.PI,room:'loft',seat:.86,shot:'table'},
  otis:{x:-10.8,y:F+.09,z:1.75,ry:Math.PI,room:'loft',shot:'front'},
  dash:{x:5.6,y:F+.09,z:-1.45,ry:Math.PI,room:'campaign',seat:.6,shot:'desk'},
  noor:{x:3.6,y:F+.09,z:BACK+1.4,ry:Math.PI,room:'campaign',shot:'board'},
  suki:{x:9.0,y:F+.09,z:-.4,ry:-2.4,room:'campaign',shot:'front'}};
 return A;}

export function stepPost(A,t){if(A.fan)A.fan.children.forEach((c,i)=>{if(i>1)c.rotation.z+=.25;});
 if(A.flock)A.flock.forEach(m=>{const u=m.userData,k=(t*.07+u.o)%1;const sx=u.side*(1+u.lane*.6);m.position.set(-6+(u.o*12)%12+Math.sin(k*3+u.lane)*.6+sx*k*14,1.5+k*9+Math.sin(k*9+u.lane)*.4,-1.5+k*(14+u.lane*2));m.rotation.set(Math.sin(t*3+u.o*9)*.6,t*.8+u.o*6,Math.cos(t*2.6+u.o*7)*.5);m.scale.setScalar(1-k*.4);m.visible=k>.02;});}
