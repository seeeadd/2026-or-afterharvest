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
import {P,rnd,canvas,woodTex,plasterTex,mat,crystalMat,geo,rbox,add,box} from './kit.js?v=1203020521';
import * as PL from './plants.js?v=1203020521';
import {tx,screenMat,chair,rug,pendant,track,BLACK,SCR} from './building.js?v=1203020521';
import {cityWindow,bookStack,cup,laptop,lamp,framed,photo,hangingPlant,officeChair,macbook,ipad,wallPlane,BOOKC} from './planning_in.js?v=1203020521';
import {gardenView,planks,brickOut,paper} from './offer.js?v=1203020521';
import {buildPostExterior,stepPostExterior} from './post_ext.js?v=1203020521';

export const W=26,D=11,F=4.4,BACK=-D/2,TOP=2*F;
const UPV=new THREE.Vector3(0,1,0);const FONT="'Fraunces',Georgia,serif";const V=(x,y,z)=>new THREE.Vector3(x,y,z);const DS=THREE.DoubleSide;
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
 const tile=canvas(512,512,(c,w,h)=>{c.fillStyle='#F6F1E8';c.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=0;x<16;x++){c.fillStyle=(x+y)%2?'#F6F1E8':'#D5E2D6';c.fillRect(x*32,y*32,32,32);}c.strokeStyle='rgba(150,140,120,.25)';c.lineWidth=1;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.stroke();c.beginPath();c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke();}for(let i=0;i<2400;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'120,110,90'},.05)`;c.fillRect(rnd()*w,rnd()*h,2,2);}},{rep:[3,1.5]});
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:tile,rough:.35}),-6.5,.04,0,false);
 {const md=canvas(512,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h/2);c.fillStyle='#FBF7EF';c.beginPath();c.arc(0,0,250,0,7);c.fill();c.lineWidth=14;c.strokeStyle='#5E8F7A';c.stroke();c.lineWidth=5;c.strokeStyle='#C9973E';c.beginPath();c.arc(0,0,224,0,7);c.stroke();
   for(let i=0;i<16;i++){c.save();c.rotate(i/16*Math.PI*2);c.fillStyle=i%2?'#E9A0AE':'#8DB2D8';c.beginPath();c.moveTo(0,-212);c.lineTo(20,-150);c.lineTo(-20,-150);c.fill();c.restore();}
   c.fillStyle='#F3E6CC';c.fillRect(-120,-80,240,160);c.strokeStyle='#7A4A34';c.lineWidth=10;c.strokeRect(-120,-80,240,160);c.beginPath();c.moveTo(-120,-80);c.lineTo(0,18);c.lineTo(120,-80);c.stroke();c.fillStyle='#C9282E';c.beginPath();c.arc(0,18,26,0,7);c.fill();});
  const m=add(B,new THREE.CircleGeometry(2.0,48),new THREE.MeshStandardMaterial({map:md,transparent:true,roughness:.3}),-6.6,.086,1.7,false);m.rotation.x=-Math.PI/2;}
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.55}),6.5,.04,0,false);
 // upstairs: a full floor over the sorting room; over the hall only a gallery along the back (the hall is double height)
 const GZ=BACK+3.2,GX0=-10.9;
 box(B,13,.42,D,'#EFE8DC',6.5,F-.42,0,.05);box(B,13,.5,.18,'#EAE2D4',6.5,F-.46,D/2-.05,.05);
 box(B,-GX0,.42,3.2,'#EFE8DC',GX0/2,F-.42,BACK+1.6,.05);box(B,-GX0,.5,.16,'#FBF8F2',GX0/2,F-.48,GZ+.02,.03);box(B,-GX0,.05,.05,'#C9A24B',GX0/2,F-.3,GZ+.11,.005);
 add(B,rbox(13-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.55}),6.5,F+.04,0,false);add(B,rbox(-GX0-.02,.08,3.18,.02),mat('#fff',{map:X.oak,rough:.55}),GX0/2,F+.04,BACK+1.6,false);
 const shell=mat('#F6F1E8',{map:plasterTex('#F6F1E8'),bump:.05});box(B,W,TOP,.3,shell,0,0,BACK+.15,.04);box(B,.3,TOP,D,shell,-W/2+.15,0,0,.04);box(B,.3,TOP,D,shell,W/2-.15,0,0,.04);
 box(B,.22,F-.42,D-1.6,'#F6F1E8',0,.08,-.8,.03);box(B,W+.5,.5,D+.5,'#F4EFE6',0,TOP,0,.1);
 // upstairs, between the hall void and the campaign desk: a white crittall glass wall with an open door off the gallery
 {const gm=new THREE.MeshPhysicalMaterial({color:'#EAF4F6',transparent:true,opacity:.14,roughness:.04,side:DS,depthWrite:false}),fr=mat('#F7F3EA',{rough:.4});const z0=BACK,z1=3.9,d0=-4.95,d1=-3.75,y0=F+.09,yd=F+2.7;
  for(const [a,b2,lo] of [[z0,d0,y0],[d0,d1,yd],[d1,z1,y0]]){const p=add(B,new THREE.PlaneGeometry(b2-a,TOP-lo),gm,0,(TOP+lo)/2,(a+b2)/2,false);p.rotation.y=Math.PI/2;}
  for(let z=z0+.02;z<=z1+.01;z+=(z1-z0)/10){const door=z>d0+.05&&z<d1-.05;box(B,.08,TOP-(door?yd:y0),.07,fr,0,door?yd:y0,z,.005);}
  for(const y of [y0,F+1.3,yd,F+3.55,TOP-.06])for(const [a,b2] of (y<yd-.01?[[z0,d0],[d1,z1]]:[[z0,z1]]))box(B,.09,.06,b2-a,fr,0,y,(a+b2)/2,.005);
  for(const z of [d0,d1])box(B,.12,yd-y0,.1,fr,0,y0,z,.01);}
 const H0=F-.42,H1=TOP-F;

 /* ===== OUTSIDE (post_ext.js) ===== */
 const R=buildPostExterior(B,{W,D,F,TOP,BACK,A});
 const pillar=(x,z)=>{const g=new THREE.Group();g.position.set(x,0,z);B.add(g);const red=mat('#C9282E',{rough:.35});add(g,new THREE.CylinderGeometry(.32,.34,1.2,24),red,0,.6,0);add(g,new THREE.CylinderGeometry(.38,.38,.12,24),red,0,1.26,0);add(g,geo('pcap',()=>{const q=new THREE.SphereGeometry(.36,24,10,0,Math.PI*2,0,Math.PI/2);q.scale(1,.5,1);return q;}),red,0,1.32,0);add(g,new THREE.CylinderGeometry(.36,.38,.22,24),mat('#1E1C1E'),0,.11,0);box(g,.34,.05,.06,'#1E1C1E',0,.98,.31,.01);const pl=add(g,new THREE.PlaneGeometry(.24,.14),mat('#F7F3EA'),0,.75,.335,false);};
 pillar(-W/2-1.7,5.7);pillar(W/2+1.7,5.7);
 {const g=new THREE.Group();g.position.set(-W/2-1.9,.06,-.9);g.rotation.y=-1.3;B.add(g);const t=canvas(160,256,(c,w,h)=>{c.fillStyle='#F3E6CC';c.fillRect(0,0,w,h);c.fillStyle='#2C5E4A';c.font=`700 34px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('Invites',w/2,60);c.fillText('go out',w/2,100);c.fillText('today',w/2,140);c.fillStyle='#C9282E';c.font=`italic 600 26px 'Fraunces',Georgia,serif`;c.fillText('Day 1 soon',w/2,200);});
  for(const k of [-1,1]){const pn=new THREE.Group();pn.rotation.x=k*.2;g.add(pn);box(pn,.6,.95,.04,'#1E1C1E',0,0,0,.01);add(pn,new THREE.PlaneGeometry(.5,.8),mat('#fff',{map:t}),0,.47,k*.025,false).rotation.y=k>0?0:Math.PI;}}
 // upstairs back wall: a painted sign; the roof: a mail chute box and the envelope flock
 {const gs=canvas(1024,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.globalAlpha=.75;c.fillStyle='#F3E6CC';c.font=`700 92px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('INVITES & REMINDERS',w/2,110);c.font=`italic 600 54px 'Fraunces',Georgia,serif`;c.fillText('sent on time, every time',w/2,190);});
  box(B,W+.4,TOP,.16,mat('#fff',{map:brickOut(),bump:.2}),0,0,BACK-.06,.03);const gp=add(B,new THREE.PlaneGeometry(9,2.25),new THREE.MeshStandardMaterial({map:gs,transparent:true,roughness:1}),0,6.2,BACK-.15,false);gp.rotation.y=Math.PI;}
 {for(let i=0;i<26;i++){const m=new THREE.Mesh(geo('envfly',()=>new THREE.PlaneGeometry(.32,.2)),envMat(i));const lane=(i%6);m.userData={o:i/26,lane,side:i%2?1:-1};R.add(m);A.flock.push(m);}}

 /* ================= THE HALL (double height): the counter under the gallery, a spiral stair, a skylight ================= */
 const ch=new THREE.Group();B.add(ch);
 const sage=mat('#A9C4B2',{rough:.5}),sage2=mat('#C9DACD',{rough:.5}),cream2=mat('#FBF7EF',{rough:.5}),oakT=mat('#fff',{map:woodTex('#C69A64',3,'ctop'),rough:.4});
 const posterTex=(i)=>canvas(128,160,(c,w,h)=>{c.fillStyle=['#F2C14E','#F7F3EA','#BFE3EA','#F4B6C2'][i%4];c.fillRect(0,0,w,h);c.fillStyle='#262119';c.font=`700 20px Olivera,Georgia,serif`;c.textAlign='center';c.fillText(['YOU\'RE','SAVE THE','FREE','DAY 1'][i%4],w/2,34);c.fillText(['INVITED','DATE','3 DAYS','LIVE'][i%4],w/2,58);c.fillStyle=['#C9282E','#2C5E4A','#C77E82','#2E4A7A'][i%4];c.beginPath();c.arc(w/2,104,26,0,7);c.fill();});
 const stampTex=(i)=>canvas(256,320,(c,w,h)=>{c.fillStyle='#FBF8F1';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,0)';c.globalCompositeOperation='destination-out';for(let x=0;x<=w;x+=20){c.beginPath();c.arc(x,0,8,0,7);c.fill();c.beginPath();c.arc(x,h,8,0,7);c.fill();}for(let y=0;y<=h;y+=20){c.beginPath();c.arc(0,y,8,0,7);c.fill();c.beginPath();c.arc(w,y,8,0,7);c.fill();}c.globalCompositeOperation='source-over';
   const g=c.createLinearGradient(0,30,0,h-60);g.addColorStop(0,['#BFD6E6','#F6D39A','#F4B6C2'][i%3]);g.addColorStop(1,['#F2E3C8','#F7F3EA','#FBE7D6'][i%3]);c.fillStyle=g;c.fillRect(24,24,w-48,h-90);
   c.fillStyle=['#5E8F7A','#C77E82','#2E4A7A'][i%3];if(i%3===0){for(let k=0;k<3;k++){c.beginPath();c.moveTo(24,200-k*24);for(let x=24;x<=w-24;x+=12)c.lineTo(x,200-k*24-Math.sin(x*.04+k)*14);c.lineTo(w-24,h-66);c.lineTo(24,h-66);c.fill();}}
   else if(i%3===1){c.save();c.translate(w/2,140);c.rotate(-.2);c.fillStyle='#F7F3EA';c.fillRect(-60,-40,120,80);c.strokeStyle='#7A4A34';c.lineWidth=5;c.strokeRect(-60,-40,120,80);c.beginPath();c.moveTo(-60,-40);c.lineTo(0,8);c.lineTo(60,-40);c.stroke();c.restore();for(let k=0;k<6;k++){c.fillStyle='#E07A4E';c.beginPath();c.arc(60+k*28,60+Math.sin(k)*10,6,0,7);c.fill();}}
   else{c.beginPath();c.arc(w/2,150,60,0,7);c.fill();c.fillStyle='#F2C14E';c.beginPath();c.arc(w/2,150,30,0,7);c.fill();}
   c.fillStyle='#262119';c.font=`600 30px 'Fraunces',Georgia,serif`;c.textAlign='left';c.fillText(['3d','5d','1/-'][i%3],30,h-30);c.textAlign='right';c.font=`italic 500 22px 'Fraunces',Georgia,serif`;c.fillText(['Day one','Invites','Reminders'][i%3],w-30,h-30);});
 // a pale sage dado with a picture rail on every hall wall
 const dado=canvas(256,128,(c,w,h)=>{c.fillStyle='#C9DACD';c.fillRect(0,0,w,h);for(let x=8;x<w;x+=64){c.fillStyle='#D8E5DA';c.fillRect(x,16,48,h-32);c.strokeStyle='rgba(80,110,90,.35)';c.lineWidth=2;c.strokeRect(x,16,48,h-32);}},{rep:[1,1]});
 const dm=(w)=>{const t=dado.clone();t.repeat.set(w/1.6,1);t.needsUpdate=true;return mat('#fff',{map:t,rough:.6});};
 {const p1=add(ch,new THREE.PlaneGeometry(D-3.2,1.3),dm(D-3.2),-W/2+.31,.74,GZ/2+D/4+.0,false);p1.rotation.y=Math.PI/2;p1.position.z=(GZ+D/2)/2;p1.scale.x=1;
  const p2=add(ch,new THREE.PlaneGeometry(D-1.6,1.3),dm(D-1.6),-.12,.74,-.8,false);p2.rotation.y=-Math.PI/2;
  const p3=add(ch,new THREE.PlaneGeometry(-GX0,1.3),dm(-GX0),GX0/2,.74,BACK+.31,false);
  box(ch,.06,.08,D-3.2,oakT,-W/2+.34,1.38,(GZ+D/2)/2,.01);box(ch,.06,.08,D-1.6,oakT,-.15,1.38,-.8,.01);box(ch,-GX0,.08,.06,oakT,GX0/2,1.38,BACK+.34,.01);
  box(ch,.05,.06,D-3.2,mat('#C9A24B',{rough:.3,metalness:.7}),-W/2+.34,6.6,(GZ+D/2)/2,.005);}
 // the teller counter under the gallery: cream panels with sage insets, an oak top, brass grilles with arched windows
 {const g=new THREE.Group();g.position.set(-6.9,.09,-3.0);ch.add(g);const L=7.4;box(g,L,1.05,.8,cream2,0,0,0,.03);
  for(let i=0;i<7;i++){const x=-L/2+.55+i*1.05;box(g,.86,.62,.02,sage2,x,.22,.41,.01);box(g,.86,.03,.03,brass,x,.86,.42,.003);}
  box(g,L+.2,.07,.95,oakT,0,1.05,.05,.02);box(g,L,.12,.08,brass,0,.0,.41,.005);
  for(let w=0;w<3;w++){const wx=-2.5+w*2.5;
   for(let i=0;i<11;i++)box(g,.018,1.15,.018,brass,wx-.7+i*.14,1.12,-.06,.002);add(g,new THREE.TorusGeometry(.72,.025,6,24,Math.PI),brass,wx,2.27,-.06,false);for(let i=0;i<5;i++){const r=add(g,new THREE.CylinderGeometry(.01,.01,.7,4),brass,wx,2.27,-.06,false);r.rotation.z=(i-2)*.32;r.position.set(wx+Math.sin(-(i-2)*.32)*.35,2.27+Math.cos((i-2)*.32)*.35,-.06);}
   add(g,new THREE.PlaneGeometry(1.4,1.15),new THREE.MeshPhysicalMaterial({color:'#EEF6F6',transparent:true,opacity:.12,roughness:.03,side:DS,depthWrite:false}),wx,1.7,-.09,false);
   const n=add(g,new THREE.PlaneGeometry(.7,.16),mat('#fff',{map:sign(['STAMPS','PARCELS','INVITES'][w],{bg:'#FBF7EF',fg:'#2C5E4A',size:72,w:512,h:128,border:'#C9A24B'})}),wx,1.0+1.98,-.05,false);}
  for(const x of [-L/2,-1.25,1.25,L/2]){box(g,.14,2.85,.14,cream2,x,1.12,-.06,.02);box(g,.2,.12,.2,brass,x,2.62,-.06,.01);}
  const sb=add(g,new THREE.PlaneGeometry(L,.42),mat('#fff',{map:sign('POSTAL SERVICES · STAMPS · PARCELS · INVITES',{bg:'#5E8F7A',fg:'#FBF7EF',size:50,w:2048,h:128,font:"'Fraunces',Georgia,serif",weight:600})}),0,3.5,.0,false);
  // on the counter: a parcel scale, stamps, forms, a bell, a till, a postcard stand, a "back in 5" tag
  const sc=new THREE.Group();sc.position.set(-3.0,1.12,.1);g.add(sc);box(sc,.36,.2,.3,'#5E8F7A',0,0,0,.04);add(sc,new THREE.CylinderGeometry(.16,.16,.04,24),mat('#F7F3EA'),0,.32,.06,false).rotation.x=Math.PI/2;add(sc,new THREE.TorusGeometry(.16,.02,6,24),brass,0,.32,.08,false);box(sc,.4,.03,.34,'#BFC3C7',0,.2,0,.004);parcel(sc,0,.23,0,.3,.18,.24,1);
  box(g,.4,.18,.3,'#EFE8DC',2.9,1.12,.05,.03);box(g,.36,.1,.2,'#C9A24B',2.9,1.3,-.05,.01);add(g,geo('bell',()=>new THREE.SphereGeometry(.06,14,8,0,Math.PI*2,0,Math.PI/2)),brass,1.3,1.12,.25);
  for(let i=0;i<5;i++){const f=box(g,.24,.01,.32,['#F7F3EA','#F4B6C2','#BFE3EA'][i%3],-.6+i*.07,1.12+i*.006,.2,.002);f.rotation.y=(rnd()-.5)*.4;}
  for(let i=0;i<4;i++){const st=add(g,new THREE.PlaneGeometry(.07,.08),mat(['#C9282E','#2E4A7A','#2C5E4A','#C9973E'][i]),.4+i*.09,1.125,.3,false);st.rotation.x=-Math.PI/2;}
  for(const x of [-1.8,.2,2.2])PL.pot(g,x,1.12,-.25,.07,.1,'cream');}
 for(const x of [-8.7,-5.1])chair(ch,x,.09,-3.6,0,'#C69A64',{type:'stool'});
 // behind the tellers, under the gallery: shelves of stationery, a row of framed stamps, a big clock, globe pendants
 shelfObj(ch,-8.6,1.7,BACK+.45,0,3.0,3);shelfObj(ch,-5.2,1.7,BACK+.45,0,3.0,7);shelfObj(ch,-8.6,2.5,BACK+.45,0,3.0,11);shelfObj(ch,-5.2,2.5,BACK+.45,0,3.0,13);
 for(let i=0;i<5;i++)framed(ch,-10.2+i*.42,3.55,BACK+.33,.3,.38,0,stampTex(i),'#C9A24B');
 {const cl=canvas(128,128,(c,w,h)=>{c.fillStyle='#FBF8F1';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle='#262119';c.font=`600 14px 'Fraunces',Georgia,serif`;c.textAlign='center';for(let i=1;i<=12;i++){const a=i/12*Math.PI*2-Math.PI/2;c.fillText(i,64+Math.cos(a)*48,68+Math.sin(a)*48);}c.strokeStyle='#262119';c.lineWidth=4;c.beginPath();c.moveTo(64,64);c.lineTo(64,30);c.moveTo(64,64);c.lineTo(88,72);c.stroke();});
  const g=new THREE.Group();g.position.set(-3.6,3.1,BACK+.36);ch.add(g);add(g,new THREE.TorusGeometry(.4,.05,8,32),brass,0,0,0,false);add(g,new THREE.CircleGeometry(.4,32),mat('#fff',{map:cl}),0,0,.01,false);}
 const globe=new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.9,1.5)});
 for(const x of [-9.4,-6.9,-4.4]){add(ch,geo('gcord',()=>new THREE.CylinderGeometry(.008,.008,1,4)),brass,x,H0-.35,-4.2,false).scale.y=.7;add(ch,geo('gglobe',()=>new THREE.SphereGeometry(.17,16,12)),globe,x,H0-.85,-4.2,false);}
 cove(ch,GX0/2,H0-.05,GZ-.12,-GX0-.4);
 // the spiral stair up to the gallery: oak treads, a white iron frame, a brass handrail
 {const cx=-1.55,cz=-1.25,N=18,rr=1.05,sw=.33,aTop=Math.PI;const tr=mat('#fff',{map:woodTex('#C69A64',2,'spir'),rough:.45}),wi=mat('#F3EEE6',{rough:.4});
  add(ch,new THREE.CylinderGeometry(.08,.08,F+1.0,12),wi,cx,(F+1.0)/2+.09,cz);add(ch,new THREE.SphereGeometry(.12,12,8),brass,cx,F+1.12,cz);
  const rail=[];for(let i=0;i<N;i++){const a=aTop-(N-1-i)*sw,y=.09+(i+1)*(F/N);const g=new THREE.Group();g.position.set(cx,y-.04,cz);g.rotation.y=a;ch.add(g);
   box(g,.46,.06,rr,tr,0,0,rr/2+.05,.01);box(g,.06,.06,rr-.1,wi,0,-.06,rr/2+.05,.005);add(g,geo('bal',()=>new THREE.CylinderGeometry(.015,.015,.95,6)),wi,0,.5,rr+.02,false);
   rail.push(V(cx+Math.sin(a)*(rr+.02),y+.96,cz+Math.cos(a)*(rr+.02)));}
  rail.push(V(cx+Math.sin(aTop)*(rr+.02)-.2,F+1.05,GZ-.1));
  add(ch,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail),80,.035,8),brass,0,0,0,false);
  PL.pot(ch,cx-1.3,.09,cz+1.3,.26,.4,'cream');PL.olive(ch,cx-1.3,.5,cz+1.3,2.4);}
 // the round writing table in the middle of the hall: a brass lamp standard, forms, pens and stamp pads
 {const g=new THREE.Group();g.position.set(-7.6,.09,1.9);ch.add(g);add(g,new THREE.CylinderGeometry(1.0,1.0,.07,40),oakT,0,.92,0);add(g,new THREE.CylinderGeometry(.18,.32,.88,16),cream2,0,.44,0);add(g,new THREE.CylinderGeometry(.5,.55,.1,24),sage,0,.05,0);
  add(g,new THREE.CylinderGeometry(.04,.05,1.5,10),brass,0,1.7,0);for(let i=0;i<4;i++){const a=i/4*Math.PI*2+.4;add(g,geo('lglobe',()=>new THREE.SphereGeometry(.13,14,10)),globe,Math.sin(a)*.3,2.42,Math.cos(a)*.3,false);box(g,.3,.02,.02,brass,Math.sin(a)*.15,2.3,Math.cos(a)*.15,.002).rotation.y=a+Math.PI/2;}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const f=box(g,.22,.008,.3,['#F7F3EA','#F4B6C2','#BFE3EA','#F6D39A'][i%4],Math.sin(a)*.7,.96,Math.cos(a)*.7,.001);f.rotation.y=a+(rnd()-.5)*.4;}
  for(let i=0;i<3;i++){const a=i/3*Math.PI*2+.8;add(g,new THREE.CylinderGeometry(.05,.05,.08,12),mat('#262119'),Math.sin(a)*.45,1.0,Math.cos(a)*.45);box(g,.14,.03,.1,['#C9282E','#2E4A7A','#5E8F7A'][i],Math.sin(a+.4)*.45,.96,Math.cos(a+.4)*.45,.01);}}
 // a queue rope with brass posts
 for(let i=0;i<4;i++){const x=-10.6+i*.9;add(ch,new THREE.CylinderGeometry(.04,.06,.9,10),brass,x,.54,-1.0);add(ch,new THREE.CylinderGeometry(.16,.16,.04,16),brass,x,.11,-1.0);if(i<3){const r=add(ch,new THREE.TorusGeometry(.45,.03,6,16,Math.PI),mat('#C77E82'),x+.45,.95,-1.0,false);r.rotation.z=Math.PI;}}
 // a postcard carousel that turns
 {const g=new THREE.Group();g.position.set(-11.7,.09,4.3);ch.add(g);add(g,new THREE.CylinderGeometry(.3,.34,.06,20),mat('#2C5E4A'),0,.03,0);const sp=new THREE.Group();sp.position.y=.06;g.add(sp);A.spin=sp;add(sp,new THREE.CylinderGeometry(.025,.025,1.9,8),mat('#2C5E4A'),0,.95,0);
  for(let k=0;k<4;k++)for(let i=0;i<4;i++){const a=i/4*Math.PI*2;const p=add(sp,new THREE.PlaneGeometry(.22,.3),mat('#fff',{map:k%2?stampTex(i+k):posterTex(i+k),side:DS}),Math.sin(a)*.16,.45+k*.4,Math.cos(a)*.16,false);p.rotation.y=a;p.rotation.x=-.12;}
  add(sp,new THREE.SphereGeometry(.06,10,8),brass,0,1.95,0);}
 // the left wall: two double-height arched windows, the brass PO box wall between, big framed stamps above
 cityWindow(ch,-W/2+.32,.8,-1.05,1.9,6.0,Math.PI/2,{arch:true,cols:3,rows:7,frame:'#F7F3EA',view:gardenView(19)});cityWindow(ch,-W/2+.32,.8,3.5,1.9,6.0,Math.PI/2,{arch:true,cols:3,rows:7,frame:'#F7F3EA',view:gardenView(23)});
 {const pob=canvas(512,512,(c,w,h)=>{c.fillStyle='#E9DFC9';c.fillRect(0,0,w,h);for(let y=0;y<10;y++)for(let x=0;x<8;x++){const px=8+x*62,py=8+y*50;c.fillStyle='#C9A24B';c.fillRect(px,py,56,44);c.fillStyle='#B08A34';c.fillRect(px+4,py+4,48,36);c.fillStyle='#F5EBD0';c.fillRect(px+10,py+8,30,12);c.fillStyle='#E8D08A';c.beginPath();c.arc(px+24,py+30,6,0,7);c.fill();c.fillStyle='#262119';c.font='9px sans-serif';c.fillText(String(100+y*8+x),px+12,py+18);}});
  box(ch,.2,3.2,1.9,'#E9DFC9',-W/2+.4,1.4,1.25,.02);const m=add(ch,new THREE.PlaneGeometry(1.8,3.0),mat('#fff',{map:pob,rough:.35,metalness:.35}),-W/2+.51,1.4+1.6,1.25,false);m.rotation.y=Math.PI/2;
  const t=add(ch,new THREE.PlaneGeometry(1.8,.28),mat('#fff',{map:sign('P.O. BOXES',{bg:'#FBF7EF',fg:'#2C5E4A',size:70,w:512,h:128,border:'#C9A24B'})}),-W/2+.52,4.8,1.25,false);t.rotation.y=Math.PI/2;
  for(let i=0;i<2;i++)framed(ch,-W/2+.34,7.6,.45+i*1.6,1.0,1.25,Math.PI/2,stampTex(i+1),'#C9A24B');}
 // on the partition: the brass letter-drop wall, posters, a stamp machine
 {const g=new THREE.Group();g.position.set(-.13,.09,2.4);g.rotation.y=-Math.PI/2;ch.add(g);box(g,2.6,2.4,.08,'#EFE3C6',0,.9,0,.02);
  ['LETTERS','PARCELS','INVITES'].forEach((t,i)=>{const x=-.85+i*.85;box(g,.66,.9,.06,brass,x,1.6,.06,.02);box(g,.46,.05,.03,'#262119',x,2.2,.1,.005);add(g,new THREE.PlaneGeometry(.56,.16),mat('#fff',{map:sign(t,{bg:'#262119',fg:'#E8C774',size:70,w:512,h:128})}),x,1.85,.1,false);});
  add(g,new THREE.PlaneGeometry(2.4,.3),mat('#fff',{map:sign('POST HERE',{bg:'#FBF7EF',fg:'#C9282E',size:80,w:1024,h:128,border:'#C9A24B'})}),0,3.0,.05,false);
  for(const [z,i] of [[4.05,0],[4.75,1],[.35,2]])framed(ch,-.14,3.5,z,.5,.65,-Math.PI/2,posterTex(i),'#C9A24B');
  const vm=new THREE.Group();vm.position.set(-.5,.09,4.5);vm.rotation.y=-Math.PI/2;ch.add(vm);box(vm,.7,1.6,.45,'#C9282E',0,0,0,.05);box(vm,.5,.5,.02,'#FBF7EF',0,.95,.23,.01);for(let i=0;i<3;i++)box(vm,.12,.04,.03,brass,-.15+i*.15,.7,.24,.005);add(vm,new THREE.PlaneGeometry(.5,.12),mat('#fff',{map:sign('STAMPS',{bg:'#C9282E',fg:'#FBF7EF',size:80,w:512,h:128})}),0,1.45,.235,false);}
 // up in the void: two brass chandeliers, an envelope mobile, and the skylight
 for(const x of [-9.4,-4.2]){const g=new THREE.Group();g.position.set(x,6.3,1.5);ch.add(g);add(g,new THREE.CylinderGeometry(.015,.015,TOP-6.3,6),brass,0,(TOP-6.3)/2,0,false);add(g,new THREE.TorusGeometry(.7,.03,8,36),brass,0,0,0,false).rotation.x=Math.PI/2;add(g,new THREE.TorusGeometry(.4,.025,8,28),brass,0,.35,0,false).rotation.x=Math.PI/2;
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(g,geo('cglobe',()=>new THREE.SphereGeometry(.12,14,10)),globe,Math.sin(a)*.7,.12,Math.cos(a)*.7,false);}add(g,new THREE.SphereGeometry(.2,16,12),globe,0,-.2,0,false);}
 {const mb=new THREE.Group();mb.position.set(-6.8,7.4,1.0);ch.add(mb);A.mobile=mb;add(mb,new THREE.TorusGeometry(1.1,.03,6,40),mat('#C69A64'),0,0,0,false).rotation.x=Math.PI/2;add(mb,new THREE.CylinderGeometry(.008,.008,TOP-7.4,4),mat('#C9B79C'),0,(TOP-7.4)/2,0,false);
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2,len=.5+((i*7)%5)*.32;const x=Math.sin(a)*1.1,z=Math.cos(a)*1.1;add(mb,geo('mstr',()=>new THREE.CylinderGeometry(.005,.005,1,3)),mat('#C9B79C'),x,-len/2,z,false).scale.y=len;const e=add(mb,geo('menv',()=>new THREE.PlaneGeometry(.34,.22)),envMat(i),x,-len-.11,z,false);e.rotation.set(.1,a,(i%2?.15:-.15));}}
 {const sk=canvas(512,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#CFE6F4');g.addColorStop(1,'#F4F8FB');c.fillStyle=g;c.fillRect(0,0,w,h);for(let i=0;i<9;i++){c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(rnd()*w,rnd()*h,40+rnd()*60,14+rnd()*12,0,0,7);c.fill();}});
  const p=add(ch,new THREE.PlaneGeometry(8.6,4.6),new THREE.MeshBasicMaterial({map:sk,color:new THREE.Color(1.25,1.25,1.25)}),-6.6,TOP-.03,1.5,false);p.rotation.x=Math.PI/2;
  for(let i=0;i<=8;i++)box(ch,.07,.12,4.7,'#F7F3EA',-10.9+i*1.075,TOP-.14,1.5,.005);for(let k=0;k<=3;k++)box(ch,8.7,.12,.07,'#F7F3EA',-6.6,TOP-.14,-.8+k*1.533,.005);
  const sh=canvas(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,246,226,.42)');g.addColorStop(1,'rgba(255,246,226,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
  for(let i=0;i<4;i++){const m=add(ch,new THREE.PlaneGeometry(1.6,6.4),new THREE.MeshBasicMaterial({map:sh,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:DS}),-9.6+i*2.2,TOP-3.2,1.6+(i%2)*.8,false);m.rotation.set(.18,.35,.12);}}
 PL.pot(ch,-12.3,.09,4.9,.36,.55,'terracotta');PL.fiddle(ch,-12.3,.64,4.9,2.6);PL.pot(ch,-11.4,.09,-1.7,.3,.48,'basket');PL.monstera2(ch,-11.4,.57,-1.7,1.0);
 const chl=new THREE.PointLight('#FFF1DC',2.6,20,1.1);chl.position.set(-6.5,5.6,1.4);ch.add(chl);const chu=new THREE.PointLight('#FFE6C4',1.2,8,1.4);chu.position.set(-6.9,3.2,-3.9);ch.add(chu);

 /* ================= SORTING ROOM ================= */
 const so=new THREE.Group();B.add(so);
 wallPlane(so,12.6,H0-.1,6.6,.09,BACK+.31,0,canvas(64,64,(c,w,h)=>{c.fillStyle='#F3EEE4';c.fillRect(0,0,w,h);}));
 // the pigeonhole wall: a big oak grid, every cubby with letters leaning in, a sorting desk in front
 {const g=new THREE.Group();g.position.set(4.6,.09,BACK+.55);so.add(g);const oak=mat('#fff',{map:woodTex('#C08A58',3,'pigeon2'),rough:.45});const cols=16,rows=9,cw=.32,chh=.3,x0=-cols*cw/2;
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
 for(let i=0;i<4;i++){const s=add(so,geo('sack',()=>{const q=new THREE.SphereGeometry(.32,16,12);q.scale(1,1.3,.9);const ps=q.attributes.position;for(let k=0;k<ps.count;k++)if(ps.getY(k)>.25)ps.setX(k,ps.getX(k)*.5);q.computeVertexNormals();return q;}),mat(['#C9B48E','#B8A07A'][i%2],{rough:1}),12.2,.45,1.0+i*.65);s.rotation.y=i;}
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

 /* ================= THE PARCEL LOFT: a gallery over the counter, a parcel lift through both floors ================= */
 const lf=new THREE.Group();lf.position.y=F;B.add(lf);
 // shelving to the ceiling on the back wall, pale sage, every shelf full of brown paper parcels tied with string
 {const g=new THREE.Group();g.position.set(GX0/2,.09,BACK+.6);lf.add(g);const sg=mat('#E3ECE2',{rough:.5});const rows=6,rh=.68,Wd=-GX0-.6;box(g,Wd,rows*rh,.05,'#D2E0D3',0,0,-.28,.01);const nb=6;for(let i=0;i<=nb;i++)box(g,.08,rows*rh,.6,sg,-Wd/2+i*Wd/nb,0,0,.01);for(let k=0;k<=rows;k++)box(g,Wd,.05,.6,sg,0,k*rh,0,.005);
  for(let k=0;k<rows;k++){let x=-Wd/2+.1;while(x<Wd/2-.1){const w=.25+rnd()*.35,h=.15+rnd()*(rh-.25),d=.3+rnd()*.2;if(x+w>Wd/2-.08)break;parcel(g,x+w/2,k*rh+.025,(rnd()-.5)*.08,w,h,d,Math.floor(rnd()*4),(rnd()-.5)*.2);if(rnd()<.35)parcel(g,x+w/2,k*rh+.025+h,0,w*.8,Math.min(.12,rh-h-.08),d*.8,Math.floor(rnd()*4));x+=w+.03;}}
  box(g,Wd,.04,.04,brass,0,rows*rh-.2,.36,.004);const lad=new THREE.Group();lad.position.set(1.6,0,.5);lad.rotation.x=-.16;g.add(lad);for(const k of [-1,1])box(lad,.05,3.9,.05,mat('#C69A64'),k*.25,0,0,.005);for(let i=0;i<11;i++)box(lad,.5,.03,.05,mat('#C69A64'),0,.3+i*.34,0,.004);for(const k of [-1,1])add(lad,new THREE.CylinderGeometry(.05,.05,.04,12),brass,k*.25,.02,0).rotation.z=Math.PI/2;}
 // the packing table: kraft paper on a roll, string, tape, labels, a parcel being tied
 {const g=new THREE.Group();g.position.set(-6.4,.09,BACK+1.45);lf.add(g);box(g,3.0,.06,.9,oakT,0,.86,0,.02);for(const a of [-1,1])for(const b of [-1,1])box(g,.07,.86,.07,'#F3EEE6',a*1.4,0,b*.38,.01);box(g,2.8,.04,.7,'#F3EEE6',0,.25,0,.005);for(let i=0;i<4;i++)parcel(g,-1.0+i*.55,.29,0,.42,.26,.4,i);
  const roll=add(g,new THREE.CylinderGeometry(.12,.12,1.1,16),mat('#C9A27A'),-1.0,1.0,-.15,false);roll.rotation.z=Math.PI/2;const sh=add(g,new THREE.PlaneGeometry(1.0,.55),mat('#C9A27A',{rough:1,side:DS}),-.2,.895,.05,false);sh.rotation.x=-Math.PI/2;
  parcel(g,.3,.89,0,.45,.22,.35,0,.2);add(g,new THREE.TorusGeometry(.08,.03,8,16),mat('#E9DCC2'),.9,.93,.2,false).rotation.x=Math.PI/2;add(g,new THREE.TorusGeometry(.05,.022,8,14),mat('#C9973E'),1.15,.91,-.25,false).rotation.x=Math.PI/2;
  for(let i=0;i<6;i++)box(g,.12,.005,.08,'#F7F3EA',.6+(i%3)*.15,.895,-.3+Math.floor(i/3)*.12,.001);chair(lf,-6.8,.09,BACK+2.3,Math.PI,'#C9B48E',{type:'stool'});}
 // the balustrade along the gallery edge: white balusters, an oak rail, trailing plants
 {const x0=GX0+.05,x1=-2.45;for(let x=x0;x<=x1;x+=.24)add(lf,geo('gbal',()=>new THREE.CylinderGeometry(.025,.03,.9,8)),mat('#F7F3EA'),x,.54,GZ-.08,false);box(lf,x1-x0+.1,.07,.12,oakT,(x0+x1)/2,.98,GZ-.08,.02);box(lf,x1-x0+.1,.05,.08,mat('#F7F3EA'),(x0+x1)/2,.1,GZ-.08,.01);
  add(lf,new THREE.CylinderGeometry(.07,.07,1.1,12),mat('#F7F3EA'),x1+.05,.65,GZ-.08);add(lf,new THREE.SphereGeometry(.1,12,8),brass,x1+.05,1.25,GZ-.08);
  for(const x of [-9.3,-6.0,-3.4]){const pg=new THREE.Group();pg.position.set(x,1.05,GZ-.08);lf.add(pg);box(pg,.7,.2,.22,'#B8643E',0,0,0,.03);for(let i=0;i<9;i++){const len=.5+rnd()*.9;const v=add(pg,geo('vine',()=>new THREE.CylinderGeometry(.006,.006,1,3)),mat('#5E8A4A'),(i-4)*.08,-len/2+.1,.12,false);v.scale.y=len;for(let k=0;k<5;k++)add(pg,geo('leafB',()=>{const q=new THREE.SphereGeometry(.05,8,6);q.scale(1,.6,.3);return q;}),mat(['#6F9A48','#86B84E','#5E8A4A'][k%3]),(i-4)*.08+(rnd()-.5)*.06,.1-k*len/5,.14,false);}}}
 // the parcel lift: an open green cage through both floors, a pulley at the top, a platform that rides up and down
 {const g=new THREE.Group();g.position.set(-11.9,-F,-3.9);lf.add(g);const st=mat('#2C5E4A',{rough:.4,metalness:.3});const hh=F+3.2;
  for(const a of [-1,1])for(const b of [-1,1])box(g,.08,hh,.08,st,a*.85,0,b*.85,.01);for(let y=0;y<=hh;y+=1.1){box(g,1.78,.05,.05,st,0,y,.85,.004);box(g,1.78,.05,.05,st,0,y,-.85,.004);box(g,.05,.05,1.78,st,.85,y,0,.004);box(g,.05,.05,1.78,st,-.85,y,0,.004);}
  for(let i=0;i<9;i++){const d=box(g,.02,hh,.02,st,-.8+i*.2,0,.85,.002);}box(g,1.9,.14,1.9,st,0,hh,0,.02);const pw=add(g,new THREE.TorusGeometry(.32,.05,8,24),brass,0,hh+.45,0,false);add(g,new THREE.CylinderGeometry(.06,.06,.2,10),brass,0,hh+.45,0).rotation.x=Math.PI/2;A.pulley=pw;
  const pf=new THREE.Group();g.add(pf);A.lift={p:pf,top:F+.09,bot:.12};box(pf,1.6,.08,1.6,mat('#C69A64'),0,0,0,.01);for(let i=0;i<5;i++)parcel(pf,-.45+(i%3)*.45,.08+Math.floor(i/3)*.3,(i%2-.5)*.4,.4,.28,.36,i,(rnd()-.5)*.3);
  const rope=add(pf,new THREE.CylinderGeometry(.012,.012,1,4),mat('#C9B79C'),0,.5,0,false);A.lift.rope=rope;A.lift.hh=hh;
  const sg=add(g,new THREE.PlaneGeometry(1.2,.26),mat('#fff',{map:sign('PARCEL LIFT',{bg:'#FBF7EF',fg:'#2C5E4A',size:70,w:512,h:128,border:'#C9A24B'})}),0,F+2.8,.9,false);}
 // pneumatic tubes: brass-ringed glass tubes carrying capsules between the campaign desk, the sorting room and the counter
 {const gm=new THREE.MeshPhysicalMaterial({color:'#DFF0F2',transparent:true,opacity:.3,roughness:.05,side:DS,depthWrite:false});A.tubes=[];
  const runs=[[V(8.6,F+1.0,-5.12),V(8.6,F+2.2,-5.12),V(8.6,F-.2,-5.12),V(8.6,2.2,-5.12),V(9.3,1.4,-4.8),V(9.9,1.15,-4.4)],
   [V(3.4,F+1.0,-5.1),V(3.0,F+3.0,-5.0),V(1.0,F+3.7,-3.6),V(-1.4,F+3.5,-1.6),V(-2.8,F+1.6,-1.7),V(-3.0,2.6,-2.6),V(-3.4,1.5,-3.0)]];
  for(const pts of runs){const cv=new THREE.CatmullRomCurve3(pts);add(B,new THREE.TubeGeometry(cv,120,.1,12),gm,0,0,0,false);
   for(let i=0;i<=12;i++){const u=i/12,p=cv.getPointAt(u),t=cv.getTangentAt(u);const r=add(B,geo('tring',()=>new THREE.TorusGeometry(.11,.025,6,16)),brass,p.x,p.y,p.z,false);r.quaternion.setFromUnitVectors(V(0,0,1),t);}
   for(const e of [pts[0],pts[pts.length-1]])add(B,new THREE.SphereGeometry(.18,14,10),brass,e.x,e.y,e.z,false);
   const caps=[0,1].map(()=>add(B,geo('pcap2',()=>new THREE.CylinderGeometry(.07,.07,.26,12)),brass,0,0,0,false));A.tubes.push({cv,caps});}}
 hangingPlant(lf,-9.0,H1,BACK+2.6,.9);hangingPlant(lf,-4.0,H1,BACK+2.6,.7);PL.pot(lf,-1.0,.09,BACK+.8,.3,.5,'cream');PL.fiddle(lf,-1.0,.55,BACK+.8,2.2);
 cove(lf,GX0/2,H1-.08,BACK+.4,-GX0-.4);
 const lfl=new THREE.PointLight('#FFEBD0',1.4,10,1.4);lfl.position.set(-6,3.0,-3.8);lf.add(lfl);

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
 for(let i=0;i<14;i++){const x=.3+i*.94;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,12.6,.05,.06,BLACK,6.6,F+.95,D/2-.18,.02);

 A.spots={
  ines:{x:-8.7,y:.09,z:-3.6,ry:0,room:'counter',seat:.86,shot:'table'},
  wren:{x:-5.1,y:.09,z:-3.6,ry:0,room:'counter',seat:.86,shot:'table'},
  you:{x:-6.9,y:.09,z:-1.7,ry:Math.PI,room:'counter',shot:'board'},
  gus:{x:-8.7,y:.09,z:3.0,ry:2.4,room:'counter',shot:'front'},
  clem:{x:4.4,y:.09,z:BACK+1.45,ry:Math.PI,room:'sorting',shot:'board'},
  pip:{x:6.4,y:.09,z:1.5,ry:Math.PI,room:'sorting',shot:'table'},
  remy:{x:10.85,y:.09,z:1.6,ry:Math.PI/2,room:'sorting',seat:.6,shot:'remy'},
  bodhi:{x:-6.8,y:F+.09,z:BACK+2.3,ry:Math.PI,room:'loft',seat:.86,shot:'table'},
  otis:{x:-10.25,y:F+.09,z:-3.7,ry:-Math.PI/2,room:'loft',shot:'front'},
  dash:{x:5.6,y:F+.09,z:-1.45,ry:Math.PI,room:'campaign',seat:.6,shot:'desk'},
  noor:{x:3.6,y:F+.09,z:BACK+1.4,ry:Math.PI,room:'campaign',shot:'board'},
  suki:{x:9.0,y:F+.09,z:-.4,ry:-2.4,room:'campaign',shot:'front'}};
 return A;}

export function stepPost(A,t){stepPostExterior(A,t);if(A.spin)A.spin.rotation.y=t*.25;if(A.mobile)A.mobile.rotation.y=Math.sin(t*.2)*.5;
 if(A.lift){const L=A.lift,ph=(t*.09)%1,k=ph<.4?0:ph<.5?(ph-.4)/.1:ph<.9?1:1-(ph-.9)/.1,e=k*k*(3-2*k),y=L.bot+(L.top-L.bot)*e;L.p.position.y=y;L.rope.scale.y=L.hh+.45-y;L.rope.position.y=(L.hh+.45-y)/2;if(A.pulley)A.pulley.rotation.z=y*3;}
 if(A.tubes)for(const T of A.tubes)T.caps.forEach((c,i)=>{const u=(t*.11+i*.5)%1;T.cv.getPointAt(u,c.position);const tg=T.cv.getTangentAt(u);c.quaternion.setFromUnitVectors(UPV,tg);});if(A.fan)A.fan.children.forEach((c,i)=>{if(i>1)c.rotation.z+=.25;});
 if(A.flock)A.flock.forEach(m=>{const u=m.userData,k=(t*.07+u.o)%1;const sx=u.side*(1+u.lane*.6);m.position.set(-6+(u.o*12)%12+Math.sin(k*3+u.lane)*.6+sx*k*14,1.5+k*9+Math.sin(k*9+u.lane)*.4,-1.5+k*(14+u.lane*2));m.rotation.set(Math.sin(t*3+u.o*9)*.6,t*.8+u.o*6,Math.cos(t*2.6+u.o*7)*.5);m.scale.setScalar(1-k*.4);m.visible=k>.02;});}
