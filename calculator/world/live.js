// The Live stage: a small broadcast house where the three live days happen. Open at the front like a dollhouse.
// Ground: the stage (double height, LED wall, lighting truss, jib, seats for the room) and the control room behind glass.
// Upstairs over the control room: the chat room and the green room. Outside: a marquee, an ON AIR box, a broadcast mast,
// a ticket booth and a red carpet with people queuing in. Units as building.js.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {P,rnd,canvas,woodTex,plasterTex,mat,crystalMat,geo,rbox,add,box,blob} from './kit.js?v=1203094045';
import * as PL from './plants.js?v=1203094045';
import {tx,screenMat,chair,plantPot,smallPlant,books,rug,pendant,track,camera,curtain,glassPane,windowWall,BLACK,SCR} from './building.js?v=1203094045';

export const W=30,D=11,F=4.4,BACK=-D/2,TOP=9.2,TT=11.6;
const FONT="'Hanken Grotesk',system-ui,sans-serif";
export const ROOMS={
 stage:{name:'The stage',floor:0,x0:-15,x1:3,blurb:'Where you teach, three days live. The room fills on Day 1.'},
 control:{name:'Control room',floor:1,x0:3,x1:15,blurb:'Cameras, sound, slides and checkout, run live around you.'},
 chat:{name:'Chat room',floor:0,x0:3,x1:9,blurb:'Every question answered, every link posted, live.'},
 green:{name:'Green room',floor:0,x0:9,x1:15,blurb:'Your quiet room before you go on, and between days.'}};

export const YOU={id:'you',name:'You',role:'The creator. Teaching live, three days.',skin:'#EDC3A0',hair:{style:'pony',color:'#3A2618'},brows:'#2E1E14',lash:1,mouth:'smile',
 top:{type:'tee',color:'#F9F9F7'},jacket:{color:'#C98F2E'},legs:{type:'pants',color:'#262119'},shoes:'#262119',props:['hoops']};
// the room: an illustration of people, not a count
export function audienceSpecs(n){const skins=['#F1C9A5','#E2A77F','#C68A60','#8D5B3E','#F5D6BC','#A9714B','#EBC2A0','#D9A27A'],hairs=['#2B211A','#4A3626','#7A4E2D','#C9964F','#1E1A17','#9A3B2A','#D9B27A','#5B3D26'];
 const styles=['short','bob','long','bun','curly','pony','buzz','messy','curls','slick'],tops=['tee','sweater','shirt','hoodie','graphic','stripe','blouse'],cols=['#E58F7A','#7FB3D5','#F2C14E','#9DBB7A','#C79BD8','#F4A261','#6CC3B5','#E9E1D3','#B6AFC4','#C77E82','#8A9068','#F2D4CF'];
 const out=[];for(let i=0;i<n;i++){const st=styles[(i*7)%styles.length];out.push({id:'aud'+i,name:'Guest',role:'In the room',skin:skins[(i*5)%8],hair:{style:st,color:hairs[(i*3)%8]},brows:hairs[(i*3)%8],lash:i%2,mouth:['smile','open','smile','cat'][i%4],freckles:i%5===0,
  top:{type:tops[i%tops.length],color:cols[(i*5)%cols.length],stripe:'#262119',print:'#B06A4A',string:'#F7F3EA'},legs:{type:['pants','wide','chinos','jeans'][i%4],color:['#262119','#4E6A8C','#C9B48E','#5C5340'][i%4]},shoes:['#F3F1EC','#262119','#C98F2E'][i%3],glasses:i%6===2?'round':undefined,props:[]});}
 return out;}

