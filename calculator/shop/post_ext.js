// The Post office exterior, from Thea's reference (a red brick shopfront with two white bow windows, crowned drum caps,
// a curved powder-blue fascia with white serif capitals and an oval number, panelled shutters, a dark glazed door with a
// transom, a wrought-iron bracket sign). Upstairs: brick with white 6-over-6 sashes, stone lintels with keystones, window
// boxes, white downpipes. Roof: twin slate fish-scale gables (a clock in one, an oculus in the other), chimneys, dormers,
// and a verdigris cupola the envelopes fly out of.
import * as THREE from 'three';
import {canvas,mat,add,box,rnd} from './kit.js?v=1202112900';
import * as PL from './plants.js?v=1202112900';

const DS=THREE.DoubleSide,SERIF="'Fraunces',Georgia,serif";const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const STONE='#F2EDE4',BLUE='#8DB2D8',DOOR='#4E2620',SLATE='#5B6676';
let BT=null;const brickTex=()=>BT||(BT=canvas(512,512,(c,w,h)=>{c.fillStyle='#CDBDAA';c.fillRect(0,0,w,h);
 const cols=['#8E3B2C','#9A4432','#83352A','#A24C38','#7C3226','#95402F','#AD553E','#74302A'];let s=7;const r=()=>((s=(s*9301+49297)%233280)/233280);
 for(let row=0;row<16;row++){const y=row*32;for(let k=-1;k<9;k++){const x=k*64+(row%2)*32;c.fillStyle=cols[Math.floor(r()*8)];c.fillRect(x+3,y+3,58,26);
  c.fillStyle='rgba(255,230,200,.08)';c.fillRect(x+3,y+3,58,5);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x+3,y+25,58,4);
  for(let q=0;q<5;q++){c.fillStyle=r()<.5?'rgba(40,10,5,.22)':'rgba(220,170,140,.2)';c.fillRect(x+5+r()*50,y+5+r()*18,3,2);}}}}));
const uvs=(g,su,sv)=>{const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*su,uv.getY(i)*sv);return g;};
const glassTex=(kind,seed)=>canvas(256,320,(c,w,h)=>{let s=seed*131+3;const r=()=>((s=(s*9301+49297)%233280)/233280);
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#FFF1D6');g.addColorStop(1,'#F3D3A2');c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle='rgba(120,80,40,.12)';c.fillRect(0,h*.08,w,3);
 if(kind==='shop'){for(let i=0;i<7;i++){c.save();c.translate(18+r()*190,30+r()*150);c.rotate((r()-.5)*.3);c.fillStyle=['#F4B6C2','#BFE3EA','#F6D39A','#F7F3EA','#C9E3B3','#E07A4E','#D7C2F0'][i%7];c.fillRect(0,0,40,28);c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=2;c.beginPath();c.moveTo(0,0);c.lineTo(20,15);c.lineTo(40,0);c.stroke();c.fillStyle='#C9282E';c.fillRect(30,3,7,8);c.restore();}
  c.fillStyle='#F2C14E';c.fillRect(150,40,70,90);c.fillStyle='#262119';c.font=`700 15px Olivera,Georgia,serif`;c.textAlign='center';c.fillText('YOU\'RE',185,72);c.fillText('INVITED',185,92);
  c.fillStyle='#E9A0AE';c.beginPath();c.moveTo(40,170);c.lineTo(70,160);c.lineTo(100,170);c.lineTo(96,190);c.lineTo(88,186);c.lineTo(88,230);c.lineTo(52,230);c.lineTo(52,186);c.lineTo(44,190);c.fill();
  c.fillStyle='rgba(255,255,255,.88)';c.fillRect(0,h*.62,w,h*.38);c.fillStyle='rgba(220,210,195,.9)';for(let x=0;x<w;x+=16){c.beginPath();c.arc(x+8,h*.62,8,0,Math.PI);c.fill();}
  c.fillStyle='rgba(200,190,175,.35)';for(let x=6;x<w;x+=12)c.fillRect(x,h*.64,2,h*.36);}
 else{c.fillStyle='rgba(255,255,255,.7)';c.fillRect(0,0,w*.18,h);c.fillRect(w*.82,0,w*.18,h);c.fillStyle='#C9A27A';c.fillRect(40,h*.55,176,10);
  for(let i=0;i<5;i++){c.fillStyle=['#C9A27A','#B8916A','#D4B28A'][i%3];c.fillRect(50+i*32,h*.55-26-r()*16,26,26+r()*16);}c.fillStyle='#6F9A48';c.beginPath();c.arc(w*.5,h*.4,20,0,7);c.fill();
  c.fillStyle='#FFE3A6';c.beginPath();c.arc(w*.5,30,16,0,7);c.fill();}
 c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(w*.15,0);c.lineTo(w*.38,0);c.lineTo(w*.08,h);c.lineTo(0,h);c.lineTo(0,h*.6);c.fill();});