export function buildLive(B){const X=tx();const A={screens:[],beams:[],seats:[]};
 const shell=mat('#EFE7DC',{map:plasterTex('#EFE7DC'),bump:.05});
 // a stepped plinth, so the house sits on a base like a model
 box(B,W+1.3,.28,D+1.3,'#C9B79C',0,-.78,0,.08);box(B,W+.7,.5,D+.7,'#D6C8B4',0,-.5,0,.16);
 // floors: a black stage floor, a plum house carpet, a dark control floor; upstairs oak (chat) and herringbone (green room)
 const carpet=canvas(256,256,(c,w,h)=>{c.fillStyle='#5E3F5E';c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'0,0,0'},.06)`;c.fillRect(rnd()*w,rnd()*h,2,2);}c.strokeStyle='rgba(201,143,46,.35)';c.lineWidth=3;for(let i=0;i<4;i++){c.beginPath();c.arc(64+(i%2)*128,64+Math.floor(i/2)*128,30,0,7);c.stroke();}},{rep:[6,3]});
 add(B,rbox(18-.02,.08,D-.02,.02),mat('#fff',{map:carpet,rough:1,bump:.2}),-6,.04,0,false);
  // the upper floor exists only over the control room: the stage is a tall fly tower
 box(B,12,.42,D,'#E6DCCB',9,F-.42,0,.05);box(B,12,.5,.18,'#DDD1BE',9,F-.46,D/2-.05,.05);
 add(B,rbox(6-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,bump:.12,rough:.6}),6,.04,0,false);add(B,rbox(6-.02,.08,D-.02,.02),mat('#fff',{map:X.herringDark,bump:.12,rough:.5}),12,.04,0,false);
 // two volumes: the fly tower over the stage (TT) and the lower wing (TOP); roof slabs with cut edges like a dollhouse section
 box(B,12.5,.5,D+.5,'#E6DCCB',9.05,TOP,0,.12);box(B,18.6,.45,D+.5,'#E6DCCB',-6,TT,0,.12);
 box(B,18,TT,.3,shell,-6,0,BACK+.15,.04);box(B,.3,TT,D,shell,-W/2+.15,0,0,.04);
 box(B,12,TOP,.3,shell,9,0,BACK+.15,.04);box(B,.3,TOP,D,shell,W/2-.15,0,0,.04);box(B,.3,TT-TOP,D,shell,3,TOP,0,.03);
 const plum=mat('#4E4158',{map:plasterTex('#4E4158'),bump:.06,rough:.8}),sandW=mat('#E8DCC7',{map:plasterTex('#E8DCC7'),bump:.06}),cream=mat('#F3EADC',{rough:.7}),gold=mat('#C98F2E',{rough:.32,metalness:.6});
 // the fly tower: deep plum with cream fins and a gold band; the wing: warm sand with tall lit windows
 box(B,.14,TT+.5,D+.35,plum,-W/2-.05,0,0,.05);box(B,18.4,TT+.5,.14,plum,-6.05,0,BACK-.06,.05);box(B,.14,TT-TOP+.5,D+.35,plum,3.12,TOP,0,.05);
 for(let i=0;i<7;i++){const z=-D/2+.9+i*1.55;box(B,.22,TT-1.2,.16,cream,-W/2-.2,.9,z,.04);box(B,.24,.24,.2,gold,-W/2-.22,TT-.36,z,.04);}
 for(let i=0;i<11;i++){const x=-14.2+i*1.65;box(B,.16,TT-1.2,.22,cream,x,.9,BACK-.2,.04);}
 [[-W/2-.2,0,.3,D+.7],[-6,BACK-.2,18.8,.3]].forEach(([x,z,w,d])=>{box(B,w,.32,d,gold,x,TT-.8,z,.04);box(B,w+.1,.9,d+.06,'#3E3347',x,-.1,z,.05);});
 box(B,.14,TOP+.5,D+.35,sandW,W/2+.05,0,0,.05);box(B,12.2,TOP+.5,.14,sandW,9.1,0,BACK-.06,.05);
 {const win=new THREE.MeshStandardMaterial({color:'#FFE9C2',emissive:'#FFD79A',emissiveIntensity:.55,roughness:.2});
  for(const fl of [0,1])for(let i=0;i<3;i++){const z=-3.4+i*3.4,y=fl*F+1.0;box(B,.2,2.5,.95,cream,W/2+.16,y-.12,z,.06);add(B,new THREE.PlaneGeometry(.7,2.2),win,W/2+.27,y+1.1,z,false).rotation.y=Math.PI/2;box(B,.3,.1,1.1,gold,W/2+.2,y-.2,z,.02);}
  for(let i=0;i<4;i++){const x=4.6+i*3.1;box(B,.95,.14,.25,cream,x,TOP-.6,BACK-.2,.03);}}
 box(B,.32,.32,D+.7,gold,W/2+.2,TOP-.4,0,.04);box(B,.3,.9,D+.7,'#CDBEA6',W/2+.2,-.1,0,.05);
 // the open front, framed like a proscenium: cream posts and a deep lintel with a gold line, the cut floor edge in cream
 box(B,.6,TT+.6,.6,cream,-W/2-.05,-.1,D/2+.1,.08);box(B,.6,TT+.6,.6,cream,3.05,-.1,D/2+.1,.08);box(B,.6,TOP+.6,.6,cream,W/2+.05,-.1,D/2+.1,.08);
 box(B,18.8,.9,.6,cream,-6,TT-.35,D/2+.1,.06);box(B,17.6,.08,.08,gold,-6,TT-.05,D/2+.42,.02);box(B,12.6,.7,.6,cream,9.05,TOP-.25,D/2+.1,.06);
 // the curved standing-seam roof over the fly tower
 {const RISE=1.7,HW=9.35,Rr=(HW*HW+RISE*RISE)/(2*RISE),a0=Math.asin(HW/Rr);const sh=new THREE.Shape();sh.moveTo(-HW,0);for(let i=0;i<=40;i++){const a=-a0+2*a0*i/40;sh.lineTo(Math.sin(a)*Rr,Math.cos(a)*Rr-(Rr-RISE));}sh.lineTo(HW,0);sh.closePath();
  const seam=canvas(512,64,(c,w,h)=>{c.fillStyle='#BDB4C9';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=32){c.fillStyle='#D6CFE0';c.fillRect(x,0,4,h);c.fillStyle='#A69CB4';c.fillRect(x+4,0,2,h);}},{rep:[.12,1]});seam.rotation=Math.PI/2;
  const vg=new THREE.ExtrudeGeometry(sh,{depth:D+.8,bevelEnabled:false,curveSegments:40});vg.translate(0,0,-(D+.8)/2);add(B,vg,[mat('#fff',{map:seam,rough:.45,metalness:.25,bump:.2}),mat('#E9DFCF')],-6,TT+.45,0);
  for(let k=0;k<5;k++){const rb=add(B,new THREE.TorusGeometry(Rr+.03,.05,6,80,2*a0),gold,-6,TT+.45+RISE-Rr,-D/2+.6+k*(D-1.2)/4,false);rb.rotation.z=Math.PI/2-a0;}
  // a stepped deco crown on the front of the vault, with a gold sunburst
  const cr=new THREE.Shape();const st=[[-9.4,0],[-9.4,.9],[-6.4,.9],[-6.4,1.5],[-3.4,1.5],[-3.4,2.1],[3.4,2.1],[3.4,1.5],[6.4,1.5],[6.4,.9],[9.4,.9],[9.4,0]];st.forEach(([x,y],i)=>i?cr.lineTo(x,y):cr.moveTo(x,y));
  add(B,new THREE.ExtrudeGeometry(cr,{depth:.4,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2}),cream,-6,TT+.45,(D+.8)/2+.02);
  const sun=canvas(512,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h);for(let i=0;i<15;i++){const a=Math.PI+(i+.5)/15*Math.PI;c.fillStyle=i%2?'#C98F2E':'#E3B866';c.beginPath();c.moveTo(0,0);c.arc(0,0,250,a-.09,a+.09);c.closePath();c.fill();}c.fillStyle='#4E4158';c.beginPath();c.arc(0,0,70,Math.PI,0);c.fill();});
  add(B,new THREE.PlaneGeometry(4.6,2.3),new THREE.MeshStandardMaterial({map:sun,transparent:true,roughness:.35,metalness:.4,emissive:'#5A3A10',emissiveIntensity:.25}),-6,TT+.45+.55+.9,(D+.8)/2+.48,false);}

 // stage-side walls inside: black drapes; control room: acoustic panels
 const drape=(w,h,x,z,ry=0)=>curtain(B,w,h,'#26222B',x,.08,z,ry);
 drape(17.6,TT-.6,-6.1,BACK+.42);
 const panels=canvas(256,256,(c,w,h)=>{for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){c.fillStyle=(x+y)/64%2?'#3B3646':'#463F52';c.fillRect(x+2,y+2,60,60);}},{rep:[4,2]});

 /* ===== THE STAGE ===== */
 const st=new THREE.Group();B.add(st);
 // the set, after late-night shows: a glossy black floor, a two-tier curved stage whose edges glow warm underneath
 const SX=-6,SZ=BACK+1.0,DECK=.8;
 const gloss=new THREE.MeshPhysicalMaterial({color:'#141318',roughness:.12,metalness:.15,clearcoat:1,clearcoatRoughness:.06});
 add(st,new THREE.PlaneGeometry(17.9,5.7),gloss,-6,.086,BACK+2.85,false).rotation.x=-Math.PI/2;
 const tierGeo=(rx,rz,h)=>{const s=new THREE.Shape();for(let i=0;i<=56;i++){const a=i/56*Math.PI;const x=rx*Math.cos(a),y=-rz*Math.sin(a);i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});g.rotateX(-Math.PI/2);return g;};
 add(st,tierGeo(7.0,4.6,.3),mat('#1E1B22',{rough:.3}),SX,.11,SZ);add(st,tierGeo(6.3,4.0,.3),mat('#26222B',{rough:.3}),SX,.47,SZ);
 const deckWood=mat('#fff',{map:woodTex('#8E6242',3,'deck'),rough:.38});{const s=new THREE.Shape();for(let i=0;i<=56;i++){const a=i/56*Math.PI;i?s.lineTo(6.15*Math.cos(a),-3.88*Math.sin(a)):s.moveTo(6.15,0);}s.closePath();const g=new THREE.ShapeGeometry(s,56);g.rotateX(-Math.PI/2);add(st,g,deckWood,SX,DECK+.006,SZ,false);}
 const glowM=new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.25,.45)});
 [[7.04,4.64,.12],[6.34,4.04,.48],[6.14,3.86,DECK+.02]].forEach(([rx,rz,y],k)=>{const pts=[];for(let i=0;i<=64;i++){const a=i/64*Math.PI;pts.push(new THREE.Vector3(SX+rx*Math.cos(a),y,SZ+rz*Math.sin(a)));}add(st,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),96,k<2?.04:.02,6),k<2?glowM:mat('#C98F2E',{metalness:.6,rough:.3}),0,0,0,false);});
 // the screen, framed in warm wood slats, under a stone band with an uplight and a soffit of downlights
 const slat=canvas(256,256,(c,w,h)=>{c.fillStyle='#7A5236';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){c.fillStyle=(x/16)%2?'#8E6242':'#9C6E4A';c.fillRect(x,0,12,h);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x+12,0,4,h);}},{rep:[3,2]});
 box(st,10.0,6.6,.3,mat('#fff',{map:slat,rough:.55,bump:.25}),SX,DECK,BACK+.6,.03);
 const stone=canvas(256,128,(c,w,h)=>{c.fillStyle='#8C7F78';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=12)for(let x=-(y%24);x<w;x+=30+((x*7+y)%20)){c.fillStyle=`hsl(25,${8+((x+y)%9)}%,${44+((x*3+y)%14)}%)`;c.fillRect(x,y,28+((x+y)%14),10);}},{rep:[3,1]});
 box(st,10.6,1.5,.4,mat('#fff',{map:stone,bump:.6,rough:.9}),SX,DECK+6.6,BACK+.6,.03);add(st,new THREE.BoxGeometry(10.4,.05,.06),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.5,.8)}),SX,DECK+6.62,BACK+.84,false);
 box(st,9.0,.32,.7,'#22263A',SX,DECK+5.0,BACK+.95,.03);for(let i=0;i<7;i++)add(st,geo('dl',()=>new THREE.CircleGeometry(.07,14)),new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.85,1.5)}),SX-3.6+i*1.2,DECK+4.995,BACK+1.0,false).rotation.x=Math.PI/2;
 const led=canvas(1024,480,(c,w,h)=>{c.fillStyle='#FBF8F1';c.fillRect(0,0,w,h);});led.wrapS=led.wrapT=THREE.ClampToEdgeWrapping;led.repeat.set(1,1);
 box(st,8.4,4.1,.16,'#0E0D11',SX,DECK+.55,BACK+.76,.02);const ledM=new THREE.MeshStandardMaterial({map:led,emissive:'#ffffff',emissiveMap:led,emissiveIntensity:.8,roughness:.35});add(st,new THREE.PlaneGeometry(8.1,3.8),ledM,SX,DECK+.55+2.05,BACK+.85,false);A.ledMat=ledM;A.ledTex=(led.userData.live=1,led);
 // left: red velvet curtain between two gold lattice pillars
 curtain(st,3.4,TT-1.3,'#9E2333',-12.75,.09,BACK+.62);
 const lat=canvas(128,512,(c,w,h)=>{c.fillStyle='#1E1A14';c.fillRect(0,0,w,h);c.strokeStyle='#E0B25C';c.lineWidth=5;for(let y=-64;y<h+64;y+=48){c.beginPath();c.moveTo(0,y);c.lineTo(w/2,y+24);c.lineTo(w,y);c.moveTo(0,y+24);c.lineTo(w/2,y);c.lineTo(w,y+24);c.stroke();}});
 [-14.55,-10.95].forEach(x=>{box(st,.62,TT-1.0,.5,'#2A231A',x,.09,BACK+.75,.04);add(st,new THREE.PlaneGeometry(.5,TT-1.4),new THREE.MeshStandardMaterial({map:lat,emissive:'#E0B25C',emissiveMap:lat,emissiveIntensity:.5,roughness:.4,metalness:.5}),x,.09+(TT-1.0)/2,BACK+1.01,false);});
 // right: lit shelves with records, books, plants, a trophy and the neon ON AIR sign, washed in purple
 {const g=new THREE.Group();g.position.set(.55,.09,BACK+.75);st.add(g);const fw=mat('#fff',{map:woodTex('#8E6242',2,'shelf'),rough:.45});
  box(g,4.0,6.4,.1,mat('#3A2D52',{rough:.8}),0,0,-.25,.02);[-2,2].forEach(x=>box(g,.12,6.4,.6,fw,x,0,0,.02));for(let i=0;i<6;i++){box(g,4.0,.08,.6,fw,0,.9+i*1.05,0,.02);add(g,new THREE.BoxGeometry(3.8,.03,.03),new THREE.MeshBasicMaterial({color:new THREE.Color(1.6,1.3,.9)}),0,.86+i*1.05,.25,false);}
  books(g,-1.1,.98,0,9,1.3);books(g,.9,3.08,0,7,1.0);for(let i=0;i<14;i++)box(g,.03,.36,.32,['#262119','#C77E82','#E9E1D3','#6E6079'][i%4],-1.6+i*.08,4.13,0,.005);
  add(g,geo('vase2',()=>new THREE.CylinderGeometry(.1,.14,.4,16)),mat('#E9E1D3'),1.2,1.18,0);add(g,geo('globe2',()=>new THREE.SphereGeometry(.18,16,12)),mat('#C98F2E',{metalness:.7,rough:.25}),-.6,3.26,0);
  add(g,geo('troph',()=>new THREE.CylinderGeometry(.12,.06,.3,12)),mat('#E0B25C',{metalness:.8,rough:.2}),1.3,2.2,0);smallPlant(g,-1.3,2.0,0,.8);smallPlant(g,1.4,5.2,0,.9);
  const neon=canvas(256,128,(c,w,h)=>{c.fillStyle='rgba(0,0,0,0)';c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.shadowColor='#5FE3FF';c.shadowBlur=16;c.fillStyle='#BFF5FF';c.font=`800 44px ${FONT}`;c.fillText('STAGE 1',w/2,40);c.shadowColor='#FF5FA2';c.fillStyle='#FFC2DC';c.font=`800 52px ${FONT}`;c.fillText('ON AIR',w/2,92);});
  const nm=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.75),new THREE.MeshBasicMaterial({map:neon,transparent:true,toneMapped:false,color:new THREE.Color(1.4,1.3,1.3)}));nm.position.set(.3,5.85,.05);g.add(nm);A.onAir=nm;
  const pl=new THREE.PointLight('#B48CFF',2.4,7,1.5);pl.position.set(0,3.4,1.2);g.add(pl);}
 // the host desk, curved and wood-fronted, with the AH mark; a chair behind it
 {const g=new THREE.Group();g.position.set(-3.2,DECK,-2.7);g.rotation.y=-.45;st.add(g);const s=new THREE.Shape();const R0=1.05,R1=1.6,a0=-.55,a1=.55;s.absarc(0,0,R1,a0,a1,false);s.absarc(0,0,R0,a1,a0,true);s.closePath();
  const dg=new THREE.ExtrudeGeometry(s,{depth:.92,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:24});dg.rotateX(-Math.PI/2);dg.rotateY(Math.PI/2);add(g,dg,mat('#fff',{map:woodTex('#A26E44',3,'hdesk'),rough:.4}),0,0,-1.3);
  const tg=new THREE.ExtrudeGeometry(s,{depth:.06,bevelEnabled:false,curveSegments:24});tg.rotateX(-Math.PI/2);tg.rotateY(Math.PI/2);const top=add(g,tg,mat('#F2E2C4',{rough:.25}),0,.95,-1.3);top.scale.set(1.04,1,1.04);
  const lg=canvas(128,128,(c,w,h)=>{c.fillStyle='#C98F2E';c.beginPath();c.arc(64,64,54,0,7);c.fill();c.fillStyle='#FBF8F1';c.font=`800 46px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('AH',64,68);});add(g,new THREE.CircleGeometry(.24,28),new THREE.MeshStandardMaterial({map:lg,roughness:.3,metalness:.3}),0,.5,.33,false);
  add(g,new THREE.BoxGeometry(2.4,.03,.03),glowM,0,.06,.32,false);chair(g,0,0,-1.55,0,'#2A2830');add(g,geo('dmug',()=>new THREE.CylinderGeometry(.06,.06,.13,14)),mat('#C98F2E'),-.4,1.08,-.85);}
 // the guest corner: two teal armchairs, a round side table, a soft grey rug
 rug(st,-8.9,DECK,-2.9,3.0,2.2,X.jute,{shape:'round'});
 [[-9.8,-2.7,.6],[-8.0,-3.1,-.4]].forEach(([x,z,ry])=>{const g=new THREE.Group();g.position.set(x,DECK+.02,z);g.rotation.y=ry;st.add(g);const tm=mat('#3C9AA8',{rough:.85});
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.05,.22,.05,'#6E5434',a*.32,0,b*.3,.01)));add(g,new RoundedBoxGeometry(.82,.24,.78,4,.08),tm,0,.32,0);add(g,new RoundedBoxGeometry(.82,.62,.2,4,.08),tm,0,.66,-.32);[-1,1].forEach(a=>add(g,new RoundedBoxGeometry(.16,.34,.74,3,.06),tm,a*.36,.56,0));
  for(let i=0;i<4;i++)box(g,.02,.5,.02,'#2D7D88',-.24+i*.16,.4,-.21,.005);});
 {const g=new THREE.Group();g.position.set(-8.9,DECK,-2.4);st.add(g);add(g,geo('stbl',()=>new THREE.CylinderGeometry(.3,.26,.55,24)),mat('#fff',{map:woodTex('#7A5236',2,'stbl'),rough:.4}),0,.28,0);add(g,geo('stcup',()=>new THREE.CylinderGeometry(.05,.04,.12,12)),mat('#F7F3EA'),.08,.62,0);}
 // globe lamps on fluted pedestals at the stage ends
 for(const [x,z] of [[-12.3,-1.3],[.3,-1.3],[-11.2,-4.6],[-.8,-4.6]]){const g=new THREE.Group();g.position.set(x,.09,z);st.add(g);add(g,geo('ped',()=>new THREE.CylinderGeometry(.24,.28,1.1,16)),mat('#C77E82',{rough:.6}),0,.55,0);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;box(g,.03,1.0,.03,'#A8656A',Math.cos(a)*.26,.05,Math.sin(a)*.26,.01);}add(g,geo('glb',()=>new THREE.SphereGeometry(.3,24,16)),new THREE.MeshBasicMaterial({color:new THREE.Color(1.9,1.7,1.35)}),0,1.42,0,false);}
 // floor monitors facing you
 [-7.4,-4.6].forEach(x=>{const g=new THREE.Group();g.position.set(x,DECK,-.9);g.rotation.y=Math.PI;st.add(g);add(g,geo('wedge',()=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(.5,0);s.lineTo(0,.35);s.closePath();const e=new THREE.ExtrudeGeometry(s,{depth:.7,bevelEnabled:false});e.translate(-.25,0,-.35);e.rotateY(Math.PI/2);return e;}),mat('#18171C'),0,0,0);add(g,new THREE.PlaneGeometry(.66,.38),screenMat(SCR.slide,256,150),0,.2,.13,false).rotation.x=-.6;});
 // purple LED beams across the ceiling
 [-2.2,2.6].forEach(z=>add(st,new THREE.BoxGeometry(17.4,.12,.16),new THREE.MeshBasicMaterial({color:new THREE.Color(1.5,.45,1.9)}),-6,TT-.35,z,false));
 /* ===== the theatre dressing: a swagged valance with tie-back curtains, footlights, theatre boxes, chandeliers, sconces, panelled walls, a starry ceiling ===== */
 {const red=mat('#9E2333',{rough:.92}),gold=mat('#D9A441',{rough:.3,metalness:.7}),fringe=mat('#E0B25C',{rough:.6});
  // the valance: five swags over the stage, each a sagging velvet drape with a gold fringe
  for(let i=0;i<5;i++){const x=-12.6+i*3.32;const sw=add(st,geo('swag',()=>{const q=new THREE.TorusGeometry(1.75,.32,10,24,Math.PI);q.scale(1,.42,.45);return q;}),red,x+1.66,TT-1.05,BACK+2.3,false);sw.rotation.z=Math.PI;
   const fr=add(st,geo('swagf',()=>{const q=new THREE.TorusGeometry(1.75,.07,6,24,Math.PI);q.scale(1,.42,1);return q;}),fringe,x+1.66,TT-1.05-.12,BACK+2.46,false);fr.rotation.z=Math.PI;
   add(st,geo('tass',()=>new THREE.ConeGeometry(.09,.32,10)),gold,x,TT-1.35,BACK+2.45,false);}
  box(st,17.2,.5,.3,red,-5.9,TT-1.1,BACK+2.3,.06);box(st,17.2,.08,.34,gold,-5.9,TT-1.12,BACK+2.3,.02);
  // tie-back side curtains at both ends of the stage, gathered with a gold rope
  [-13.3,1.4].forEach((x,i)=>{const g=new THREE.Group();g.position.set(x,DECK,BACK+2.1);st.add(g);const k=i?-1:1;
   const cg=geo('tieback',()=>{const q=new THREE.CylinderGeometry(.55,.95,TT-1.8,16,12,true,0,Math.PI);const ps=q.attributes.position;const t=new THREE.Vector3();for(let j=0;j<ps.count;j++){t.fromBufferAttribute(ps,j);const yy=(t.y+(TT-1.8)/2)/(TT-1.8);const pinch=1-.62*Math.exp(-Math.pow((yy-.38)/.12,2));const f=1+.08*Math.sin(Math.atan2(t.z,t.x)*9);ps.setXYZ(j,t.x*pinch*f,t.y,t.z*pinch*f);}q.computeVertexNormals();q.translate(0,(TT-1.8)/2,0);return q;});
   const c=add(g,cg,new THREE.MeshStandardMaterial({color:'#9E2333',roughness:.92,side:THREE.DoubleSide}),0,0,0);c.rotation.y=k>0?Math.PI/2:-Math.PI/2;
   add(g,new THREE.TorusGeometry(.42,.05,8,20),gold,0,(TT-1.8)*.38,0,false).rotation.x=Math.PI/2;add(g,geo('tass',()=>null),gold,k*.35,(TT-1.8)*.38-.35,.25,false);});
  // footlights along the front lip of the deck: little brass hoods with warm bulbs
  for(let i=0;i<15;i++){const a=.08+i/14*(Math.PI-.16);const x=SX+6.05*Math.cos(a),z=SZ+3.8*Math.sin(a);const f=new THREE.Group();f.position.set(x,DECK,z);f.rotation.y=-a+Math.PI/2;st.add(f);
   add(f,geo('fhood',()=>new THREE.SphereGeometry(.12,12,8,0,Math.PI*2,0,Math.PI/2)),gold,0,0,0).rotation.x=-Math.PI/2+.4;add(f,geo('fbulb',()=>new THREE.SphereGeometry(.06,10,8)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.4,1.9,1.2)}),0,.05,.03,false);}
  // two theatre boxes on the left wall: a curved velvet drum front with gold trim, a little swag, a sconce
  const wallPan=canvas(256,256,(c,w,h)=>{c.fillStyle='#4A2E3C';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){const ox=(y/64)%2?32:0;c.fillStyle='rgba(224,178,92,.22)';c.beginPath();c.moveTo(x+ox+32,y+8);c.quadraticCurveTo(x+ox+52,y+32,x+ox+32,y+56);c.quadraticCurveTo(x+ox+12,y+32,x+ox+32,y+8);c.fill();}},{rep:[6,3]});
  add(st,new THREE.PlaneGeometry(D-.6,TT-2.2),mat('#fff',{map:wallPan,rough:.85}),-W/2+.32,2.0+(TT-2.2)/2,0,false).rotation.y=Math.PI/2;
  box(st,.12,1.9,D-.6,mat('#fff',{map:woodTex('#5A3A28',2,'wain'),rough:.5}),-W/2+.36,.08,0,.02);box(st,.16,.08,D-.6,gold,-W/2+.38,1.98,0,.02);
  for(let i=0;i<5;i++)box(st,.03,1.5,1.6,'#6E4A34',-W/2+.42,.28,-4.2+i*2.0,.02);
  for(const [z,y] of [[-1.6,4.4],[2.0,4.4],[-1.6,7.4]]){const g=new THREE.Group();g.position.set(-W/2+.3,y,z);st.add(g);
   const drum=add(g,geo('bdrum',()=>{const q=new THREE.CylinderGeometry(1.0,.8,1.1,24,1,false,-Math.PI/2,Math.PI);return q;}),red,.0,0,0);drum.rotation.y=0;
   add(g,geo('brim',()=>new THREE.TorusGeometry(1.0,.06,8,24,Math.PI)),gold,0,.55,0,false).rotation.set(Math.PI/2,0,-Math.PI/2);add(g,geo('brim2',()=>new THREE.TorusGeometry(.8,.05,8,24,Math.PI)),gold,0,-.55,0,false).rotation.set(Math.PI/2,0,-Math.PI/2);
   add(g,geo('bfloor',()=>new THREE.CylinderGeometry(1.0,1.0,.1,24,1,false,-Math.PI/2,Math.PI)),mat('#3A2028'),0,-.55,0);
   const sw=add(g,geo('swag',()=>null),red,.25,1.75,0,false);sw.rotation.set(0,Math.PI/2,Math.PI);sw.scale.set(.55,.8,.8);
   const sc=new THREE.Group();sc.position.set(.12,1.2,1.3);g.add(sc);add(sc,geo('scf',()=>new THREE.CylinderGeometry(.22,.22,.04,16,1,false,0,Math.PI)),gold,0,0,0).rotation.set(Math.PI/2,0,Math.PI/2);add(sc,geo('scb',()=>new THREE.SphereGeometry(.09,10,8)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.8,1.2)}),.08,.05,0,false);}
  // chandeliers over the house: gold rings, crystal drops, candle bulbs
  for(const x of [-10.2,-2.6]){const c=new THREE.Group();c.position.set(x,TT-2.4,1.8);st.add(c);add(c,geo('chch',()=>new THREE.CylinderGeometry(.015,.015,1.4,4)),gold,0,.7,0,false);
   [[.85,0],[.55,.35],[.28,.65]].forEach(([r,y])=>{add(c,new THREE.TorusGeometry(r,.035,8,32),gold,0,y,0,false).rotation.x=Math.PI/2;const n=Math.round(r*14);for(let i=0;i<n;i++){const a=i/n*Math.PI*2;add(c,geo('chb',()=>new THREE.SphereGeometry(.05,8,6)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.3,1.9,1.3)}),Math.cos(a)*r,y+.07,Math.sin(a)*r,false);add(c,geo('chd',()=>new THREE.OctahedronGeometry(.045)),crystalMat('#FFFFFF'),Math.cos(a)*r,y-.16,Math.sin(a)*r,false).scale.y=1.8;}});
   const cl=new THREE.PointLight('#FFD9A0',1.6,7,1.6);cl.position.set(0,-.2,0);c.add(cl);}
  // a ceiling of stars over the stage
  const stars=canvas(512,256,(c,w,h)=>{c.fillStyle='#14121C';c.fillRect(0,0,w,h);for(let i=0;i<500;i++){const r=rnd()<.9?1:2;c.fillStyle=`rgba(255,${220+rnd()*35|0},${170+rnd()*60|0},${.5+rnd()*.5})`;c.beginPath();c.arc(rnd()*w,rnd()*h,r,0,7);c.fill();}});
  add(st,new THREE.PlaneGeometry(17.8,D-.2),new THREE.MeshBasicMaterial({map:stars,color:new THREE.Color(1.3,1.3,1.3)}),-6,TT-.05,0,false).rotation.x=Math.PI/2;
  // soft pools of light on the glossy floor under the globe lamps and on the deck where you stand
  const pool=canvas(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
  const poolM=new THREE.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  for(const [x,z,r,y] of [[-12.3,-1.3,1.6,.09],[.3,-1.3,1.6,.09],[-11.2,-4.6,1.4,.09],[-.8,-4.6,1.4,.09],[-5.4,-1.6,2.6,DECK+.01],[-3.2,-2.7,1.8,DECK+.01],[-8.9,-2.6,2.0,DECK+.01]]){const m=add(st,new THREE.PlaneGeometry(r*2,r*2),poolM,x,y+.004,z,false);m.rotation.x=-Math.PI/2;}}
 // pennant bunting across the top of the stage, AC style
 {const cols=['#F3EADC','#C77E82','#C98F2E','#6E6079','#F3EADC','#8A9068'];for(const [z,y0] of [[-.6,TT-2.2],[-3.0,TT-1.7]]){const n=26;const pts=[];for(let i=0;i<=n;i++){const t=i/n;pts.push(new THREE.Vector3(-14.4+t*17.6,y0-Math.sin(t*Math.PI*2)**2*.5,z));}
  add(st,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,.012,4),mat(BLACK),0,0,0,false);
  for(let i=0;i<n;i++){const p=pts[i].clone().lerp(pts[i+1],.5);const f=add(st,geo('flag',()=>{const s=new THREE.Shape();s.moveTo(-.22,0);s.lineTo(.22,0);s.lineTo(0,-.42);s.closePath();return new THREE.ShapeGeometry(s);}),new THREE.MeshStandardMaterial({color:cols[i%cols.length],side:THREE.DoubleSide,roughness:.9}),p.x,p.y,p.z,false);f.rotation.y=(i%2?.08:-.08);}}}
 // the lighting truss with moving heads that sweep, and soft beams
 const truss=new THREE.Group();truss.position.set(-7,TT-1.4,-1.6);st.add(truss);const tm=mat('#BFC3C7',{rough:.35,metalness:.5});
 [[-6.6,0],[6.6,0]].forEach(([x])=>{for(const dz of [-1.6,1.6]){const p=add(truss,geo('tpost',()=>new THREE.CylinderGeometry(.06,.06,1.2,8)),tm,x,.4,dz);}});
 for(const z of [-1.8,1.8])for(const y of [0,.4]){const b=add(truss,geo('tbar',()=>new THREE.CylinderGeometry(.05,.05,13.4,8)),tm,0,y,z);b.rotation.z=Math.PI/2;}
 for(let i=0;i<14;i++){const d=add(truss,geo('tdiag',()=>new THREE.CylinderGeometry(.02,.02,.6,6)),tm,-6.4+i*1,.2,1.8);d.rotation.z=i%2?.7:-.7;const d2=add(truss,geo('tdiag',()=>null),tm,-6.4+i*1,.2,-1.8);d2.rotation.z=i%2?.7:-.7;}
 for(let i=0;i<6;i++){const h=new THREE.Group();h.position.set(-5.5+i*2.2,-.15,1.8);truss.add(h);box(h,.36,.18,.3,'#1D1B1F',0,-.1,0,.04);const yk=add(h,geo('yoke',()=>new THREE.TorusGeometry(.2,.03,6,16,Math.PI)),mat('#1D1B1F'),0,-.2,0);yk.rotation.z=Math.PI;
  const head=new THREE.Group();head.position.y=-.36;h.add(head);add(head,geo('mhead',()=>new THREE.CylinderGeometry(.16,.13,.36,16)),mat('#1D1B1F',{rough:.4}),0,-.1,0);add(head,geo('mlens',()=>new THREE.CircleGeometry(.12,16)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,1.9,1.4)}),0,-.29,0,false).rotation.x=Math.PI/2;
  const beam=new THREE.Mesh(geo('beam',()=>{const g=new THREE.ConeGeometry(1.3,TT-1.9,24,1,true);g.translate(0,-(TT-1.9)/2,0);return g;}),new THREE.MeshBasicMaterial({color:['#FFD9A0','#F4B6C2','#FFE7C4'][i%3],transparent:true,opacity:.045,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));beam.position.y=-.28;head.add(beam);
  A.beams.push({head,beam,ph:i*1.1});}
 // two big softboxes either side, and a hazer glow
 const key=new THREE.SpotLight('#FFF1DA',14,22,.6,.5,1.2);key.position.set(-7,TT-1.8,3.5);key.target.position.set(-5.4,1.8,-1.6);st.add(key);st.add(key.target);
 // cameras: a studio camera in the room, a jib with a long arm, a handheld on a shoulder rig
 A.camMain=camera(st,-7,.08,3.0,Math.PI,{h:1.6});
 {const g=new THREE.Group();g.position.set(1.3,.09,2.3);st.add(g);[0,2.1,4.2].forEach(a=>{const l=add(g,geo('jleg',()=>new THREE.CylinderGeometry(.04,.03,1.3,6)),mat(BLACK),Math.sin(a)*.4,.6,Math.cos(a)*.4);l.rotation.set(Math.cos(a)*.35,0,-Math.sin(a)*.35);});
  add(g,geo('jpost2',()=>new THREE.CylinderGeometry(.07,.07,1.9,10)),mat(BLACK),0,2.1,0);const arm=new THREE.Group();arm.position.y=3.05;g.add(arm);const ab=add(arm,geo('jarm',()=>new THREE.CylinderGeometry(.05,.05,5.2,8)),mat('#BFC3C7',{rough:.35,metalness:.5}),0,0,0);ab.rotation.z=Math.PI/2;ab.position.x=-1.6;
  box(arm,.4,.3,.4,'#262119',1.1,-.15,0,.04);const ch=new THREE.Group();ch.position.set(-4.2,0,0);arm.add(ch);box(ch,.34,.28,.44,'#25221F',0,-.32,0,.06);const ln=add(ch,geo('jlens',()=>new THREE.CylinderGeometry(.1,.12,.26,16)),mat('#25221F'),0,-.18,-.3);ln.rotation.x=Math.PI/2;A.jib={g,arm,ch};}
 // the seats: three tiers rising toward the front
 const velvet=mat('#B44D5C',{rough:.95});
 for(let r=0;r<3;r++){const y=.08+r*.38,z=.7+r*1.25;box(st,14,r*.38+.02,1.2,'#3A2E3E',-6.8,.08,z+.05,.02);if(r)box(st,14,.02,1.2,'#4A3B4E',-6.8,y-.02,z+.05,.01);
  for(let i=0;i<9;i++){const x=-12.6+i*1.45+(r%2)*.4;if(x>-.6)continue;const g=new THREE.Group();g.position.set(x,y,z);st.add(g);box(g,.62,.18,.56,velvet,0,.32,.05,.06);box(g,.62,.62,.14,velvet,0,.36,.3,.06);box(g,.06,.32,.5,'#2A2228',-.33,.1,.05,.02);box(g,.06,.32,.5,'#2A2228',.33,.1,.05,.02);A.seats.push({x,y:y,z:z,r});}}

 /* ===== CONTROL ROOM ===== */
 const cr=new THREE.Group();cr.position.y=F;B.add(cr);const CH=TOP-F;// the control booth sits upstairs, behind glass that looks down onto the stage
 // the feeds every screen in the house can show
 const feeds=[SCR.slide,(c,w,h)=>{c.fillStyle='#1E1D22';c.fillRect(0,0,w,h);c.fillStyle='#3A2E3E';c.fillRect(0,h*.55,w,h*.45);for(let i=0;i<8;i++){c.fillStyle=['#E58F7A','#7FB3D5','#F2C14E','#9DBB7A'][i%4];c.beginPath();c.arc(30+i*38,h*.62,10,0,7);c.fill();}c.fillStyle='#EAC3A2';c.beginPath();c.arc(w/2,h*.32,20,0,7);c.fill();c.fillStyle='#C98F2E';c.beginPath();c.arc(w/2,h*.62,34,Math.PI,0);c.fill();},SCR.call,
  (c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#30313D';c.font=`700 16px ${FONT}`;c.fillText('Payments',12,24);for(let i=0;i<6;i++){c.fillStyle='#E7F6EC';c.fillRect(12,38+i*26,w-24,20);c.fillStyle='#16A34A';c.fillRect(18,44+i*26,40,8);c.fillStyle='#C9CCD6';c.fillRect(70,44+i*26,w-110,8);}},
  (c,w,h)=>{c.fillStyle='#F7F7F8';c.fillRect(0,0,w,h);c.fillStyle='#232333';c.font=`700 15px ${FONT}`;c.fillText('Chat',12,22);for(let i=0;i<7;i++){c.fillStyle=['#E58F7A','#7FB3D5','#9DBB7A'][i%3];c.beginPath();c.arc(20,44+i*22,7,0,7);c.fill();c.fillStyle='#CFD0D6';c.fillRect(34,40+i*22,w-60-(i%3)*30,8);}},
  SCR.slide,(c,w,h)=>{c.fillStyle='#111';c.fillRect(0,0,w,h);for(let i=0;i<20;i++){const x=20+i*14;c.fillStyle=i<14?'#7CE38B':i<17?'#E8C04A':'#E5483A';c.fillRect(x,h-30-Math.abs(Math.sin(i))*60,10,Math.abs(Math.sin(i))*60+10);}},
  (c,w,h)=>{c.fillStyle='#1E1D22';c.fillRect(0,0,w,h);c.fillStyle='#D8C3AC';c.fillRect(0,0,w,h);c.fillStyle='#EAC3A2';c.beginPath();c.arc(w/2,h*.4,36,0,7);c.fill();c.fillStyle='#C98F2E';c.beginPath();c.arc(w/2,h*1.0,70,Math.PI,0);c.fill();c.fillStyle='#E5483A';c.beginPath();c.arc(18,18,7,0,7);c.fill();},
  (c,w,h)=>{c.fillStyle='#14131A';c.fillRect(0,0,w,h);c.fillStyle='#E5483A';c.font=`800 40px ${FONT}`;c.textAlign='center';c.fillText('00:42:17',w/2,h/2+14);}];
 // after real broadcast galleries: a curved console facing a wall of screens, a raised producer row behind a wood rail,
 // dark slatted walls, carpet tiles, recessed spots and track lights
 const tiles=canvas(256,256,(c,w,h)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=(x+y)%2?'#4A443B':'#5A5347';c.fillRect(x*64,y*64,64,64);c.strokeStyle='rgba(0,0,0,.25)';for(let k=0;k<64;k+=6){c.beginPath();if((x+y)%2){c.moveTo(x*64+k,y*64);c.lineTo(x*64+k,y*64+64);}else{c.moveTo(x*64,y*64+k);c.lineTo(x*64+64,y*64+k);}c.stroke();}}},{rep:[3,3]});
 add(cr,new THREE.PlaneGeometry(11.9,D-.1),mat('#fff',{map:tiles,rough:1,bump:.15}),9,.086,0,false).rotation.x=-Math.PI/2;
 const slats=canvas(256,256,(c,w,h)=>{c.fillStyle='#17161B';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=10){c.fillStyle='#2A272F';c.fillRect(x,0,6,h);}},{rep:[6,2]});
 add(cr,new THREE.PlaneGeometry(11.8,CH-.5),mat('#fff',{map:slats,rough:.9,bump:.3}),9,(CH-.5)/2+.08,BACK+.32,false);add(cr,new THREE.PlaneGeometry(D-.4,CH-.5),mat('#fff',{map:slats,rough:.9,bump:.3}),W/2-.32,(CH-.5)/2+.08,0,false).rotation.y=-Math.PI/2;
 glassPane(cr,8.2,CH-.1,3.05,.08,-1.4,Math.PI/2);box(cr,.25,CH-.02,2.6,'#2A2830',3.05,.08,4.2,.03);
 // ceiling: recessed spots and a track of little heads
 for(let i=0;i<4;i++)for(let k=0;k<2;k++)add(cr,geo('rspot',()=>new THREE.CircleGeometry(.11,16)),new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.9,1.6)}),5.2+i*2.6,CH-.03,-2.6+k*3.4,false).rotation.x=Math.PI/2;
 box(cr,9.6,.05,.08,BLACK,9,CH-.5,1.4,.01);for(let i=0;i<7;i++){const h=add(cr,geo('trk',()=>new THREE.CylinderGeometry(.06,.08,.2,12)),mat(BLACK),5.0+i*1.35,CH-.16,1.4);h.rotation.x=.5;}
 // the multiview wall: program and preview big, a grid of camera and source feeds, each with a tally label
 const lab=(f,t,col)=>(c,w,h)=>{f(c,w,h);c.fillStyle='rgba(0,0,0,.75)';c.fillRect(0,h-22,w,22);c.fillStyle=col;c.fillRect(0,h-22,6,22);c.fillStyle='#fff';c.font=`700 15px ${FONT}`;c.fillText(t,12,h-6);};
 const MV=[[feeds[0],'PGM','#E5483A',9.0,2.75,2.5,1.4],[feeds[7],'PVW','#3BD16F',6.3,2.75,2.5,1.4],[feeds[2],'STRIPE','#7CC4E3',11.7,2.75,2.5,1.4]];
 const small=[[feeds[1],'CAM 1'],[feeds[7],'CAM 2'],[feeds[4],'CHAT'],[feeds[6],'AUDIO'],[feeds[8],'CLOCK'],[feeds[3],'PAYMENTS'],[feeds[5],'SLIDES'],[feeds[1],'JIB'],[feeds[2],'CALL'],[feeds[0],'NEXT'],[feeds[4],'Q&A'],[feeds[7],'WIDE']];
 small.forEach(([f,t],i)=>MV.push([f,t,'#B6AFC4',5.0+(i%6)*1.6+(i%6>2?.2:0),1.15+Math.floor(i/6)*.8,1.5,.72]));
 MV.forEach(([f,t,col,x,y,w,h])=>{box(cr,w+.08,h+.08,.08,'#0B0A0E',x,y-.04,BACK+.42,.02);add(cr,new THREE.PlaneGeometry(w,h),screenMat(lab(f,t,col),320,Math.round(320*h/w)),x,y+h/2,BACK+.47,false);});
 [[4.2,3.9,'00:42:17'],[13.8,3.9,'LIVE']].forEach(([x,y,t])=>{const cv=canvas(256,64,(c,w,h)=>{c.fillStyle='#120F10';c.fillRect(0,0,w,h);c.fillStyle=t==='LIVE'?'#FF4A3A':'#FFB347';c.font=`800 44px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2+2);});add(cr,new THREE.PlaneGeometry(1.2,.3),new THREE.MeshBasicMaterial({map:cv,toneMapped:false,color:new THREE.Color(1.4,1.3,1.3)}),x,y,BACK+.47,false);});
 // the curved console: wood top, dark front, monitors on arms, switcher and sound desk set into the top
 const CX=9,CZ=1.4,RI=3.1,RO=4.0,AA=-2.25,AB=-.89;
 {const s=new THREE.Shape();s.absarc(0,0,RO,AA,AB,false);s.absarc(0,0,RI,AB,AA,true);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:.86,bevelEnabled:false,curveSegments:32});g.rotateX(Math.PI/2);g.translate(0,.86,0);add(cr,g,mat('#22212A',{rough:.6}),CX,.086,CZ);
  const s2=new THREE.Shape();s2.absarc(0,0,RO+.1,AA-.02,AB+.02,false);s2.absarc(0,0,RI-.12,AB+.02,AA-.02,true);s2.closePath();const t=new THREE.ExtrudeGeometry(s2,{depth:.07,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:32});t.rotateX(Math.PI/2);t.translate(0,.07,0);add(cr,t,mat('#fff',{map:woodTex('#A26E44',3,'ctop'),rough:.4}),CX,.95,CZ);}
 const sw=canvas(512,128,(c,w,h)=>{c.fillStyle='#1B1A20';c.fillRect(0,0,w,h);for(let r=0;r<3;r++)for(let i=0;i<14;i++){c.fillStyle=r===0&&i===3?'#E5483A':r===1&&i===5?'#5BD67A':'#3B3946';c.beginPath();c.roundRect(14+i*34,14+r*34,26,24,4);c.fill();}c.fillStyle='#BFC3C7';c.fillRect(w-40,20,10,90);});
 const mix=canvas(512,128,(c,w,h)=>{c.fillStyle='#22212A';c.fillRect(0,0,w,h);for(let i=0;i<16;i++){c.fillStyle='#3B3946';c.fillRect(16+i*30,14,6,100);c.fillStyle='#E9E6E1';c.fillRect(10+i*30,20+((i*37)%70),18,10);c.fillStyle=i%3?'#7CE38B':'#E8C04A';c.beginPath();c.arc(19+i*30,8,3,0,7);c.fill();}});
 const onArc=(a,r,y)=>new THREE.Vector3(CX+Math.cos(a)*r,y,CZ+Math.sin(a)*r);
 [[-2.08,sw],[-1.57,sw],[-1.06,mix]].forEach(([a,tx])=>{const p=onArc(a,3.38,1.04);const m=add(cr,new THREE.PlaneGeometry(.95,.42),mat('#fff',{map:tx,rough:.4}),p.x,p.y,p.z,false);m.rotation.order='YXZ';m.rotation.y=-a-Math.PI/2;m.rotation.x=-Math.PI/2+.2;});
 [[-2.2,feeds[2]],[-1.95,feeds[3]],[-1.7,feeds[0]],[-1.44,feeds[7]],[-1.19,feeds[6]],[-.96,feeds[4]]].forEach(([a,f])=>{const p=onArc(a,3.82,1.02);const g=new THREE.Group();g.position.copy(p);g.rotation.y=-a-Math.PI/2;cr.add(g);
  box(g,.06,.32,.06,'#141318',0,0,0,.01);box(g,.86,.52,.05,'#141318',0,.3,0,.02);add(g,new THREE.PlaneGeometry(.8,.46),screenMat(f,256,148),0,.56,.03,false);});
 // the three seats at the console (mesh office chairs), facing the wall
 [[-2.06],[-1.57],[-1.08]].forEach(([a])=>{const p=onArc(a,2.55,.086);chair(cr,p.x,.086,p.z,Math.atan2(Math.cos(a),Math.sin(a)),'#2A2830');});
 // the raised producer row behind a wood rail
 {const g=new THREE.Group();cr.add(g);box(g,8.4,.36,2.2,'#2E2A30',8.4,.086,3.9,.03);add(g,new THREE.PlaneGeometry(8.3,2.1),mat('#fff',{map:tiles,rough:1}),8.4,.45,3.9,false).rotation.x=-Math.PI/2;
  add(g,new THREE.BoxGeometry(8.4,.03,.03),new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,1.6,1.2)}),8.4,.1,2.78,false);
  const rw=mat('#fff',{map:woodTex('#A26E44',2,'rail'),rough:.4});box(g,8.2,.09,.12,rw,8.4,1.42,2.85,.03);for(let i=0;i<9;i++)box(g,.07,1.0,.07,rw,4.4+i*1.0,.44,2.85,.02);
  box(g,6.0,.78,.7,'#22212A',8.0,.446,4.1,.03);box(g,6.2,.06,.82,mat('#fff',{map:woodTex('#A26E44',3,'pdesk'),rough:.4}),8.0,1.22,4.1,.02);
  [6.0,7.6,9.2].forEach((x,i)=>{box(g,.7,.42,.05,'#141318',x,1.3,3.8,.02);add(g,new THREE.PlaneGeometry(.64,.36),screenMat([feeds[8],feeds[0],feeds[3]][i],256,144),x,1.51,3.77,false).rotation.y=Math.PI;});
  for(let i=0;i<3;i++)box(g,.05,.28,.05,'#0B0A0E',6.0+i*1.6,1.25,3.82,.01);
  [6.8,9.0].forEach(x=>chair(g,x,.446,4.85,Math.PI,'#2A2830'));}
 // equipment rack, stairs up the right side, a phone, a water bottle
 {const g=new THREE.Group();g.position.set(14.2,.08,-2.6);cr.add(g);box(g,.8,2.2,.9,'#1C1B22',0,0,0,.04);A.leds=[];for(let r=0;r<8;r++){box(g,.7,.2,.02,'#2C2B33',0,.2+r*.25,.46,.01);for(let k=0;k<4;k++){const l=add(g,geo('led2',()=>new THREE.SphereGeometry(.018,6,4)),new THREE.MeshBasicMaterial({color:['#7CE38B','#E8C04A','#7CE38B','#7CC4E3'][k]}),-.25+k*.06,.3+r*.25,.48,false);A.leds.push(l);}}}
 
 add(cr,geo('wbot',()=>new THREE.CylinderGeometry(.05,.05,.24,12)),new THREE.MeshPhysicalMaterial({color:'#DDEFF2',transparent:true,opacity:.5,roughness:.05}),6.4,1.1,-1.85);
 const crl=new THREE.PointLight('#A8B8FF',1.3,10,1.5);crl.position.set(9,3.2,-1.5);cr.add(crl);const crl2=new THREE.PointLight('#FFD9A8',.9,8,1.5);crl2.position.set(8,3.3,3.6);cr.add(crl2);

 /* ===== CHAT ROOM (upstairs, left of the control room) ===== */
 const ch=new THREE.Group();B.add(ch);const Y=0;// chat room and green room are on the ground floor, under the control booth
 box(ch,.2,F-.42,8,mat('#F2EEE8',{map:X.brick,bump:.1}),9,Y,BACK+4,.03);
 const chatWall=canvas(512,288,(c,w,h)=>{c.fillStyle='#F7F7F8';c.fillRect(0,0,w,h);c.fillStyle='#232333';c.font=`800 24px ${FONT}`;c.fillText('Live chat',18,34);
  const msgs=['Day 1 is gold already','Where do I find the replay?','Can I join the program later?','This is exactly my problem','Taking notes!','Q: does this work for coaches?'];msgs.forEach((m,i)=>{c.fillStyle=['#E58F7A','#7FB3D5','#9DBB7A','#C79BD8','#F2C14E','#6CC3B5'][i];c.beginPath();c.arc(32,66+i*36,12,0,7);c.fill();c.fillStyle='#232333';c.font=`600 17px ${FONT}`;c.fillText(m,54,72+i*36);});});
 box(ch,4.4,2.5,.08,'#141318',6,Y+.9,BACK+.42,.02);add(ch,new THREE.PlaneGeometry(4.2,2.36),screenMat((c,w,h)=>c.drawImage(chatWall.image,0,0,w,h),512,288),6,Y+.9+1.25,BACK+.47,false);
 [[4.6,'#F2E7D2'],[7.4,'#E7EEF2']].forEach(([x,col],i)=>{const g=new THREE.Group();g.position.set(x,Y+.08,-3.6);ch.add(g);box(g,2.2,.06,1.0,'#FBFAF7',0,.98,0,.02);[-1,1].forEach(k=>box(g,.05,.98,.9,'#FBFAF7',k*1.05,0,0,.02));
  const lap=new THREE.Group();lap.position.set(0,1.02,0);g.add(lap);box(lap,.8,.03,.55,'#D6D8DB',0,0,0,.02);const sc=new THREE.Group();sc.position.set(0,0,-.27);sc.rotation.x=-.3;lap.add(sc);box(sc,.8,.52,.03,'#D6D8DB',0,0,0,.02);add(sc,new THREE.PlaneGeometry(.74,.46),screenMat(feeds[4],320,200),0,.26,.02,false);
  smallPlant(g,.8,1.01,.1,.6);chair(ch,x,Y+.08,-2.65,Math.PI,col,{type:'boucle'});});
 rug(ch,6,Y+.08,-.4,4.4,2.4,X.jute);{const bb=add(ch,geo('bean2',()=>{const g=new THREE.SphereGeometry(.55,24,16);g.scale(1,.6,1);return g;}),mat(P.rose,{rough:.9}),4.4,Y+.4,1.4);}
 pendant(ch,6,F-.42,-1.2,1.1,'#D9824A');
 // the chat room, dressed: a pink neon CHAT sign on the brick, a corkboard of sticky notes, desk lamps, headsets,
 // second screens, a snack shelf with a little fridge, plants with species, and warm pools of light
 {const nc=canvas(256,96,(c,w,h)=>{c.clearRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';c.shadowColor='#FF6FA8';c.shadowBlur=18;c.fillStyle='#FFD0E2';c.font=`800 64px ${FONT}`;c.fillText('chat',w/2,h/2+4);});
  const n=add(ch,new THREE.PlaneGeometry(1.6,.6),new THREE.MeshBasicMaterial({map:nc,transparent:true,toneMapped:false,color:new THREE.Color(1.4,1.3,1.3)}),8.88,3.1,.2,false);n.rotation.y=-Math.PI/2;
  const cork=canvas(256,192,(c,w,h)=>{c.fillStyle='#C49A6C';c.fillRect(0,0,w,h);for(let i=0;i<700;i++){c.fillStyle=`rgba(${rnd()<.5?'120,80,40':'230,200,160'},.35)`;c.fillRect(rnd()*w,rnd()*h,2,2);}const cols=['#F7E36B','#F4A6C0','#9EE0C8','#A8C8F0','#F7E36B'];for(let i=0;i<14;i++){const x=12+(i%5)*48,y=12+Math.floor(i/5)*60;c.save();c.translate(x+20,y+20);c.rotate((rnd()-.5)*.2);c.fillStyle=cols[i%5];c.fillRect(-20,-20,40,40);c.fillStyle='rgba(0,0,0,.35)';for(let k=0;k<3;k++)c.fillRect(-14,-10+k*8,22+rnd()*6,2);c.restore();c.fillStyle='#C9483E';c.beginPath();c.arc(x+20,y+4,3,0,7);c.fill();}});
  box(ch,1.9,1.4,.06,'#8A6448',8.86,1.4,-2.6,.02).rotation.y=Math.PI/2;const cb=add(ch,new THREE.PlaneGeometry(1.8,1.3),mat('#fff',{map:cork,rough:.95}),8.82,2.1,-2.6,false);cb.rotation.y=-Math.PI/2;
  [4.6,7.4].forEach((x,i)=>{const g=new THREE.Group();g.position.set(x,.08,-3.6);ch.add(g);
   const lp=new THREE.Group();lp.position.set(-.85,1.02,-.25);g.add(lp);add(lp,new THREE.CylinderGeometry(.1,.12,.04,16),mat('#262119'),0,.02,0);const arm=add(lp,new THREE.CylinderGeometry(.015,.015,.6,6),mat('#262119'),0,.3,0);arm.rotation.z=.3;add(lp,new THREE.ConeGeometry(.12,.16,16,1,true),new THREE.MeshStandardMaterial({color:i?'#C98F2E':'#3C9AA8',side:THREE.DoubleSide,roughness:.4}),.12,.6,0).rotation.z=-2.2;
   const ll=new THREE.PointLight('#FFD9A0',.9,2.6,1.6);ll.position.set(-.7,1.45,-.1);g.add(ll);
   const sm=new THREE.Group();sm.position.set(.55,1.02,-.32);sm.rotation.y=-.35;g.add(sm);box(sm,.06,.28,.06,'#262119',0,0,0,.01);box(sm,.62,.38,.04,'#141318',0,.28,0,.01);add(sm,new THREE.PlaneGeometry(.58,.34),screenMat(SCR.notes||SCR.slide,256,150),0,.47,.025,false);
   const hs=add(g,new THREE.TorusGeometry(.1,.018,6,20,Math.PI),mat('#262119'),-.35,1.12,.25,false);hs.rotation.set(-Math.PI/2+.3,0,0);
   add(g,new THREE.CylinderGeometry(.045,.04,.11,12),mat(i?'#C77E82':'#F7F3EA'),.25,1.07,.25);});
  {const g=new THREE.Group();g.position.set(3.55,.08,-4.75);ch.add(g);box(g,.65,.85,.6,'#E9E4DA',0,0,0,.05);box(g,.04,.3,.04,'#BFC3C7',.25,.5,.31,.01);
   const sh=mat('#fff',{map:woodTex('#B98A5E',2,'shf'),rough:.6});box(g,1.2,.04,.3,sh,.3,1.5,-.12,.01);box(g,1.2,.04,.3,sh,.3,1.95,-.12,.01);
   for(let i=0;i<6;i++)box(g,.14,.2,.12,['#F2C14E','#C77E82','#7FB3D5','#9DBB7A','#E58F7A','#C79BD8'][i],-.15+i*.18,1.54,-.12,.02);for(let i=0;i<4;i++)add(g,new THREE.CylinderGeometry(.05,.05,.18,12),mat(['#F7F3EA','#C98F2E','#262119','#F7F3EA'][i]),-.1+i*.2,2.08,-.12);}
  PL.pot(ch,8.4,.08,-4.7,.3,.45,'terracotta');PL.monstera2(ch,8.4,.5,-4.7,.9);PL.pot(ch,8.5,.08,3.6,.28,.45,'basket');PL.fiddle(ch,8.5,.5,3.6,1.8);
  const pool=canvas(128,128,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,214,150,.4)');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,w,h);});
  [[6,-1.2,2.4],[4.6,-3.2,1.2],[7.4,-3.2,1.2]].forEach(([x,z,r])=>{const m=add(ch,new THREE.PlaneGeometry(r*2,r*2),new THREE.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),x,.13,z,false);m.rotation.x=-Math.PI/2;});}


 /* ===== GREEN ROOM ===== */
 // after real dressing rooms and AC studio rooms: rose-striped walls, a long counter under a mirror ringed with bulbs,
 // a director's chair, a ring light, a costume rack, a gallery of frames, a TV showing the stage, a velvet sofa on a shaggy rug,
 // a window onto a city at dusk, a suitcase with stickers and an ON AIR box
 const gr=new THREE.Group();B.add(gr);
 const stripes=canvas(256,256,(c,w,h)=>{for(let x=0;x<w;x+=32){c.fillStyle='#D9A0A0';c.fillRect(x,0,16,h);c.fillStyle='#E9BDB8';c.fillRect(x+16,0,16,h);}},{rep:[5,1]});
 const wallM=mat('#fff',{map:stripes,bump:.05,rough:.8});
 add(gr,new THREE.PlaneGeometry(6,F-.5),wallM,12,Y+(F-.5)/2+.08,BACK+.32,false);add(gr,new THREE.PlaneGeometry(D-.4,F-.5),wallM,W/2-.33,Y+(F-.5)/2+.08,0,false).rotation.y=-Math.PI/2;
 add(gr,new THREE.PlaneGeometry(8,F-.5),wallM,9.11,Y+(F-.5)/2+.08,BACK+4,false).rotation.y=Math.PI/2;
 for(const [x,z,w,ry] of [[12,BACK+.34,6,0],[W/2-.35,0,D-.4,-Math.PI/2],[9.13,BACK+4,8,Math.PI/2]]){const m=add(gr,new THREE.BoxGeometry(w,.7,.04),mat('#8E2A2E',{rough:.7}),x,Y+.43,z,false);m.rotation.y=ry;}
 // the counter and the big mirror ringed with bulbs
 {const g=new THREE.Group();g.position.set(12.1,Y+.08,BACK+.62);gr.add(g);const dk=mat('#3A2A24',{rough:.45});box(g,5.0,.82,.62,dk,0,0,0,.03);box(g,5.1,.06,.7,mat('#fff',{map:woodTex('#6E4A34',3,'gct'),rough:.35}),0,.82,0,.02);
  for(let i=0;i<4;i++)box(g,1.1,.6,.02,'#4A362E',-1.8+i*1.2,.12,.32,.02);
  box(g,4.6,1.4,.06,'#C9A86A',0,1.2,-.26,.02);add(g,new THREE.PlaneGeometry(4.4,1.24),new THREE.MeshPhysicalMaterial({color:'#D8E2E4',roughness:.04,metalness:.7}),0,1.82,-.22,false);
  const BM=new THREE.MeshBasicMaterial({color:new THREE.Color(2.1,1.85,1.35)});for(let i=0;i<14;i++)add(g,geo('gbulb',()=>new THREE.SphereGeometry(.065,12,10)),BM,-2.15+i*.33,2.62,-.18,false);
  for(let k of [-2.3,0,2.3])for(let i=0;i<4;i++)add(g,geo('gbulb',()=>null),BM,k,1.15+i*.33,-.18,false);
  // on the counter: makeup, brushes in a cup, a bouquet, a wig head, a water bottle, a ring light
  for(let i=0;i<6;i++)add(g,geo('mk',()=>new THREE.CylinderGeometry(.035,.035,.14,10)),mat(['#C77E82','#262119','#E9E1D3','#C98F2E','#B23A3A','#6E6079'][i]),-1.7+i*.12,.92,.05);
  add(g,geo('bcup',()=>new THREE.CylinderGeometry(.06,.06,.16,12)),mat('#F7F3EA'),-.9,.93,.0);for(let i=0;i<4;i++){const b=add(g,geo('brush',()=>new THREE.CylinderGeometry(.01,.01,.22,6)),mat('#262119'),-.9+(i-1.5)*.02,1.06,0,false);b.rotation.z=(i-1.5)*.12;}
  {const v=add(g,geo('gvase',()=>new THREE.CylinderGeometry(.08,.06,.3,14)),new THREE.MeshPhysicalMaterial({color:'#E3EEF0',transparent:true,opacity:.55,roughness:.05}),1.6,.99,-.05);for(let i=0;i<9;i++)add(g,geo('gfl',()=>new THREE.SphereGeometry(.07,10,8)),mat(['#F4EFE6','#F2D4CF','#C77E82','#F0CF78'][i%4]),1.6+Math.cos(i*.9)*.12,1.22+(i%3)*.05,-.05+Math.sin(i*1.3)*.1,false);}
  add(g,geo('whead',()=>new THREE.SphereGeometry(.13,16,12)),mat('#EDE6DA'),.7,1.12,-.02);add(g,geo('wneck',()=>new THREE.CylinderGeometry(.05,.08,.18,12)),mat('#EDE6DA'),.7,.93,-.02);add(g,geo('wig',()=>{const q=new THREE.SphereGeometry(.16,16,12,0,Math.PI*2,0,Math.PI*.62);return q;}),mat('#B23A3A',{rough:.9}),.7,1.15,-.04);
  const rl=add(g,geo('ring',()=>new THREE.TorusGeometry(.2,.03,10,28)),new THREE.MeshBasicMaterial({color:new THREE.Color(2.2,2.1,2.0)}),-.2,1.2,.05,false);box(g,.03,.25,.03,'#262119',-.2,.86,.05,.01);
  const vl=new THREE.PointLight('#FFE2B0',2.2,4.5,1.6);vl.position.set(0,1.9,.5);g.add(vl);}
 // the director's chair at the counter, lettered YOU
 {const g=new THREE.Group();g.position.set(11.6,Y+.08,BACK+1.5);g.rotation.y=Math.PI;gr.add(g);const wd=mat('#fff',{map:woodTex('#C9A16B',2,'dch'),rough:.5});
  [-1,1].forEach(k=>{const a=box(g,.05,.95,.05,wd,k*.26,0,.22,.01);a.rotation.x=.3;const b=box(g,.05,.95,.05,wd,k*.26,0,-.22,.01);b.rotation.x=-.3;box(g,.05,.62,.05,wd,k*.26,.62,.28,.01);box(g,.06,.05,.5,wd,k*.28,.7,0,.01);});
  box(g,.52,.03,.44,'#262119',0,.56,0,.01);const yc=canvas(256,96,(c,w,h)=>{c.fillStyle='#262119';c.fillRect(0,0,w,h);c.fillStyle='#F7F1E4';c.font=`800 54px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('YOU',w/2,h/2+3);});
  add(g,new THREE.BoxGeometry(.56,.24,.02),[mat('#262119'),mat('#262119'),mat('#262119'),mat('#262119'),mat('#fff',{map:yc}),mat('#fff',{map:yc})],0,1.08,.29,false);}
 // the costume rack along the divider wall, with sparkle and a feather boa
 {const g=new THREE.Group();g.position.set(9.6,Y+.08,-.4);g.rotation.y=Math.PI/2;gr.add(g);const gm=mat('#C9A86A',{metalness:.6,rough:.3});[-1,1].forEach(k=>box(g,.05,1.75,.05,gm,k*1.05,0,0,.02));box(g,2.2,.04,.04,gm,0,1.72,0,.02);[-1,1].forEach(k=>box(g,.5,.04,.05,gm,k*1.05,0,0,.01));
  const sparkle=canvas(64,64,(c,w,h)=>{c.fillStyle='#C9A86A';c.fillRect(0,0,w,h);for(let i=0;i<120;i++){c.fillStyle=['#FFF3C8','#E0B25C','#8A6A2E'][i%3];c.fillRect((i*37)%w,(i*53)%h,3,3);}});
  [['#B23A3A'],['#262119'],['spark'],['#F2D4CF'],['#3C9AA8'],['#C98F2E'],['#F7F3EA']].forEach(([c],i)=>{const m=c==='spark'?new THREE.MeshStandardMaterial({map:sparkle,metalness:.8,roughness:.25}):mat(c,{rough:.8});const d=box(g,.12,1.1,.5,m,-.9+i*.3,.55,0,.05);d.rotation.y=.15;add(g,geo('hang',()=>new THREE.TorusGeometry(.08,.008,4,12,Math.PI)),gm,-.9+i*.3,1.7,0,false);});
  for(let i=0;i<10;i++)add(g,geo('boa',()=>new THREE.SphereGeometry(.07,8,6)),mat('#F2D4CF',{rough:1}),.95,1.6-i*.12,.18+Math.sin(i)*.04,false);}
 // the velvet sofa on a shaggy rug, a side table and lamp
 rug(gr,12.6,Y+.08,.5,3.4,2.8,X.jute);
 {const g=new THREE.Group();g.position.set(13.6,Y+.08,.4);g.rotation.y=-Math.PI/2+.1;gr.add(g);const vm=mat('#6F7F45',{rough:.95});box(g,2.4,.42,.95,vm,0,.12,0,.16);box(g,2.4,.72,.28,vm,0,.42,-.36,.13);[-1.12,1.12].forEach(x=>box(g,.28,.6,.95,'#5E6C3A',x,.22,0,.12));
  [-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.05,.12,.05,'#3A2A24',a*1.1,0,b*.38,.01)));box(g,.45,.4,.16,'#E9BDB8',-.7,.68,-.18,.1).rotation.z=.2;box(g,.45,.4,.16,'#C9A86A',.7,.68,-.18,.1).rotation.z=-.2;}
 {const g=new THREE.Group();g.position.set(14.3,Y+.08,-1.6);gr.add(g);add(g,geo('stb',()=>new THREE.CylinderGeometry(.25,.25,.55,18)),mat('#3A2A24'),0,.28,0);add(g,geo('lbase',()=>new THREE.SphereGeometry(.14,16,12)),mat('#3C9AA8',{rough:.2}),0,.7,0);add(g,geo('lshade',()=>new THREE.CylinderGeometry(.18,.24,.3,20,1,true)),new THREE.MeshStandardMaterial({color:'#F6EBD6',emissive:'#FFD9A0',emissiveIntensity:.6,side:THREE.DoubleSide}),0,1.02,0);const l=new THREE.PointLight('#FFD9A0',1.2,4,1.6);l.position.set(0,1.0,.2);g.add(l);}
 // a window onto a city at dusk, above the sofa, with a frame gallery either side
 {const city=canvas(512,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5E4A7A');g.addColorStop(.55,'#E58F7A');g.addColorStop(1,'#F2C14E');c.fillStyle=g;c.fillRect(0,0,w,h);let x=0;while(x<w){const bw=20+((x*7)%30),bh=60+((x*13)%110);c.fillStyle='#2A2233';c.fillRect(x,h-bh,bw,bh);for(let y=h-bh+8;y<h-6;y+=14)for(let k=4;k<bw-6;k+=10)if((x+y+k)%3===0){c.fillStyle='#FFD98A';c.fillRect(x+k,y,4,6);}x+=bw+2;}});
  const wg=new THREE.Group();wg.position.set(W/2-.36,Y+2.2,.4);wg.rotation.y=-Math.PI/2;gr.add(wg);box(wg,2.2,1.3,.08,'#F7F3EA',0,-.65,0,.02);add(wg,new THREE.PlaneGeometry(2.0,1.1),new THREE.MeshBasicMaterial({map:city,color:new THREE.Color(1.1,1.05,1.05)}),0,0,.05,false);box(wg,2.0,.05,.05,'#F7F3EA',0,-.02,.06,.01);box(wg,.05,1.1,.05,'#F7F3EA',0,-.55,.06,.01);
  [[-2.3,0,.5,.62],[-2.3,-.75,.5,.5],[2.3,.15,.62,.5],[2.3,-.6,.45,.6],[-3.1,-.3,.4,.5]].forEach(([x,y,w,h],i)=>{box(wg,w+.08,h+.08,.04,'#C9A86A',x,y-(h+.08)/2,0,.01);add(wg,new THREE.PlaneGeometry(w,h),mat(['#D8CFC2','#B6AFC4','#E7D4C0','#C9C2B5','#D2B8A8'][i]),x,y,.03,false);});}
 // a TV showing the stage, high on the divider wall
 {const tv=new THREE.Group();tv.position.set(9.2,Y+2.75,2.0);tv.rotation.y=Math.PI/2;gr.add(tv);box(tv,1.3,.75,.06,'#141318',0,-.375,0,.02);add(tv,new THREE.PlaneGeometry(1.22,.68),screenMat(SCR.slide,256,144),0,0,.035,false);}
 // a suitcase with stickers and an ON AIR box on the floor
 {const sc=canvas(128,96,(c,w,h)=>{c.fillStyle='#8E2A2E';c.fillRect(0,0,w,h);[['#F7F1E4',14,14],['#3C9AA8',70,20],['#F0CF78',30,56],['#E9BDB8',84,58]].forEach(([col,x,y])=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,30,22,4);c.fill();});});
  const s=new THREE.Group();s.position.set(13.9,Y+.08,2.6);s.rotation.y=-.4;gr.add(s);add(s,new THREE.BoxGeometry(.7,.5,.24),[mat('#8E2A2E'),mat('#8E2A2E'),mat('#8E2A2E'),mat('#8E2A2E'),mat('#fff',{map:sc}),mat('#fff',{map:sc})],0,.25,0);box(s,.22,.06,.04,'#3A2A24',0,.5,0,.01);
  const oa=canvas(256,96,(c,w,h)=>{c.fillStyle='#262119';c.fillRect(0,0,w,h);c.fillStyle='#E5483A';c.beginPath();c.roundRect(12,12,w-24,h-24,8);c.fill();c.fillStyle='#FFF3EE';c.font=`800 48px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('ON AIR',w/2,h/2+2);});
  const o=new THREE.Group();o.position.set(10.2,Y+.08,3.0);o.rotation.y=.5;gr.add(o);add(o,new THREE.BoxGeometry(.8,.36,.3),[mat('#262119'),mat('#262119'),mat('#262119'),mat('#262119'),new THREE.MeshBasicMaterial({map:oa,color:new THREE.Color(1.3,1.2,1.2)}),mat('#262119')],0,.18,0,false);}
 PL.pot(gr,9.7,Y+.08,-4.6,.3,.5,'blush');PL.palm2(gr,9.7,Y+.55,-4.6,2.4);PL.pot(gr,14.5,Y+.08,3.8,.26,.4,'cream');PL.fern(gr,14.5,Y+.48,3.8,.9);
 const grl=new THREE.PointLight('#FFD2B0',1.4,8,1.5);grl.position.set(12,Y+3.1,.4);gr.add(grl);pendant(gr,12.4,F-.42,.6,.9,'#C98F2E');
 // stairs up to the control booth, along the chat room's left wall; the wall between the stage and the chat room
 for(let i=0;i<12;i++)box(B,1.1,.14,.5,mat('#fff',{map:woodTex('#6E5434',2,'cst'),rough:.6}),3.8,i*(F/12),3.2-i*.42,.03);
 box(B,.25,F-.42,D-.6,shell,3.05,.08,-.3,.03);
 // railing upstairs
 for(let i=0;i<13;i++){const x=3.4+i*.95;if(x>13.4)continue;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}box(B,11.4,.05,.06,BLACK,9,F+.95,D/2-.18,.02);

 /* ===== EXTERIOR ===== */
 const cream2=mat('#F3EADC',{rough:.7}),gold2=mat('#C98F2E',{rough:.32,metalness:.6}),plum2=mat('#4E4158',{rough:.8});A.bulbs=[];
 const bulbM=()=>new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.7,1.1)});
 const BULB=geo('mbulb',()=>new THREE.SphereGeometry(.07,10,8));
 // the theatre front, after old picture palaces: a cream facade facing the lawn with fluted pilasters, an arched
 // stained-glass window, a scalloped crest, a lettered marquee ringed with bulbs, a bulb-studded canopy, and a pointed LIVE blade
 const FX0=-15.3,FX1=-20.5,FZ0=-2.6,FZ1=3.8,FH=6.4,FC=(FX0+FX1)/2,FW=FX0-FX1;
 const fac=mat('#F1E7D6',{map:plasterTex('#F1E7D6'),bump:.05}),deepRed=mat('#8E2A2E',{rough:.55});
 {const g=new THREE.Group();B.add(g);
  box(g,FW,FH,FZ1-FZ0,fac,FC,0,(FZ0+FZ1)/2,.06);box(g,FW+.3,.5,FZ1-FZ0+.3,'#D6C8B4',FC,-.1,(FZ0+FZ1)/2,.06);
  box(g,FW+.4,.35,FZ1-FZ0+.4,cream2,FC,FH,(FZ0+FZ1)/2,.06);box(g,FW+.5,.1,FZ1-FZ0+.5,gold2,FC,FH-.12,(FZ0+FZ1)/2,.02);
  const F2=FZ1+.02;
  // fluted pilasters with gold capitals, on the front and the side
  const flute=canvas(64,256,(c,w,h)=>{c.fillStyle='#F6EEDF';c.fillRect(0,0,w,h);for(let x=4;x<w;x+=12){c.fillStyle='#D9CDB8';c.fillRect(x,0,5,h);}});
  [[FX1+.35,F2],[FX0-.35,F2],[FC-1.15,F2],[FC+1.15,F2]].forEach(([x,z])=>{box(g,.55,FH-.3,.24,mat('#fff',{map:flute,bump:.3}),x,.3,z+.1,.03);box(g,.7,.3,.32,gold2,x,FH-.45,z+.12,.03);box(g,.7,.3,.32,cream2,x,.2,z+.12,.03);});
  [-1.4,1.4].forEach(dz=>{box(g,.24,FH-.3,.55,mat('#fff',{map:flute,bump:.3}),FX1-.1,.3,(FZ0+FZ1)/2+dz,.03);box(g,.32,.3,.7,gold2,FX1-.12,FH-.45,(FZ0+FZ1)/2+dz,.03);});
  // the arched window, stained glass, glowing from inside
  const sg=canvas(256,320,(c,w,h)=>{c.fillStyle='#2E2533';c.fillRect(0,0,w,h);const cols=['#3FB6A8','#2E8F9A','#E86A8A','#F0A45C','#7FD1C6','#C44D6E'];for(let y=0;y<8;y++)for(let x=0;x<5;x++){c.fillStyle=cols[(x*3+y*5)%cols.length];c.fillRect(8+x*49,8+y*39,44,34);}c.fillStyle='#E9C46A';c.fillRect(w/2-3,0,6,h);c.fillRect(0,h*.45,w,6);});
  const ash=new THREE.Shape();ash.moveTo(-.95,0);ash.lineTo(.95,0);ash.lineTo(.95,1.3);ash.absarc(0,1.3,.95,0,Math.PI,false);ash.closePath();
  const aw=new THREE.ShapeGeometry(ash,24);const pa=aw.attributes.position,uv=aw.attributes.uv;for(let i=0;i<pa.count;i++){uv.setXY(i,(pa.getX(i)+.95)/1.9,pa.getY(i)/2.25);}
  add(g,aw,new THREE.MeshStandardMaterial({map:sg,emissive:'#FFFFFF',emissiveMap:sg,emissiveIntensity:.55,roughness:.2}),FC,3.75,F2+.06,false);
  const arch=new THREE.Shape();arch.absarc(0,1.3,1.18,0,Math.PI,false);arch.lineTo(-1.18,0);arch.lineTo(-.95,0);arch.lineTo(-.95,1.3);arch.absarc(0,1.3,.95,Math.PI,0,true);arch.lineTo(.95,0);arch.lineTo(1.18,0);arch.closePath();
  add(g,new THREE.ExtrudeGeometry(arch,{depth:.16,bevelEnabled:false,curveSegments:24}),gold2,FC,3.75,F2,false);
  // the scalloped crest on top, a fan of ribs
  const crest=new THREE.Shape();crest.moveTo(-2.2,0);for(let i=0;i<=9;i++){const a=Math.PI-i/9*Math.PI;crest.lineTo(Math.cos(a)*2.2+(i%2?0:0),Math.sin(a)*1.35*(i%2?1.06:1));}crest.lineTo(2.2,0);crest.closePath();
  add(g,new THREE.ExtrudeGeometry(crest,{depth:.3,bevelEnabled:true,bevelSize:.04,bevelThickness:.04,bevelSegments:2,curveSegments:24}),cream2,FC,FH+.35,FZ1-.25,false);
  for(let i=0;i<9;i++){const a=(i+.5)/9*Math.PI;const r=add(g,new THREE.BoxGeometry(.07,1.15,.06),gold2,FC+Math.cos(a)*.62,FH+.35+Math.sin(a)*.62,FZ1+.1,false);r.rotation.z=a-Math.PI/2;}
  add(g,geo('crestc',()=>new THREE.CylinderGeometry(.32,.32,.1,24,1,false,0,Math.PI)),gold2,FC,FH+.36,FZ1+.12,false).rotation.set(Math.PI/2,0,Math.PI/2);
  // the doors under the canopy: a wooden double door in the middle, poster cases either side, two steps
  const dw=mat('#fff',{map:woodTex('#8A5A34',2,'tdoor'),rough:.45});box(g,1.9,2.55,.12,dw,FC,.0,F2+.04,.02);[-1,1].forEach(k=>{add(g,new THREE.PlaneGeometry(.55,1.5),new THREE.MeshStandardMaterial({color:'#FFE2B0',emissive:'#FFC878',emissiveIntensity:.6,roughness:.2}),FC+k*.45,1.35,F2+.11,false);box(g,.05,.32,.05,gold2,FC+k*.12,1.1,F2+.14,.01);});
  const ps=canvas(256,384,(c,w,h)=>{c.fillStyle='#262119';c.fillRect(0,0,w,h);c.fillStyle='#C98F2E';c.font=`800 26px ${FONT}`;c.fillText('NOW SHOWING',22,56);c.fillStyle='#F7F1E4';c.font=`700 46px Georgia,serif`;c.fillText('Find your',22,150);c.fillText('first',22,200);c.fillText('clients',22,250);c.fillStyle='#C98F2E';c.font=`800 24px ${FONT}`;c.fillText('DAY 1 TO 3 · FREE',22,330);});
  [FC-1.75,FC+1.75].forEach(x=>{box(g,.9,1.4,.14,gold2,x,.55,F2+.05,.02);add(g,new THREE.PlaneGeometry(.76,1.24),new THREE.MeshStandardMaterial({map:ps,emissive:'#FFFFFF',emissiveMap:ps,emissiveIntensity:.25}),x,1.25,F2+.13,false);});
  box(g,FW+.2,.12,.9,cream2,FC,-.02,F2+.45,.03);box(g,FW-.4,.12,.5,cream2,FC,.1,F2+.25,.03);
  // the marquee: a deep red box with a black letter board ringed with bulbs, a bulb grid underneath
  const MZ=F2+.8,MY=2.85;box(g,FW+.6,.9,1.7,deepRed,FC,MY,MZ,.06);box(g,FW+.7,.1,1.8,gold2,FC,MY+.9,MZ,.02);box(g,FW+.7,.1,1.8,gold2,FC,MY-.04,MZ,.02);
  const lb=canvas(1024,256,(c,w,h)=>{c.fillStyle='#14110F';c.fillRect(0,0,w,h);c.fillStyle='#F7F1E4';c.font=`800 84px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('NOW SHOWING',w/2,78);c.fillText('YOUR 3-DAY EVENT',w/2,182);});
  add(g,new THREE.PlaneGeometry(FW-.2,.62),new THREE.MeshBasicMaterial({map:lb,color:new THREE.Color(1.15,1.12,1.1)}),FC,MY+.45,MZ+.86,false);
  for(let i=0;i<26;i++){[MY+.82,MY+.08].forEach(y=>{const b=add(g,BULB,bulbM(),FC-FW/2+.12+i*(FW-.24)/25,y,MZ+.88,false);A.bulbs.push(b);});}
  for(let r=0;r<4;r++)for(let i=0;i<12;i++){const b=add(g,BULB,bulbM(),FC-FW/2+.3+i*(FW-.6)/11,MY-.06,MZ-.6+r*.4,false);A.bulbs.push(b);}
  const cr=canvas(256,96,(c,w,h)=>{c.fillStyle='#8E2A2E';c.fillRect(0,0,w,h);c.fillStyle='#F2D28A';c.font=`700 52px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('Live',w/2,h/2+3);});
  const cart=new THREE.Shape();cart.moveTo(-.9,0);cart.lineTo(.9,0);cart.lineTo(.9,.3);cart.quadraticCurveTo(0,.75,-.9,.3);cart.closePath();add(g,new THREE.ExtrudeGeometry(cart,{depth:.2,bevelEnabled:false}),deepRed,FC,MY+.98,MZ+.55,false);
  add(g,new THREE.PlaneGeometry(1.3,.42),new THREE.MeshBasicMaterial({map:cr}),FC,MY+1.22,MZ+.76,false);
  // the pointed LIVE blade, rising from the marquee up past the crest, lined with chasing bulbs
  const bl=new THREE.Group();bl.position.set(FC,MY+.9,MZ+.1);g.add(bl);box(bl,.36,6.0,1.1,plum2,0,0,0,.08);box(bl,.42,.16,1.22,gold2,0,6.0,0,.03);
  const tip=add(bl,geo('bltip',()=>{const s=new THREE.Shape();s.moveTo(-.55,0);s.lineTo(.55,0);s.lineTo(0,1.3);s.closePath();const e=new THREE.ExtrudeGeometry(s,{depth:.36,bevelEnabled:false});e.translate(0,0,-.18);e.rotateY(Math.PI/2);return e;}),plum2,0,6.16,0);
  add(bl,geo('blrod',()=>new THREE.CylinderGeometry(.02,.02,.7,6)),gold2,0,7.7,0);add(bl,geo('blball',()=>new THREE.SphereGeometry(.08,10,8)),gold2,0,8.06,0,false);
  const lt=canvas(128,640,(c,w,h)=>{c.fillStyle='#4E4158';c.fillRect(0,0,w,h);c.font=`800 118px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.shadowColor='#FFD9A0';c.shadowBlur=14;c.fillStyle='#FFF3DC';'LIVE'.split('').forEach((ch,i)=>c.fillText(ch,w/2,86+i*156));});
  [1,-1].forEach(k=>{const p=add(bl,new THREE.PlaneGeometry(.88,5.4),new THREE.MeshBasicMaterial({map:lt,color:new THREE.Color(1.25,1.2,1.15)}),k*.19,3,0,false);p.rotation.y=k*Math.PI/2;});
  for(let i=0;i<30;i++){let z,y;if(i<14){z=-.5;y=.25+i*.39;}else if(i<16){z=-.5+(i-13)*.33;y=5.7;}else if(i<30){z=.5;y=5.7-(i-16)*.39;}[-1,1].forEach(k=>{const b=add(bl,BULB,bulbM(),k*.2,y,z,false);A.bulbs.push(b);});}
  // red-striped awnings over the side windows, after Main Street
  const aw2=canvas(256,64,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#F7F1E4':'#B23A3A';c.fillRect(i*w/8,0,w/8+1,h);}});
  [-1.4,1.4].forEach(dz=>{const z=(FZ0+FZ1)/2+dz;add(g,new THREE.PlaneGeometry(.85,1.3),new THREE.MeshStandardMaterial({color:'#FFE2B0',emissive:'#FFC878',emissiveIntensity:.45,roughness:.2}),FX1-.02,3.4,z,false).rotation.y=-Math.PI/2;
   const a=add(g,new THREE.PlaneGeometry(1.0,.7),new THREE.MeshStandardMaterial({map:aw2,side:THREE.DoubleSide,roughness:.8}),FX1-.32,4.25,z,false);a.rotation.set(0,-Math.PI/2,0);a.rotateX(-.75);});
  const ll=new THREE.PointLight('#FFD49A',2.2,7,1.6);ll.position.set(FC,MY-.4,MZ+.8);g.add(ll);
  [-1,1].forEach(k=>{PL.pot(g,FC+k*2.55,.02,F2+.7,.34,.55,'ink');PL.palm2(g,FC+k*2.55,.55,F2+.7,2.6);});
  // the red carpet out of the door, rope posts both sides, an AC-style ticket kiosk and a poster stand on the plaza
  add(g,rbox(1.8,.03,4.2,.02),mat('#B23A3A',{rough:.95}),FC,.12,F2+2.9,false);
  for(let i=0;i<4;i++)[-1,1].forEach(k=>{add(g,geo('stan',()=>new THREE.CylinderGeometry(.05,.07,.9,10)),mat('#C9A86A',{metalness:.7,rough:.3}),FC+k*1.15,.45,F2+1.4+i*1.1);add(g,geo('stanb',()=>new THREE.CylinderGeometry(.18,.18,.04,16)),mat('#C9A86A',{metalness:.7,rough:.3}),FC+k*1.15,.02,F2+1.4+i*1.1);if(i<3){const rope=add(g,geo('rope2',()=>new THREE.TorusGeometry(.55,.03,6,16,Math.PI)),mat('#B23A3A'),FC+k*1.15,.92,F2+1.95+i*1.1);rope.rotation.set(0,Math.PI/2,Math.PI);}});
  const kg=new THREE.Group();kg.position.set(FC+3.3,0,F2+2.2);kg.rotation.y=-.5;g.add(kg);box(kg,1.4,1.0,.8,deepRed,0,0,0,.06);box(kg,1.5,.08,.9,gold2,0,1.0,0,.02);[-.6,.6].forEach(x=>box(kg,.12,1.4,.12,'#5A3A22',x,1.08,-.25,.03));box(kg,1.6,.5,.3,'#5A3A22',0,2.45,-.25,.05);
  const tk=canvas(256,80,(c,w,h)=>{c.fillStyle='#5A3A22';c.fillRect(0,0,w,h);c.fillStyle='#F2D28A';c.font=`700 52px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('TICKETS',w/2,h/2+3);});add(kg,new THREE.PlaneGeometry(1.4,.42),new THREE.MeshBasicMaterial({map:tk}),0,2.7,-.09,false);
  const fr=canvas(256,96,(c,w,h)=>{c.fillStyle='#F7F1E4';c.fillRect(0,0,w,h);c.fillStyle='#8E2A2E';c.font=`800 56px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('FREE',w/2,h/2+3);});add(kg,new THREE.PlaneGeometry(.7,.26),mat('#fff',{map:fr}),0,.6,.41,false);
  const st2=new THREE.Group();st2.position.set(FC-3.0,0,F2+2.4);st2.rotation.y=.45;g.add(st2);[-.42,.42].forEach(x=>box(st2,.08,1.9,.08,'#5A3A22',x,0,0,.02));box(st2,1.0,1.3,.1,'#5A3A22',0,.5,0,.04);add(st2,new THREE.PlaneGeometry(.84,1.14),mat('#fff',{map:ps}),0,1.15,.06,false);}
 // the wing roof: a terrace parapet, the ON AIR box, a broadcast mast with a blinking light, a dish, two HVAC units
 const R=new THREE.Group();R.position.y=TOP+.5;B.add(R);
 box(R,12.3,.55,.2,cream2,9.05,0,BACK-.05,.04);box(R,.2,.55,D+.3,cream2,W/2+.05,0,0,.04);box(R,12.3,.06,.26,gold2,9.05,.55,BACK-.05,.02);box(R,.26,.06,D+.3,gold2,W/2+.05,.55,0,.02);
 for(let i=0;i<13;i++)box(R,.04,.8,.04,BLACK,3.6+i*.93,0,D/2-.15,.01);box(R,11.6,.05,.06,BLACK,9.1,.8,D/2-.15,.02);
 {const t=canvas(256,96,(c,w,h)=>{c.fillStyle='#1A1416';c.fillRect(0,0,w,h);c.font=`800 56px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.shadowColor='#FF4A3A';c.shadowBlur=18;c.fillStyle='#FF8A7A';c.fillText('ON AIR',w/2,h/2+2);});const bx=new THREE.Mesh(rbox(3.2,1.2,.6,.1),[mat('#262119'),mat('#262119'),mat('#262119'),mat('#262119'),new THREE.MeshBasicMaterial({map:t,toneMapped:false,color:new THREE.Color(1.5,1.3,1.3)}),mat('#262119')]);bx.position.set(9,1.3,D/2-1.1);R.add(bx);[-1.2,1.2].forEach(x=>box(R,.12,.8,.12,BLACK,9+x,0,D/2-1.2,.02));A.onAirRoof=bx;}
 {const m=new THREE.Group();m.position.set(13.2,0,-2.8);R.add(m);const lat=mat('#D0D3D8',{rough:.35,metalness:.5});for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const l=add(m,geo('mleg',()=>new THREE.CylinderGeometry(.04,.06,6.4,6)),lat,Math.cos(a)*.35,3.2,Math.sin(a)*.35);l.rotation.set(Math.sin(a)*.05,0,-Math.cos(a)*.05);}
  for(let k=0;k<12;k++){const r=add(m,geo('mring',()=>new THREE.TorusGeometry(.36,.02,4,3)),lat,0,.4+k*.5,0);r.rotation.x=Math.PI/2;}const tip=add(m,geo('mtip',()=>new THREE.SphereGeometry(.12,10,8)),new THREE.MeshBasicMaterial({color:'#FF3B2F'}),0,6.5,0,false);A.mastTip=tip;
  const dsh=new THREE.Group();dsh.position.set(0,4.4,.3);m.add(dsh);const dg=add(dsh,geo('dish',()=>new THREE.SphereGeometry(.8,24,12,0,Math.PI*2,0,Math.PI*.35)),mat('#F4F1EA',{side:THREE.DoubleSide}),0,0,0);dg.rotation.x=Math.PI/2+.4;A.dish=dsh;}
 [[8.2,-3.4]].forEach(([x,z])=>{box(R,2,1.1,1.4,'#D0D3D8',x,0,z,.08);for(let i=0;i<5;i++)box(R,1.8,.04,.02,'#A9AEB6',x,.3+i*.15,z+.71,.01);add(R,geo('fan',()=>new THREE.CylinderGeometry(.45,.45,.06,20)),mat('#A9AEB6'),x,1.13,z);});
 // more architecture: stepped cornices on both volumes, corner pilasters on the wing, an iron fire escape, a water tower
 {const cr2=mat('#F3EADC',{rough:.7}),iron=mat('#2A2628',{rough:.5,metalness:.4});
  box(B,.7,.3,D+1.1,cr2,-W/2-.2,TT-.25,0,.04);box(B,.9,.18,D+1.3,cr2,-W/2-.25,TT+.05,0,.04);box(B,18.9,.3,.7,cr2,-6,TT-.25,BACK-.2,.04);box(B,19.1,.18,.9,cr2,-6,TT+.05,BACK-.25,.04);
  box(B,.7,.3,D+1.1,cr2,W/2+.2,TOP-.25,0,.04);box(B,12.9,.3,.7,cr2,9.05,TOP-.25,BACK-.2,.04);box(B,.62,TOP,.62,cr2,W/2+.15,0,BACK+.1,.06);
  box(B,.4,.12,D+.9,cr2,W/2+.2,F-.2,0,.03);box(B,12.7,.12,.4,cr2,9.05,F-.2,BACK-.2,.03);
  // the fire escape: two landings, a zigzag stair, railings, a drop ladder
  const fe=new THREE.Group();fe.position.set(W/2+.3,0,0);B.add(fe);
  const landing=(y,z0,z1)=>{box(fe,1.15,.06,z1-z0,iron,.6,y,(z0+z1)/2,.01);for(let i=0;i<=Math.round((z1-z0)/.3);i++)box(fe,.03,.95,.03,iron,1.15,y+.06,z0+i*.3,.005);box(fe,.04,.04,z1-z0,iron,1.15,y+1.0,(z0+z1)/2,.005);
   [z0,z1].forEach(z=>{for(let i=0;i<4;i++)box(fe,.03,.95,.03,iron,.15+i*.33,y+.06,z,.005);box(fe,1.05,.04,.04,iron,.6,y+1.0,z,.005);});add(fe,new THREE.BoxGeometry(.06,.06,.06),iron,.06,y-.25,(z0+z1)/2,false);};
  landing(F-.05,-3.2,1.6);landing(TOP-1.0,-3.2,1.6);
  const stair=(y0,y1,z0,z1)=>{const n=12;for(let i=0;i<n;i++){const t=i/n;box(fe,.5,.04,.24,iron,.85,y0+(y1-y0)*t,z0+(z1-z0)*t,.005);}const dz=z1-z0,dy=y1-y0,L=Math.hypot(dz,dy);[.6,1.1].forEach(x=>{const r=add(fe,new THREE.BoxGeometry(.04,.04,L),iron,x,(y0+y1)/2+.55,(z0+z1)/2,false);r.rotation.x=-Math.atan2(dy,dz);});};
  stair(F-.05,TOP-1.0,1.4,-3.0);for(let i=0;i<10;i++)box(fe,.4,.03,.03,iron,.85,F-1.6+i*.15,2.0,.005);[.65,1.05].forEach(x=>box(fe,.03,1.6,.03,iron,x,F-1.65,2.0,.005));
  // the water tower on the wing roof
  const wt=new THREE.Group();wt.position.set(5.3,TOP+.5,-2.6);B.add(wt);const wood=mat('#fff',{map:woodTex('#9A6B45',4,'tank'),rough:.75});
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4;const l=add(wt,new THREE.CylinderGeometry(.06,.08,2.0,8),iron,Math.cos(a)*.75,1.0,Math.sin(a)*.75);l.rotation.set(Math.sin(a)*.08,0,-Math.cos(a)*.08);}
  [.7,1.4].forEach(y=>{add(wt,new THREE.TorusGeometry(.78,.03,4,4),iron,0,y,0,false).rotation.set(Math.PI/2,0,Math.PI/4);});
  add(wt,new THREE.CylinderGeometry(.95,1.0,1.7,24),wood,0,2.85,0);[2.2,2.75,3.3].forEach(y=>add(wt,new THREE.TorusGeometry(.99,.03,6,32),iron,0,y,0,false).rotation.x=Math.PI/2);
  add(wt,new THREE.ConeGeometry(1.12,.9,24),mat('#5E5A5C',{rough:.6,metalness:.3}),0,4.15,0);add(wt,new THREE.SphereGeometry(.08,10,8),mat('#D9A441',{metalness:.7,rough:.3}),0,4.65,0);
  for(let i=0;i<8;i++)box(wt,.04,.04,.35,iron,0,2.0+i*.22,1.0,.005);}
 // people anchors (B-local)
 A.spots={
  you:{x:-5.4,y:.8,z:-1.6,ry:-.1,room:'stage',shot:'stage'},
  suki:{x:1.6,y:.09,z:-2.2,ry:-Math.PI/2-.3,room:'stage',shot:'front'},
  bodhi:{x:2.75,y:.09,z:2.7,ry:-Math.PI/2,room:'stage',shot:'jib'},
  gus:{x:9,y:F+.086,z:-1.15,ry:Math.PI,room:'control',seat:.6,shot:'console',side:0},
  noor:{x:8.0,y:F+.446,z:3.3,ry:Math.PI,room:'control',shot:'producer'},
  otis:{x:10.2,y:F+.086,z:-.85,ry:Math.atan2(Math.cos(-1.08),Math.sin(-1.08)),room:'control',seat:.6,shot:'console',side:1},
  kofi:{x:7.8,y:F+.086,z:-.85,ry:Math.atan2(Math.cos(-2.06),Math.sin(-2.06)),room:'control',seat:.6,shot:'console',side:-1},
  clem:{x:4.6,y:0,z:-2.65,ry:Math.PI,room:'chat',seat:.6,shot:'desk'},
  ines:{x:7.4,y:0,z:-2.65,ry:Math.PI,room:'chat',seat:.6,shot:'desk',side:-1},
  pip:{x:13.35,y:.08,z:.4,ry:-Math.PI/2+.1,room:'green',seat:.55,shot:'sofa'}};
 return A;}