const GM={};const glassMat=(kind,seed)=>{const k=kind+seed;if(GM[k])return GM[k];const t=glassTex(kind,seed);return GM[k]=new THREE.MeshStandardMaterial({map:t,emissive:'#FFE8C8',emissiveMap:t,emissiveIntensity:.42,roughness:.1,metalness:.05});};

export function buildPostExterior(B,{W,D,F,TOP,BACK,A}){
 const stone=mat(STONE,{rough:.65}),white=mat('#FBF8F2',{rough:.5}),ink=mat('#1E1C1E',{rough:.4,metalness:.4}),brass=mat('#C9A24B',{rough:.25,metalness:.8});
 const brick=mat('#fff',{map:brickTex(),rough:.85,bump:.15}),brickC=mat('#8A3A2C',{rough:.85});
 const halfEll=(rx,rz,back=.12)=>{const s=new THREE.Shape();s.moveTo(rx,-back);for(let i=0;i<=28;i++){const t=i/28*Math.PI;s.lineTo(rx*Math.cos(t),rz*Math.sin(t));}s.lineTo(-rx,-back);s.closePath();return s;};
 const slab=(p,shape,t,m,y)=>{const o=add(p,new THREE.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false,curveSegments:28}),m,0,y,0);o.rotation.x=-Math.PI/2;return o;};

 /* ---- the two side facades ---- */
 for(const s of [-1,1]){const xw=s*(W/2+.28),Lz=D+.4,ry=s*Math.PI/2;
  box(B,.28,TOP,Lz,brickC,s*(W/2+.14),0,0,.02);
  const bw=add(B,uvs(new THREE.PlaneGeometry(Lz,TOP),Lz/4,TOP/2.56),brick,s*(W/2+.29),TOP/2,0,false);bw.rotation.y=ry;
  box(B,.16,.62,Lz+.08,mat('#B9B2A6',{rough:.9}),s*(W/2+.34),0,0,.02);
  box(B,.22,.26,Lz+.12,stone,s*(W/2+.38),F+.02,0,.03);box(B,.12,.08,Lz+.12,stone,s*(W/2+.44),F-.06,0,.01);
  // quoins at both corners, wrapping round the front
  for(const ze of [-(D/2+.2),D/2+.2])for(let i=0,y=.65;y<TOP-.3;i++,y+=.4){const L=i%2?.55:.9;box(B,.07,.34,L,stone,s*(W/2+.32),y,ze-Math.sign(ze)*L/2,.02);if(ze>0)box(B,i%2?.28:.4,.34,.07,stone,s*(W/2+.28)-s*(i%2?.14:.2),y,ze+.03,.02);}
  // bow windows
  for(const zc of [-3.05,3.05]){const g=new THREE.Group();g.position.set(xw,0,zc);g.rotation.y=-s*Math.PI/2;B.add(g);
   const a=1.25,b=.62,dp=.85,y0=.88,y1=3.2,h=y1-y0;
   const poly=new THREE.Shape([V(-a,-.1),V(-a,0),V(-b,dp),V(b,dp),V(a,0),V(a,-.1)].map(v=>new THREE.Vector2(v.x,v.y)));
   slab(g,poly,.4,brickC,0);slab(g,halfEll(a+.04,dp+.08),.22,stone,.4);slab(g,halfEll(a+.14,dp+.2),.12,stone,.62);slab(g,halfEll(a+.06,dp+.1),.16,white,.74);
   slab(g,poly,.32,white,y1);slab(g,halfEll(a+.1,dp+.14),.1,stone,y1+.32);slab(g,halfEll(a+.22,dp+.28),.2,stone,y1+.42);slab(g,halfEll(a+.3,dp+.36),.08,white,y1+.62);slab(g,halfEll(a+.18,dp+.22),.12,stone,y1+.7);
   const facets=[[V(-a,0,0),V(-b,0,-dp)],[V(-b,0,-dp),V(b,0,-dp)],[V(b,0,-dp),V(a,0,0)]];
   facets.forEach(([p0,p1],fi)=>{const L=p0.distanceTo(p1),mid=p0.clone().add(p1).multiplyScalar(.5);const d=p1.clone().sub(p0).normalize();const n=V(d.z,0,-d.x);
    const fg=new THREE.Group();fg.position.copy(mid);fg.rotation.y=Math.atan2(n.x,n.z);g.add(fg);
    add(fg,new THREE.PlaneGeometry(L,h),glassMat('shop',(zc>0?3:0)+fi+(s>0?6:0)),0,y0+h/2,-.02,false);
    const cols=fi===1?3:2;for(let i=0;i<=cols;i++)box(fg,i===0||i===cols?.09:.045,h,.07,white,-L/2+i*L/cols,y0,.01,.01);
    for(let j=0;j<=5;j++)box(fg,L,.045,.06,white,0,y0+j*h/5-.02,.01,.008);});
   // a hint of the display behind: a parcel stack and a little pot on the sill
   for(let i=0;i<3;i++)box(g,.3,.22,.22,['#C9A27A','#D4B28A','#B8916A'][i],-.5+i*.38,.9+(i%2)*.0,-.35,.02);PL.bigBloom(g,.6,.92,-.4,'#E86A9A',.7);}
  // the curved powder-blue fascia between the bows
  {const R=14,L=2*Math.asin(4.4/R),th=(s>0?Math.PI/2:-Math.PI/2)-L/2,cx=s*(W/2+.28+R*(1-Math.cos(L/2))-R),yb=3.52,hh=.86;
   const ft=canvas(2048,192,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9BBDE0');g.addColorStop(1,'#7FA6CE');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='rgba(255,255,255,.9)';c.fillRect(0,10,w,4);c.fillRect(0,h-14,w,4);c.fillStyle='#F7F3EA';c.beginPath();c.ellipse(190,h/2,120,62,0,0,7);c.fill();c.fillStyle='#C9282E';c.font=`italic 600 70px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.fillText('No. 3',190,h/2+4);
    c.fillStyle='#FDFBF6';c.letterSpacing='10px';c.font=`500 44px ${SERIF}`;c.fillText('THE 3-DAY LAUNCH',1130,58);c.letterSpacing='12px';c.font=`600 76px ${SERIF}`;c.fillText('POSTAL SERVICE',1130,132);});
   add(B,new THREE.CylinderGeometry(R,R,hh,64,1,true,th,L),new THREE.MeshStandardMaterial({map:ft,roughness:.5}),cx,yb+hh/2,0,false);
   for(const [y,hl] of [[yb-.05,.1],[yb+hh,.12]])add(B,new THREE.CylinderGeometry(R+.07,R+.07,hl,64,1,true,th,L),white,cx,y+hl/2,0,false);
   for(const y of [yb-.05,yb+hh+.12]){const rg=add(B,new THREE.RingGeometry(R-.35,R+.07,64,1,th-Math.PI/2,L),new THREE.MeshStandardMaterial({color:'#FBF8F2',roughness:.5,side:DS}),cx,y,0,false);rg.rotation.x=-Math.PI/2;}}
  // the door: glazed upper, panels below, a transom, a white surround, a marble step and a mat; shutters either side
  {const g=new THREE.Group();g.position.set(xw,0,0);g.rotation.y=ry;B.add(g);const dm=mat(DOOR,{rough:.35});
   box(g,1.9,.22,.62,mat('#E6E2DA',{rough:.4}),0,0,.31,.03);box(g,1.25,.03,.6,'#7A2A2C',0,.0,1.05,.005);
   for(const k of [-1,1]){box(g,.18,2.95,.14,white,k*.8,.22,.07,.02);box(g,.24,.12,.18,white,k*.8,.22,.09,.01);}
   box(g,1.9,.2,.2,white,0,3.12,.1,.02);box(g,2.02,.09,.28,stone,0,3.32,.13,.01);
   box(g,1.42,.08,.06,white,0,2.58,.04,.01);add(g,new THREE.PlaneGeometry(1.3,.42),glassMat('room',2),0,2.87,.02,false);for(let i=1;i<4;i++)box(g,.04,.42,.05,white,-.65+i*.325,2.66,.03,.005);
   box(g,1.3,2.36,.08,dm,0,.22,.03,.02);add(g,new THREE.PlaneGeometry(.98,1.18),glassMat('room',4),0,1.9,.075,false);
   for(let i=0;i<=3;i++)box(g,.05,1.22,.05,dm,-.49+i*.327,1.29,.09,.005);for(let j=0;j<=4;j++)box(g,1.0,.05,.05,dm,0,1.29+j*.295-.025,.09,.005);
   for(const k of [-1,1])box(g,.44,.66,.04,mat('#5E3028',{rough:.35}),k*.28,.42,.09,.02);
   const nt=canvas(128,96,(c,w,h)=>{c.fillStyle=DOOR;c.fillRect(0,0,w,h);c.fillStyle='#F7F3EA';c.font=`600 60px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.fillText('3',w/2,h/2+4);});add(g,new THREE.PlaneGeometry(.22,.17),mat('#fff',{map:nt}),0,1.18,.075,false);
   add(g,new THREE.SphereGeometry(.05,12,8),brass,.5,1.25,.12);box(g,.2,.05,.03,brass,0,1.05,.075,.005);
   for(const k of [-1,1]){const sh=new THREE.Group();sh.position.set(k*1.33,.55,.05);g.add(sh);box(sh,.56,2.85,.06,white,0,0,0,.015);
    for(const [y,hh] of [[.15,.85],[1.12,.5],[1.74,.95]])box(sh,.4,hh,.05,mat('#EFEAE1',{rough:.5}),0,y,.04,.012);for(const y of [.4,2.4])box(sh,.1,.06,.08,ink,-k*.26,y,.02,.005);}
   // wrought-iron bracket sign
   {const br=new THREE.Group();br.position.set(1.32,3.42,.06);g.add(br);box(br,.05,.05,1.05,ink,0,0,.52,.005);const st=box(br,.04,.04,.75,ink,0,-.28,.3,.005);st.rotation.x=.75;
    for(const [z,r] of [[.25,.12],[.6,.09]]){const t=add(br,new THREE.TorusGeometry(r,.018,6,18,Math.PI*1.6),ink,0,r+.03,z,false);t.rotation.y=Math.PI/2;}
    const sgt=canvas(256,320,(c,w,h)=>{c.fillStyle=BLUE;c.fillRect(0,0,w,h);c.fillStyle='#FBF8F2';c.fillRect(16,16,w-32,h-32);c.fillStyle='#F3E6CC';c.fillRect(64,70,128,86);c.strokeStyle='#4E2620';c.lineWidth=5;c.strokeRect(64,70,128,86);c.beginPath();c.moveTo(64,70);c.lineTo(128,120);c.lineTo(192,70);c.stroke();c.fillStyle='#C9282E';c.fillRect(162,80,20,22);
     c.fillStyle='#2C3A4E';c.textAlign='center';c.font=`600 40px ${SERIF}`;c.fillText('Invites',w/2,212);c.font=`italic 500 30px ${SERIF}`;c.fillText('sent daily',w/2,254);});
    const sm=new THREE.MeshStandardMaterial({map:sgt,roughness:.5,side:DS});for(const k of [-1,1])box(br,.03,.05,.05,ink,0,-.08,.32+k*.25,.003);
    const pn=add(br,new THREE.PlaneGeometry(.62,.78),sm,0,-.55,.57,false);pn.rotation.y=Math.PI/2;box(br,.05,.82,.66,mat(BLUE,{rough:.5}),0,-.96,.57,.01);}
   // terracotta urns with clipped box balls either side of the step
   for(const k of [-1,1]){add(g,new THREE.CylinderGeometry(.24,.16,.42,16),mat('#B8643E',{rough:.8}),k*1.25,.21,.95);add(g,new THREE.SphereGeometry(.34,14,10),mat('#4E7A3A',{rough:.85}),k*1.25,.72,.95);}}
  // upstairs: 6-over-6 sashes with stone lintels, keystones and window boxes
  for(const z of [-3.4,0,3.4]){const g=new THREE.Group();g.position.set(xw,F+.95,z);g.rotation.y=ry;B.add(g);
   add(g,new THREE.PlaneGeometry(1.15,2.15),glassMat('room',Math.round(z)+7),0,1.07,.02,false);
   for(const k of [-1,1])box(g,.1,2.25,.12,white,k*.62,-.04,.04,.01);box(g,1.34,.1,.12,white,0,2.14,.04,.01);box(g,1.34,.1,.12,white,0,-.06,.04,.01);box(g,1.2,.07,.1,white,0,1.04,.06,.01);
   for(const x of [-.19,.19])box(g,.035,2.1,.06,white,x,.02,.06,.004);for(const y of [.52,1.57])box(g,1.15,.035,.06,white,0,y,.06,.004);
   box(g,1.62,.1,.3,stone,0,-.2,.15,.01);box(g,1.72,.3,.12,stone,0,2.2,.06,.01);box(g,.26,.44,.16,stone,0,2.14,.08,.01);
   const wb=new THREE.Group();wb.position.set(0,-.4,.3);g.add(wb);box(wb,1.36,.24,.26,'#2C5E4A',0,0,0,.03);for(let i=0;i<7;i++)PL.bigBloom(wb,-.54+i*.18,.24,(rnd()-.5)*.08,['#C9282E','#F7F3EA','#E86A9A','#F2C14E'][i%4],.95,V(0,.8,.6));}
  // white downpipes with hoppers
  for(const z of [-(D/2-.3),D/2-.3]){add(B,new THREE.CylinderGeometry(.07,.07,TOP,10),white,s*(W/2+.42),TOP/2,z);box(B,.28,.3,.3,white,s*(W/2+.44),TOP-.1,z,.03);box(B,.22,.08,.3,white,s*(W/2+.48),.0,z,.01);}
  // the top cornice with dentils and a gutter
  box(B,.42,.36,Lz+.5,white,s*(W/2+.22),TOP-.06,0,.03);for(let i=0;i<24;i++)box(B,.1,.12,.16,stone,s*(W/2+.43),TOP-.22,-Lz/2+.3+i*(Lz-.6)/23,.01);
  const gt=add(B,new THREE.CylinderGeometry(.12,.12,Lz+.9,12,1,false,0,Math.PI),white,s*(W/2+.58),TOP+.52,0,false);gt.rotation.x=Math.PI/2;gt.rotation.y=s>0?0:Math.PI;
  // the pavement along the side, with a kerb
  {const ft=canvas(256,256,(c,w,h)=>{c.fillStyle='#A9A59C';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=((y/64)%2)*32;x<w+64;x+=64){c.fillStyle=['#C9C4B9','#BDB8AC','#D2CDC2','#C3BEB2'][((x+y)/32|0)%4];c.fillRect(x+2,y+2,60,60);}});
   const pv=add(B,uvs(new THREE.PlaneGeometry(2.6,D+1.6),2.6/2,(D+1.6)/2),mat('#fff',{map:ft,rough:.9}),s*(W/2+1.55),.06,.3,false);pv.rotation.x=-Math.PI/2;box(B,2.6,.06,D+1.6,'#A9A59C',s*(W/2+1.55),0,.3,.01);box(B,.18,.11,D+1.6,'#8E8A82',s*(W/2+2.9),0,.3,.02);}}

 /* ---- the front edge: white floor and roof bands ---- */
 box(B,W+.7,.26,.3,white,0,F-.2,D/2+.06,.03);box(B,W+.8,.07,.38,brass,0,F+.03,D/2+.06,.005);
 box(B,W+.9,.52,.36,white,0,TOP,D/2+.1,.04);for(let i=0;i<40;i++)box(B,.12,.12,.12,stone,-W/2+.3+i*(W-.6)/39,TOP-.13,D/2+.24,.01);

 /* ---- the roof: twin fish-scale slate gables ---- */
 const y0=TOP+.5,hR=3.4,al=Math.atan(hR/6.5),Lz=D+1.1;
 const st=canvas(256,256,(c,w,h)=>{c.fillStyle='#4A5360';c.fillRect(0,0,w,h);const cs=['#5B6676','#66727F','#515B6A','#6E7A88','#60697A'];for(let row=0;row<9;row++)for(let k=-1;k<9;k++){const x=k*32+(row%2)*16+16,y=row*32;c.fillStyle=cs[(row*3+k*7+40)%5];c.beginPath();c.moveTo(x-16,y-6);c.lineTo(x-16,y+12);c.arc(x,y+12,16,Math.PI,0,true);c.lineTo(x+16,y-6);c.fill();c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=2;c.beginPath();c.arc(x,y+12,14,Math.PI*.95,Math.PI*.05,true);c.stroke();}});
 const slate=mat('#fff',{map:st,rough:.55,bump:.12});
 const scal=canvas(512,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,26);for(let x=0;x<w;x+=32){c.beginPath();c.arc(x+16,26,16,0,Math.PI);c.fill();}});
 const scalM=new THREE.MeshStandardMaterial({color:'#FBF8F2',map:scal,alphaTest:.5,side:DS,roughness:.5});
 for(const gx of [-6.5,6.5])for(const k of [-1,1]){const outer=(gx<0&&k<0)||(gx>0&&k>0),ov=outer?.65:0;
  const ex=gx+k*(6.5+ov*Math.cos(al)),ey=y0-ov*Math.sin(al),rx=gx,ryy=y0+hR,L=Math.hypot(rx-ex,ryy-ey);
  const g=new THREE.Group();g.position.set((ex+rx)/2,(ey+ryy)/2+.1,0);g.rotation.z=-k*al;B.add(g);
  const pl=add(g,uvs(new THREE.PlaneGeometry(L,Lz),L/2.2,Lz/2.2),slate,0,.01,0,false);pl.rotation.x=-Math.PI/2;box(g,L,.16,Lz,'#3E4550',0,-.16,0,.02);
  for(const z of [Lz/2+.05,-Lz/2-.05]){box(g,L,.3,.1,white,0,-.32,z,.01);const sc=add(g,new THREE.PlaneGeometry(L,.3),scalM,0,-.47,z,false);}}
 for(const gx of [-6.5,6.5]){const rc=add(B,new THREE.CylinderGeometry(.13,.13,Lz+.2,10),mat('#8E4B3A',{rough:.6}),gx,y0+hR+.16,0);rc.rotation.x=Math.PI/2;
  for(const z of [Lz/2+.1,-Lz/2-.1]){add(B,new THREE.ConeGeometry(.12,.7,8),white,gx,y0+hR+.6,z);add(B,new THREE.SphereGeometry(.09,10,8),brass,gx,y0+hR+.98,z);}
  for(const zf of [D/2-.12,BACK-.2]){const sh=new THREE.Shape([new THREE.Vector2(-6.5,0),new THREE.Vector2(6.5,0),new THREE.Vector2(0,hR)]);const gg=uvs(new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),1/4,1/2.56);add(B,gg,brick,gx,y0,zf,false);}}
 // the clock in the left gable, an oculus in the right
 {const cg=new THREE.Group();cg.position.set(-6.5,y0+1.35,D/2+.22);B.add(cg);
  const ct=canvas(256,256,(c,w,h)=>{c.fillStyle='#FBF8F2';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.fillStyle='#2C3A4E';c.font=`600 30px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'].forEach((t,i)=>{const a=i/12*Math.PI*2-Math.PI/2;c.fillText(t,128+Math.cos(a)*96,128+Math.sin(a)*96);});c.font=`italic 500 18px ${SERIF}`;c.fillText('on time',128,170);});
  add(cg,new THREE.CircleGeometry(.95,40),mat('#fff',{map:ct,rough:.4}),0,0,.02,false);add(cg,new THREE.TorusGeometry(.98,.08,10,40),brass,0,0,.03,false);add(cg,new THREE.TorusGeometry(1.12,.07,10,40),white,0,0,.02,false);
  const h1=new THREE.Group(),h2=new THREE.Group();h1.position.z=.08;h2.position.z=.1;cg.add(h1,h2);box(h1,.07,.5,.03,ink,0,0,0,.005);box(h2,.045,.75,.03,ink,0,0,0,.005);h1.rotation.z=.5;h2.rotation.z=-1.9;A.clock=[h1,h2];add(cg,new THREE.SphereGeometry(.06,10,8),brass,0,0,.1);
  const og=new THREE.Group();og.position.set(6.5,y0+1.3,D/2+.22);B.add(og);add(og,new THREE.CircleGeometry(.72,32),glassMat('room',11),0,0,.02,false);add(og,new THREE.TorusGeometry(.78,.1,10,36),white,0,0,.03,false);for(const r of [0,Math.PI/2]){const b=box(og,.05,1.44,.05,white,0,-.72,.05,.005);b.rotation.z=r;if(r){b.position.set(.72,0,.05);}}
  for(const gx of [-6.5,6.5])box(B,2.6,.1,.3,stone,gx,y0+.12,D/2+.26,.01);}
 // chimneys and dormers on the outer slopes
 for(const s of [-1,1]){const x=s*10.2,yb=y0+hR*(13-10.2)/6.5-.3;const cm=new THREE.Group();cm.position.set(x,yb,-2.8);B.add(cm);const ch=y0+hR+1.3-yb;
  box(cm,1.0,ch,1.0,brickC,0,0,0,.02);box(cm,1.16,.14,1.16,stone,0,ch-.55,0,.01);box(cm,1.2,.2,1.2,stone,0,ch,0,.02);for(const z of [-.22,.22]){add(cm,new THREE.CylinderGeometry(.13,.16,.5,12),mat('#B8643E',{rough:.8}),z,ch+.45,0);}
  const dx=s*10.55,dy=y0+hR*(13-10.55)/6.5,dg=new THREE.Group();dg.position.set(dx,dy-.35,1.8);dg.rotation.y=s*Math.PI/2;B.add(dg);
  box(dg,1.7,1.7,2.2,mat('#F1EBE0',{rough:.6}),0,0,-1.1,.02);add(dg,new THREE.PlaneGeometry(1.0,1.15),glassMat('room',13+s),0,.85,.01,false);for(const k of [-1,1])box(dg,.1,1.3,.1,white,k*.55,.2,.04,.01);box(dg,1.2,.1,.1,white,0,1.45,.04,.01);box(dg,1.2,.1,.12,white,0,.2,.06,.01);box(dg,.04,1.15,.06,white,0,.28,.05,.004);
  const tr=new THREE.Shape([new THREE.Vector2(-1.05,0),new THREE.Vector2(1.05,0),new THREE.Vector2(0,.8)]);const pr=add(dg,new THREE.ExtrudeGeometry(tr,{depth:2.5,bevelEnabled:false}),mat(SLATE,{rough:.55}),0,1.7,-2.4,false);
  const fr=add(dg,new THREE.ShapeGeometry(tr),white,0,1.62,.12,false);fr.scale.set(.95,.95,1);}
 // the cupola on the valley: a white base, a louvred lantern, a verdigris dome, an envelope weathervane
 {const cu=new THREE.Group();cu.position.set(0,y0-.1,-1.4);B.add(cu);box(cu,2.3,2.0,2.3,white,0,0,0,.03);box(cu,2.6,.18,2.6,stone,0,2.0,0,.02);
  for(let i=0;i<4;i++){const a=i*Math.PI/2;const p=new THREE.Group();p.rotation.y=a;cu.add(p);box(p,.9,1.0,.04,mat('#5B6676',{rough:.5}),0,.6,1.16,.02);for(let j=0;j<5;j++)box(p,.86,.05,.08,white,0,.68+j*.18,1.18,.005);}
  add(cu,new THREE.CylinderGeometry(.95,1.0,1.25,8),white,0,2.8,0);for(let i=0;i<8;i++){const a=(i+.5)/8*Math.PI*2;const w=add(cu,new THREE.PlaneGeometry(.45,.8),new THREE.MeshStandardMaterial({color:'#3C4A5A',roughness:.6,side:DS}),Math.sin(a)*.97,2.8,Math.cos(a)*.97,false);w.rotation.y=a;}
  box(cu,2.2,.14,2.2,stone,0,3.42,0,.02);add(cu,new THREE.SphereGeometry(1.0,24,12,0,Math.PI*2,0,Math.PI/2),mat('#6FA394',{rough:.4,metalness:.3}),0,3.56,0).scale.y=1.15;
  add(cu,new THREE.CylinderGeometry(.03,.03,1.1,6),brass,0,5.2,0);const vane=new THREE.Group();vane.position.set(0,5.55,0);cu.add(vane);A.vane=vane;box(vane,1.1,.04,.04,brass,0,0,0,.004);
  const env=canvas(96,64,(c,w,h)=>{c.fillStyle='#C9A24B';c.fillRect(0,0,w,h);c.strokeStyle='#7A5A20';c.lineWidth=4;c.strokeRect(2,2,w-4,h-4);c.beginPath();c.moveTo(2,2);c.lineTo(w/2,h*.6);c.lineTo(w-2,2);c.stroke();});
  add(vane,new THREE.PlaneGeometry(.42,.28),new THREE.MeshStandardMaterial({map:env,metalness:.6,roughness:.3,side:DS}),.4,.0,0,false);add(vane,new THREE.ConeGeometry(.07,.2,4),brass,-.6,0,0).rotation.z=Math.PI/2;
  for(const [x,z,t] of [[0,.6,'N'],[.6,0,'E'],[0,-.6,'S'],[-.6,0,'W']]){box(vane,.02,.02,.02,brass,x,-.3,z,.002);}}
 // the envelope flock leaves from the cupola
 {const R=new THREE.Group();R.position.set(0,y0+3.2,0);B.add(R);return R;}
}
export function stepPostExterior(A,t){if(A.vane)A.vane.rotation.y=Math.sin(t*.3)*.6;if(A.clock){A.clock[1].rotation.z=-t*.2;A.clock[0].rotation.z=-t*.017;}}
