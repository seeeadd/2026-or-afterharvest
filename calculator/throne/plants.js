// Plants with a real species each, instead of round bushes: palm, monstera, fiddle-leaf fig, Italian cypress, olive,
// agave, Boston fern, rose bush, lavender rows, spiral boxwood. Leaves are alpha-cut cards drawn per species, bent along
// their length; trunks and pots are geometry. Units: metres, the plant sits at (x,y,z) on its parent.
import * as THREE from 'three';
import {canvas,mat,geo,add,box,rnd} from './kit.js?v=1203094045';
const TX={};const DS=THREE.DoubleSide;
function leafTex(kind){if(TX[kind])return TX[kind];const W=128,H=256;const t=canvas(W,H,(c,w,h)=>{c.clearRect(0,0,w,h);
 const g=c.createLinearGradient(0,h,0,0);
 if(kind==='palm'){c.strokeStyle='#6E8A3E';c.lineWidth=5;c.beginPath();c.moveTo(w/2,h);c.lineTo(w/2,0);c.stroke();for(let i=0;i<22;i++){const y=h-8-i*11,l=(1-Math.abs(i-8)/16)*w*.5+6;c.strokeStyle=['#5F8A3A','#6F9B44','#56803A'][i%3];c.lineWidth=5;[-1,1].forEach(k=>{c.beginPath();c.moveTo(w/2,y);c.quadraticCurveTo(w/2+k*l*.6,y-6,w/2+k*l,y+10);c.stroke();});}}
 else if(kind==='fern'){c.strokeStyle='#6F9442';c.lineWidth=3;c.beginPath();c.moveTo(w/2,h);c.lineTo(w/2,4);c.stroke();for(let i=0;i<26;i++){const y=h-6-i*9.5,l=(1-i/28)*w*.42+4;c.fillStyle=['#78A04A','#6A9242','#86AD55'][i%3];[-1,1].forEach(k=>{c.beginPath();c.ellipse(w/2+k*l/2,y-2,l/2,3.4,k*-.35,0,7);c.fill();});}}
 else if(kind==='monstera'){g.addColorStop(0,'#2F5A2E');g.addColorStop(1,'#3E7236');c.fillStyle=g;c.beginPath();c.moveTo(w/2,h-6);c.bezierCurveTo(-20,h*.7,0,10,w/2,14);c.bezierCurveTo(w,10,w+20,h*.7,w/2,h-6);c.fill();
  c.globalCompositeOperation='destination-out';for(let i=0;i<5;i++){const y=50+i*36;[-1,1].forEach(k=>{c.beginPath();c.moveTo(w/2+k*14,y);c.lineTo(w/2+k*70,y-8);c.lineTo(w/2+k*70,y+6);c.closePath();c.fill();c.beginPath();c.ellipse(w/2+k*24,y+16,4,7,0,0,7);c.fill();});}
  c.globalCompositeOperation='source-over';c.strokeStyle='rgba(200,230,170,.55)';c.lineWidth=2.5;c.beginPath();c.moveTo(w/2,h-6);c.lineTo(w/2,18);c.stroke();}
 else if(kind==='fiddle'){g.addColorStop(0,'#2E5530');g.addColorStop(1,'#46783A');c.fillStyle=g;c.beginPath();c.moveTo(w/2,h-4);c.bezierCurveTo(10,h-40,30,h*.45,14,h*.3);c.bezierCurveTo(4,30,w*.3,6,w/2,8);c.bezierCurveTo(w*.7,6,w-4,30,w-14,h*.3);c.bezierCurveTo(w-30,h*.45,w-10,h-40,w/2,h-4);c.fill();
  c.strokeStyle='rgba(190,220,150,.6)';c.lineWidth=2.5;c.beginPath();c.moveTo(w/2,h-4);c.lineTo(w/2,12);c.stroke();c.lineWidth=1.2;for(let i=0;i<7;i++){const y=h-30-i*28;[-1,1].forEach(k=>{c.beginPath();c.moveTo(w/2,y);c.quadraticCurveTo(w/2+k*22,y-14,w/2+k*40,y-26);c.stroke();});}}
 else if(kind==='olive'){for(let i=0;i<70;i++){const x=10+rnd()*(w-20),y=10+rnd()*(h-20);c.save();c.translate(x,y);c.rotate(rnd()*6.3);c.fillStyle=['#8E9E78','#A4B38E','#7C8D68','#B5C2A2'][i%4];c.beginPath();c.ellipse(0,0,3.2,11,0,0,7);c.fill();c.restore();}}
 else if(kind==='rose'){for(let i=0;i<40;i++){const x=12+rnd()*(w-24),y=12+rnd()*(h-24);c.save();c.translate(x,y);c.rotate(rnd()*6.3);c.fillStyle=['#3F6B34','#4C7A3C','#365E2E'][i%3];c.beginPath();c.ellipse(0,0,7,11,0,0,7);c.fill();c.strokeStyle='rgba(180,210,150,.5)';c.beginPath();c.moveTo(0,-10);c.lineTo(0,10);c.stroke();c.restore();}}
 });t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.repeat.set(1,1);TX[kind]=t;return t;}
const LM={};function leafMat(kind,tint='#ffffff'){const k=kind+tint;if(LM[k])return LM[k];return LM[k]=new THREE.MeshStandardMaterial({map:leafTex(kind),color:tint,alphaTest:.45,side:DS,roughness:.72});}
// a leaf card, bent along its length (bend>0 droops forward)
function card(w,l,bend,curl=0){const g=new THREE.PlaneGeometry(w,l,4,8);g.translate(0,l/2,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/l,x=p.getX(i)/w;p.setZ(i,p.getZ(i)+bend*y*y*l-curl*x*x*w);}g.computeVertexNormals();return g;}
function leaf(parent,kind,w,l,bend,pos,yaw,pitch,tint,curl=0){const m=new THREE.Mesh(card(w,l,bend,curl),leafMat(kind,tint));m.position.copy(pos);m.rotation.order='YXZ';m.rotation.y=yaw;m.rotation.x=pitch;m.castShadow=false;parent.add(m);return m;}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);

// pots: terracotta with a rim, glazed ceramic, or a woven basket
export function pot(p,x,y,z,r=.32,h=.5,kind='terracotta'){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);
 const col={terracotta:'#C2704B',cream:'#EFE7DA',sage:'#9AA88A',ink:'#2E2A2C',blush:'#E7C1B8',basket:'#B98A57'}[kind]||kind;
 const pts=[V(0,0,0),V(r*.72,0,0),V(r*.82,h*.15,0),V(r*.96,h*.88,0),V(r*1.05,h*.9,0),V(r*1.07,h,0),V(r*.92,h,0),V(r*.9,h*.95,0)].map(v=>new THREE.Vector2(v.x,v.y));
 add(g,new THREE.LatheGeometry(pts,28),mat(col,{rough:kind==='ink'||kind==='cream'||kind==='blush'?.25:.85}),0,0,0);
 add(g,new THREE.CircleGeometry(r*.9,24),mat('#4A3426',{rough:1}),0,h*.92,0,false).rotation.x=-Math.PI/2;
 if(kind==='basket'){for(let i=0;i<6;i++)add(g,new THREE.TorusGeometry(r*(.85+i*.035),.012,4,28),mat('#9A6E44'),0,h*(.15+i*.14),0,false).rotation.x=Math.PI/2;}
 return g;}

export function palm(p,x,y,z,h=4.2,lean=.18){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rnd()*6.3;p.add(g);
 const trunkM=mat('#A88660',{rough:.95});let top=V(0,0,0);const n=Math.round(h/.28);
 for(let i=0;i<n;i++){const t=i/n;const c=V(Math.sin(t*1.6)*lean*h*.5,i*.28,0);const r=.17-.07*t;const s=add(g,geo('pseg'+Math.round(r*100),()=>new THREE.CylinderGeometry(r*.92,r*1.08,.3,10)),trunkM,c.x,c.y+.15,c.z);s.rotation.z=-Math.cos(t*1.6)*lean*.8;top=V(c.x,c.y+.3,c.z);}
 add(g,geo('pboss',()=>new THREE.SphereGeometry(.2,12,10)),mat('#7F6A45',{rough:1}),top.x,top.y,top.z);
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;leaf(g,'palm',1.0,2.3,-.55+((i%3)*.12),top,a,-1.05+(i%2)*.25,i%2?'#E9F2DC':'#ffffff');}
 for(let i=0;i<3;i++)leaf(g,'palm',.7,1.4,-.1,top,i*2.1,-.25,'#F2F7E8');return g;}

export function monstera(p,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);const stemM=mat('#4E7A3C');
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+rnd()*.4,ln=.55+rnd()*.5,out=.22+rnd()*.25;const tip=V(Math.cos(a)*out,ln,Math.sin(a)*out);
  const st=new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0,0,0),V(tip.x*.2,ln*.7,tip.z*.2),tip),8,.014,5),stemM);g.add(st);
  leaf(g,'monstera',.62*(.85+rnd()*.3),.6*(.85+rnd()*.3),.12,tip,-a+Math.PI/2,-.9-rnd()*.35,'#ffffff',.15);}return g;}

export function fiddle(p,x,y,z,h=1.9){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);
 add(g,geo('ftr',()=>new THREE.CylinderGeometry(.03,.045,1,8)),mat('#6E5434'),0,h*.5*.5,0).scale.y=h*.55;
 for(let i=0;i<16;i++){const t=i/16,y=h*(.42+t*.55),a=i*2.4;leaf(g,'fiddle',.34,.42,.06,V(Math.cos(a)*.06,y,Math.sin(a)*.06),-a+Math.PI/2,-.5-(1-t)*.5,i%3?'#ffffff':'#E6F0DA',.2);}return g;}

export function cypress(p,x,y,z,h=4.5){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);
 const k='cyp'+Math.round(h*10);const geom=geo(k,()=>{const q=new THREE.LatheGeometry([0,.25,.5,.75,1].map((t,i)=>new THREE.Vector2(i===4?0:(.42+.16*Math.sin(t*3.1))*h*.16*(1-t*.75),t*h)),14,);const ps=q.attributes.position;for(let i=0;i<ps.count;i++){const yy=ps.getY(i);const n=1+.12*Math.sin(yy*7+ps.getX(i)*9)+.08*Math.sin(ps.getZ(i)*13);ps.setX(i,ps.getX(i)*n);ps.setZ(i,ps.getZ(i)*n);}q.computeVertexNormals();return q;});
 add(g,geom,mat('#3E5B35',{rough:1,flat:true}),0,.2,0);add(g,geo('cyt',()=>new THREE.CylinderGeometry(.05,.07,.4,8)),mat('#6E5434'),0,.2,0);
 for(let i=0;i<14;i++){const yy=.6+rnd()*(h*.8),r=(.42*h*.16)*(1-yy/h*.75)*.95,a=rnd()*6.3;add(g,geo('cyb',()=>{const s=new THREE.IcosahedronGeometry(.22,0);return s;}),mat(i%2?'#4A6A3E':'#36502F',{rough:1}),Math.cos(a)*r,yy,Math.sin(a)*r).scale.set(1,1.6,1);}return g;}

export function olive(p,x,y,z,h=3.2){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rnd()*6.3;p.add(g);const bark=mat('#8C8272',{rough:1});
 const br=[[V(0,0,0),V(.25,.9,.1),V(-.1,1.6,0)],[V(-.1,1.5,0),V(-.6,2.0,.2),V(-.9,2.4,.3)],[V(-.1,1.5,0),V(.5,2.0,-.2),V(.9,2.5,-.2)],[V(-.1,1.6,0),V(0,2.3,.4),V(.1,2.8,.5)]];
 br.forEach(([a,b,c],i)=>{g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,b,c),10,i?.06:.13,7),bark));});
 const tips=[V(-.9,2.5,.3),V(.9,2.6,-.2),V(.1,2.9,.5),V(-.3,2.2,-.4),V(.5,2.1,.5),V(0,2.6,-.1)];
 tips.forEach((t,i)=>{for(let k=0;k<3;k++){const m=new THREE.Mesh(geo('ocard',()=>new THREE.PlaneGeometry(1.1,1.0)),leafMat('olive'));m.position.copy(t).multiplyScalar(h/3.2);m.rotation.y=k*Math.PI/3+i;m.rotation.x=(rnd()-.5)*.4;m.castShadow=false;g.add(m);}});return g;}

export function agave(p,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);const am=mat('#7FA39B',{rough:.55}),edge=mat('#C9C79A',{rough:.6});
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2+(i%2)*.2,tilt=i<8?.55:1.0,l=i<8?.75:.62;const pv=new THREE.Group();pv.rotation.y=a;g.add(pv);const lf=add(pv,geo('agl',()=>{const q=new THREE.ConeGeometry(.09,1,4);q.translate(0,.5,0);q.scale(1.6,1,.45);return q;}),i%5?am:edge,0,.05,0);lf.scale.y=l;lf.rotation.x=tilt;}
 return g;}

export function fern(p,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2+rnd()*.3;leaf(g,'fern',.36,.8+rnd()*.25,.55,V(0,0,0),a,-.35-rnd()*.3,i%2?'#ffffff':'#EAF3DA');}return g;}

export function roseBush(p,x,y,z,s=1,cols=['#D9707A','#F2D4CF','#B23A4A']){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);const stem=mat('#4E6E38');
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2+rnd(),r=.12+rnd()*.25,hh=.55+rnd()*.4;const tip=V(Math.cos(a)*r,hh,Math.sin(a)*r);g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0,0,0),V(tip.x*.3,hh*.6,tip.z*.3),tip),6,.012,4),stem));
  const bl=new THREE.Group();bl.position.copy(tip);g.add(bl);const cm=mat(cols[i%cols.length],{rough:.6});add(bl,geo('rbud',()=>new THREE.SphereGeometry(.05,10,8)),cm,0,.03,0);
  for(let k=0;k<6;k++){const pe=add(bl,geo('rpet',()=>{const q=new THREE.SphereGeometry(.055,10,8,0,Math.PI);q.scale(1,.9,.45);return q;}),cm,Math.cos(k)*.045,.0,Math.sin(k)*.045,false);pe.rotation.y=-k;pe.rotation.x=.4;}}
 for(let i=0;i<5;i++){const m=new THREE.Mesh(geo('rcard',()=>new THREE.PlaneGeometry(.55,.55)),leafMat('rose'));m.position.set((rnd()-.5)*.3,.3+rnd()*.35,(rnd()-.5)*.3);m.rotation.y=i*1.3;m.castShadow=false;g.add(m);}return g;}

// lavender in a straight row: many stems, each with a purple spike
export function lavenderRow(p,x0,z0,x1,z1,y=0){const n=Math.round(Math.hypot(x1-x0,z1-z0)/.09);const st=new THREE.InstancedMesh(geo('lvs',()=>{const q=new THREE.CylinderGeometry(.008,.01,.5,4);q.translate(0,.25,0);return q;}),mat('#8DA27A'),n),sp=new THREE.InstancedMesh(geo('lvf',()=>{const q=new THREE.CapsuleGeometry(.025,.14,3,6);return q;}),mat('#9B86C9',{rough:.9}),n);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();for(let i=0;i<n;i++){const t=i/n,x=x0+(x1-x0)*t+(rnd()-.5)*.35,z=z0+(z1-z0)*t+(rnd()-.5)*.35,h=.8+rnd()*.4;e.set((rnd()-.5)*.5,0,(rnd()-.5)*.5);q.setFromEuler(e);
  m.compose(V(x,y,z),q,V(1,h,1));st.setMatrixAt(i,m);const tip=V(0,.5*h,0).applyQuaternion(q).add(V(x,y,z));m.compose(tip,q,V(1,1,1));sp.setMatrixAt(i,m);}
 st.castShadow=sp.castShadow=true;p.add(st);p.add(sp);return [st,sp];}

// a boxwood spiral topiary in a pot
export function spiral(p,x,y,z,h=1.8){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);pot(g,0,0,0,.34,.5,'cream');
 const pts=[];for(let i=0;i<=60;i++){const t=i/60;const a=t*Math.PI*2*3.2;const r=(.34-.24*t);pts.push(V(Math.cos(a)*r,.55+t*h,Math.sin(a)*r));}
 const tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),120,.14,8);const tp=tube.attributes.position;const tt=new THREE.Vector3();for(let i=0;i<tp.count;i++){tt.fromBufferAttribute(tp,i);const n=1+.06*Math.sin(tt.x*30+tt.y*20);tp.setXYZ(i,tt.x*n,tt.y,tt.z*n);}tube.computeVertexNormals();
 add(g,tube,mat('#41613A',{rough:1,flat:true}),0,0,0);add(g,geo('spst',()=>new THREE.CylinderGeometry(.025,.025,1,6)),mat('#6E5434'),0,.5+h/2,0).scale.y=h;return g;}

/* ===== Animal Crossing style: canopies and bushes made of big chunky leaves laid like shingles, flared trunks, flowers ===== */
function acLeafTex(){if(TX.ac)return TX.ac;const t=canvas(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);const g=c.createLinearGradient(0,h,w*.3,0);g.addColorStop(0,'#C8D8A0');g.addColorStop(1,'#FFFFFF');c.fillStyle=g;
 // a soft five-lobed leaf
 c.beginPath();c.moveTo(w/2,h-6);const L=[[.08,.62],[.0,.34],[.2,.18],[.32,.02],[.5,.1],[.68,.02],[.8,.18],[1.0,.34],[.92,.62]];c.bezierCurveTo(w*.3,h*.9,w*.06,h*.8,w*L[0][0],h*L[0][1]);
 for(let i=1;i<L.length;i++){const [x,y]=L[i],[px,py]=L[i-1];c.quadraticCurveTo(w*((x+px)/2+(i%2?-.06:.06)),h*((y+py)/2-.06),w*x,h*y);}c.bezierCurveTo(w*.94,h*.8,w*.7,h*.9,w/2,h-6);c.fill();
 c.strokeStyle='rgba(90,120,60,.35)';c.lineWidth=2.5;c.beginPath();c.moveTo(w/2,h-8);c.lineTo(w/2,h*.15);[[.2,.3],[.8,.3],[.12,.55],[.88,.55]].forEach(([x,y])=>{c.moveTo(w/2,h*(y+.25));c.lineTo(w*x,h*y);});c.stroke();});
 t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;t.repeat.set(1,1);return TX.ac=t;}
const acCard=()=>geo('accard',()=>{const g=new THREE.PlaneGeometry(1,1,2,2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,-(x*x)*.35-(y+.5)*(y+.5)*.12);}g.computeVertexNormals();return g;});
// leaves over a set of blobs: each card faces outward and tips down so they overlap like shingles
function shingle(parent,blobs,size,base,count){const M=new THREE.MeshStandardMaterial({map:acLeafTex(),alphaTest:.5,side:DS,roughness:.8,color:'#ffffff'});const n=blobs.reduce((a,b)=>a+(b[4]||count),0);
 const im=new THREE.InstancedMesh(acCard(),M,n);im.castShadow=true;im.receiveShadow=true;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=V(0,0,1),nrm=V(),pos=V(),col=new THREE.Color(),top=new THREE.Color(base).offsetHSL(.02,.05,.12),low=new THREE.Color(base).offsetHSL(-.01,0,-.1);let k=0;
 for(const [bx,by,bz,r,cnt] of blobs){const c=cnt||count;for(let i=0;i<c;i++){const y=1-2*(i+.5)/c,rr=Math.sqrt(1-y*y),a=i*2.39996;nrm.set(Math.cos(a)*rr,y,Math.sin(a)*rr);if(nrm.y<-.55&&rnd()<.6)nrm.y*=.5;nrm.normalize();
   pos.set(bx,by,bz).addScaledVector(nrm,r*(.92+rnd()*.12));const look=nrm.clone();look.y-=.55;look.normalize();q.setFromUnitVectors(up,look);const tw=new THREE.Quaternion().setFromAxisAngle(look,rnd()*6.28);q.premultiply(tw);
   const s=size*(.85+rnd()*.3);m.compose(pos,q,V(s,s,s));im.setMatrixAt(k,m);col.copy(low).lerp(top,(nrm.y+1)/2).offsetHSL(0,0,(rnd()-.5)*.06);im.setColorAt(k,col);k++;}}
 parent.add(im);return im;}
export function acTree(p,x,y,z,h=4.2,base='#7FA552'){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rnd()*6.3;p.add(g);
 const tr=[[0,0],[.42,0],[.36,.12],[.27,.35],[.24,1],[.2,h*.55],[0,h*.55]].map(([r,yy])=>new THREE.Vector2(r*h/4.2,yy*(yy>1?1:h/4.2)));
 const bark=canvas(128,128,(c,w,hh)=>{c.fillStyle='#A0714F';c.fillRect(0,0,w,hh);for(let i=0;i<14;i++){c.fillStyle=i%2?'rgba(120,80,50,.35)':'rgba(200,150,110,.25)';c.fillRect(i*9+rnd()*4,0,3+rnd()*3,hh);}},{rep:[2,1]});
 add(g,new THREE.LatheGeometry(tr,16),mat('#fff',{map:bark,rough:.9}),0,0,0);
 const R=h*.3;const blobs=[[0,h*.62,0,R,90],[R*.65,h*.52,R*.2,R*.75,50],[-R*.6,h*.55,-R*.25,R*.72,50],[R*.1,h*.82,-R*.1,R*.7,46],[-R*.25,h*.5,R*.55,R*.62,36]];
 add(g,geo('acin',()=>new THREE.IcosahedronGeometry(1,1)),mat(new THREE.Color(base).offsetHSL(0,0,-.18).getStyle(),{rough:1}),0,h*.64,0).scale.setScalar(R*1.05);
 shingle(g,blobs,R*.62,base,40);return g;}
export function acBush(p,x,y,z,s=1,base='#6F9A48',flowers=null){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 add(g,geo('acbin',()=>{const q=new THREE.IcosahedronGeometry(.5,1);q.scale(1.15,.75,1);return q;}),mat(new THREE.Color(base).offsetHSL(0,0,-.16).getStyle(),{rough:1}),0,.4,0);
 shingle(g,[[0,.42,0,.52,44],[.32,.36,.1,.36,16],[-.3,.38,-.08,.38,16]],.34,base,30);
 if(flowers){for(let i=0;i<9;i++){const a=i*2.3,yy=.35+(i%3)*.15,r=.5;flower(g,Math.cos(a)*r,yy+.12,Math.sin(a)*r*.9,flowers,.9,V(Math.cos(a),.6,Math.sin(a)));}}return g;}
// a five-petal flower head facing a direction: daisies, azaleas, cosmos
export function flower(p,x,y,z,col='#FFFFFF',s=1,face=V(0,1,0),centre='#F2C14E'){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.quaternion.setFromUnitVectors(V(0,1,0),face.clone().normalize());p.add(g);
 const pm=mat(col,{rough:.6});for(let i=0;i<6;i++){const pe=add(g,geo('fpet',()=>{const q=new THREE.SphereGeometry(.07,8,6);q.scale(.55,.18,1);q.translate(0,0,.07);return q;}),pm,0,0,0,false);pe.rotation.y=i/6*Math.PI*2;}
 add(g,geo('fctr',()=>new THREE.SphereGeometry(.035,8,6)),mat(centre),0,.012,0,false);return g;}
export function tulip(p,x,y,z,col='#F7F3EA',h=.45){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);add(g,geo('tst',()=>{const q=new THREE.CylinderGeometry(.012,.014,1,5);q.translate(0,.5,0);return q;}),mat('#6F9442'),0,0,0,false).scale.y=h;
 const cm=mat(col,{rough:.5});for(let i=0;i<3;i++){const pe=add(g,geo('tpet',()=>{const q=new THREE.SphereGeometry(.06,10,8,0,Math.PI);q.scale(.8,1.5,.5);return q;}),cm,Math.cos(i*2.09)*.02,h+.07,Math.sin(i*2.09)*.02,false);pe.rotation.y=-i*2.09;}
 const lf=add(g,geo('tlf',()=>{const q=new THREE.SphereGeometry(.05,8,6);q.scale(.5,3,.18);return q;}),mat('#7FA552'),.03,.12,0,false);lf.rotation.z=-.3;return g;}

/* ===== v2, chunkier and brighter (AC look): solid leaf shapes, fat flared trunks, big blooms ===== */
const leafShape=(kind)=>geo('ls_'+kind,()=>{const s=new THREE.Shape();
 if(kind==='lobe'){// a chunky five-lobed leaf
  s.moveTo(0,-.5);s.bezierCurveTo(-.3,-.45,-.52,-.2,-.48,.02);s.quadraticCurveTo(-.55,.18,-.36,.26);s.quadraticCurveTo(-.36,.46,-.14,.42);s.quadraticCurveTo(0,.58,.14,.42);s.quadraticCurveTo(.36,.46,.36,.26);s.quadraticCurveTo(.55,.18,.48,.02);s.bezierCurveTo(.52,-.2,.3,-.45,0,-.5);}
 else if(kind==='frond'){// a palm frond: a long strip with deep notched leaflets
  s.moveTo(0,0);const n=9;for(let i=1;i<=n;i++){const y=i/n,w=.32*Math.sin(Math.PI*Math.min(1,y*1.1))+.02;s.lineTo(-w,y-.06);s.lineTo(-w*.35,y-.02);}s.lineTo(0,1.04);for(let i=n;i>=1;i--){const y=i/n,w=.32*Math.sin(Math.PI*Math.min(1,y*1.1))+.02;s.lineTo(w*.35,y-.02);s.lineTo(w,y-.06);}s.lineTo(0,0);}
 else if(kind==='monstera'){s.moveTo(0,0);s.bezierCurveTo(-.55,.05,-.62,.62,-.3,.9);s.quadraticCurveTo(-.1,1.0,0,.88);s.quadraticCurveTo(.1,1.0,.3,.9);s.bezierCurveTo(.62,.62,.55,.05,0,0);
  [[.3,.22],[.5,.28],[.68,.22]].forEach(([y,x])=>{[-1,1].forEach(k=>{const h=new THREE.Path();if(k<0){h.moveTo(-.08,y);h.lineTo(-.08,y+.05);h.lineTo(-x,y+.03);h.lineTo(-x,y-.02);}else{h.moveTo(.08,y);h.lineTo(x,y-.02);h.lineTo(x,y+.03);h.lineTo(.08,y+.05);}h.closePath();s.holes.push(h);});});}
 const g=new THREE.ShapeGeometry(s,6);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,(kind==='frond'?-(x*x)*1.2:-(x*x)*.45-(y*y)*.15));}g.computeVertexNormals();return g;});
function shingle2(parent,blobs,size,base,kind='lobe'){const M=new THREE.MeshStandardMaterial({side:DS,roughness:.55,color:'#ffffff',flatShading:false});const n=blobs.reduce((a,b)=>a+b[4],0);
 const im=new THREE.InstancedMesh(leafShape(kind),M,n);im.castShadow=true;im.receiveShadow=true;const m=new THREE.Matrix4(),q=new THREE.Quaternion(),up=V(0,0,1),nrm=V(),pos=V(),col=new THREE.Color(),top=new THREE.Color(base).offsetHSL(.03,.05,.14),low=new THREE.Color(base).offsetHSL(-.02,0,-.12);let k=0;
 for(const [bx,by,bz,r,c] of blobs){for(let i=0;i<c;i++){const y=1-2*(i+.5)/c,rr=Math.sqrt(1-y*y),a=i*2.39996;nrm.set(Math.cos(a)*rr,y,Math.sin(a)*rr).normalize();
   pos.set(bx,by,bz).addScaledVector(nrm,r*(.9+rnd()*.1));const look=nrm.clone();look.y+=.25;look.normalize();q.setFromUnitVectors(up,look);q.premultiply(new THREE.Quaternion().setFromAxisAngle(look,Math.PI+(rnd()-.5)*.8));
   const s=size*(.9+rnd()*.25);m.compose(pos,q,V(s,s,s));im.setMatrixAt(k,m);col.copy(low).lerp(top,Math.pow((nrm.y+1)/2,.8)).offsetHSL(0,0,(rnd()-.5)*.05);im.setColorAt(k,col);k++;}}
 parent.add(im);return im;}
function trunk(g,h,r,col='#B07A4F'){const bark=canvas(64,128,(c,w,hh)=>{c.fillStyle=col;c.fillRect(0,0,w,hh);for(let i=0;i<9;i++){c.fillStyle=i%2?'rgba(110,70,40,.28)':'rgba(255,220,180,.18)';c.fillRect(i*7+rnd()*3,0,3+rnd()*2,hh);}},{rep:[3,1]});
 const pts=[[0,0],[r*1.9,0],[r*1.5,.06],[r*1.15,.22],[r,.5],[r*.92,h],[0,h]].map(([a,b])=>new THREE.Vector2(a,b));add(g,new THREE.LatheGeometry(pts,14),mat('#fff',{map:bark,rough:.85}),0,0,0);
 for(let i=0;i<4;i++){const a=i*1.57+.4;const rt=add(g,geo('root',()=>{const q=new THREE.SphereGeometry(.5,10,8);q.scale(1,.45,.6);return q;}),mat(col,{rough:.85}),Math.cos(a)*r*1.3,.08,Math.sin(a)*r*1.3);rt.scale.setScalar(r*1.1);rt.rotation.y=-a;}}
export function acTree2(p,x,y,z,h=4,base='#8DBF4E'){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rnd()*6.3;p.add(g);trunk(g,h*.5,h*.075);
 const R=h*.3;add(g,geo('acin2',()=>new THREE.IcosahedronGeometry(1,2)),mat(new THREE.Color(base).offsetHSL(0,-.05,-.1).getStyle(),{rough:1}),0,h*.66,0).scale.set(R*1.15,R*.98,R*1.1);
 shingle2(g,[[0,h*.86,0,R*.82,34],[R*.7,h*.62,R*.15,R*.8,30],[-R*.7,h*.64,-R*.15,R*.8,30],[R*.1,h*.6,R*.72,R*.75,26],[-R*.1,h*.6,-R*.72,R*.75,26],[0,h*.5,0,R*.92,26]],R*.72,base);return g;}
export function acBush2(p,x,y,z,s=1,base='#7DB047',bloom=null){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 add(g,geo('acbin2',()=>{const q=new THREE.IcosahedronGeometry(.5,2);q.scale(1.2,.8,1.05);return q;}),mat(new THREE.Color(base).offsetHSL(0,-.05,-.2).getStyle(),{rough:1}),0,.42,0);
 shingle2(g,[[0,.48,0,.55,26],[.38,.36,.1,.42,10],[-.36,.38,-.1,.42,10]],.42,base);
 if(bloom){for(let i=0;i<11;i++){const a=i*2.3,yy=.4+(i%3)*.17;bigBloom(g,Math.cos(a)*.56,yy,Math.sin(a)*.5,bloom,1,V(Math.cos(a),.9,Math.sin(a)));}}return g;}
// a big chunky AC bloom: six fat petals and a round centre
export function bigBloom(p,x,y,z,col='#F4B8C8',s=1,face=V(0,1,0),centre='#F6D36A'){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);g.quaternion.setFromUnitVectors(V(0,1,0),face.clone().normalize());p.add(g);
 const pm=mat(col,{rough:.45});for(let i=0;i<6;i++){const pe=add(g,geo('bpet',()=>{const q=new THREE.SphereGeometry(.09,10,8);q.scale(.75,.3,1);q.translate(0,0,.085);return q;}),pm,0,0,0,false);pe.rotation.y=i/6*Math.PI*2;pe.rotation.x=-.18;}
 add(g,geo('bctr',()=>new THREE.SphereGeometry(.05,10,8)),mat(centre,{rough:.4}),0,.03,0,false);return g;}
export function palm2(p,x,y,z,h=4.4){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rnd()*6.3;p.add(g);const tm=mat('#C69A63',{rough:.8}),tm2=mat('#B0844F',{rough:.85});
 const n=Math.round(h/.36);let top=V();for(let i=0;i<n;i++){const t=i/n,cx=Math.sin(t*1.5)*h*.12;const r=.26-.1*t;const s=add(g,geo('pcup'+Math.round(r*100),()=>new THREE.CylinderGeometry(r*1.12,r*.82,.38,12)),i%2?tm:tm2,cx,i*.36+.19,0);s.rotation.z=-Math.cos(t*1.5)*.18;top=V(cx,i*.36+.36,0);}
 for(let i=0;i<3;i++)add(g,geo('coco',()=>new THREE.SphereGeometry(.15,12,10)),mat('#7A5A33',{rough:.7}),top.x+Math.cos(i*2.1)*.17,top.y-.1,Math.sin(i*2.1)*.17);
 const fm=new THREE.MeshStandardMaterial({color:'#7DB047',side:DS,roughness:.55});
 for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const fr=new THREE.Group();fr.position.copy(top);fr.rotation.y=a;g.add(fr);const seg=3;let px=0,py=0,ang=.5;for(let k=0;k<seg;k++){const m=new THREE.Mesh(leafShape('frond'),fm.clone());m.material.color.set(new THREE.Color('#7DB047').offsetHSL(.02*(k%2),0,.06*k));const L=.95;m.scale.set(1.5,L,1);m.position.set(0,py,px);m.rotation.x=ang+Math.PI/2*0;m.rotation.order='YXZ';m.rotation.x=-(Math.PI/2-ang);m.castShadow=true;fr.add(m);px+=Math.cos(ang)*L;py+=Math.sin(ang)*L;ang-=.5;}}
 return g;}
export function cypress2(p,x,y,z,h=4.4){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);trunk(g,.5,.08,'#8C6440');const bl=[];const n=6;for(let i=0;i<n;i++){const t=i/(n-1);bl.push([0,.6+t*h*.78,0,(.62-.42*t)*h*.17*2.2,Math.round(22-10*t)]);}
 add(g,geo('cyin',()=>new THREE.IcosahedronGeometry(1,2)),mat('#2F5230',{rough:1}),0,h*.45,0).scale.set(h*.12,h*.42,h*.12);shingle2(g,bl,h*.13,'#3E6B38');return g;}
export function monstera2(p,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);const sm=mat('#5E8F3C');const lm=new THREE.MeshStandardMaterial({color:'#3F7A3A',side:DS,roughness:.45});
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2+rnd()*.3,ln=.5+rnd()*.45,out=.25+rnd()*.2;const tip=V(Math.cos(a)*out,ln,Math.sin(a)*out);g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0,0,0),V(tip.x*.2,ln*.75,tip.z*.2),tip),8,.018,5),sm));
  const m=new THREE.Mesh(leafShape('monstera'),lm);m.position.copy(tip);m.rotation.order='YXZ';m.rotation.y=-a+Math.PI/2;m.rotation.x=-1.0-rnd()*.3;m.scale.setScalar(.62+rnd()*.2);m.castShadow=true;g.add(m);}return g;}
export function tulip2(p,x,y,z,col='#F7F3EA',h=.5){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);add(g,geo('tst2',()=>{const q=new THREE.CylinderGeometry(.02,.024,1,6);q.translate(0,.5,0);return q;}),mat('#6F9C42'),0,0,0,false).scale.y=h;
 add(g,geo('tcup',()=>{const q=new THREE.SphereGeometry(.1,14,10,0,Math.PI*2,0,Math.PI*.62);q.scale(1,1.35,1);return q;}),mat(col,{rough:.4}),0,h+.02,0,false).rotation.x=Math.PI;
 add(g,geo('tcup2',()=>{const q=new THREE.SphereGeometry(.1,14,10,0,Math.PI*2,0,Math.PI*.62);q.scale(1,1.35,1);return q;}),mat(col,{rough:.4}),0,h-.08,0,false);
 [-1,1].forEach(k=>{const lf=add(g,geo('tlf2',()=>{const q=new THREE.SphereGeometry(.07,8,6);q.scale(.45,3,.2);q.translate(0,.18,0);return q;}),mat('#7DB047'),k*.03,0,0,false);lf.rotation.z=k*.35;});return g;}

/* ===== AfterHarvest harvest plants, in the brand palette: wheat, sunflowers, pumpkins, an apple tree, autumn trees, poppies, hay ===== */
export function wheatPatch(p,x0,z0,w,d,y=0,n=null){n=n||Math.round(w*d*90);const st=new THREE.InstancedMesh(geo('whs',()=>{const q=new THREE.CylinderGeometry(.008,.012,.8,4);q.translate(0,.4,0);return q;}),mat('#D9B565',{rough:.8}),n),hd=new THREE.InstancedMesh(geo('whh',()=>{const q=new THREE.CapsuleGeometry(.03,.16,3,6);return q;}),mat('#E0B85C',{rough:.7}),n);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();for(let i=0;i<n;i++){const x=x0+rnd()*w,z=z0+rnd()*d,h=.85+rnd()*.35;e.set((rnd()-.5)*.35,rnd()*6,(rnd()-.5)*.35+.15);q.setFromEuler(e);m.compose(V(x,y,z),q,V(1,h,1));st.setMatrixAt(i,m);const tip=V(0,.8*h+.06,0).applyQuaternion(q).add(V(x,y,z));e.x+=.35;q.setFromEuler(e);m.compose(tip,q,V(1,1,1));hd.setMatrixAt(i,m);}
 st.castShadow=hd.castShadow=true;p.add(st);p.add(hd);return [st,hd];}
export function wheatSheaf(p,x,y,z,s=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);for(let i=0;i<36;i++){const a=i/36*Math.PI*2,r=(i%3)*.04;const st=add(g,geo('shs',()=>{const q=new THREE.CylinderGeometry(.01,.012,1,4);q.translate(0,.5,0);return q;}),mat('#D9B565'),Math.cos(a)*r,0,Math.sin(a)*r,false);st.rotation.set(Math.sin(a)*.22,0,-Math.cos(a)*.22);
  const hd=add(g,geo('whh',()=>null),mat('#E0B85C'),0,0,0,false);hd.position.copy(V(0,1.04,0).applyEuler(st.rotation)).add(st.position);hd.rotation.copy(st.rotation);}
 add(g,new THREE.TorusGeometry(.13,.03,6,16),mat('#B06A4A'),0,.42,0,false).rotation.x=Math.PI/2;return g;}
export function sunflower(p,x,y,z,h=1.6,face=V(0,.3,1)){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);add(g,geo('sfs',()=>{const q=new THREE.CylinderGeometry(.025,.035,1,6);q.translate(0,.5,0);return q;}),mat('#6F9C42'),0,0,0).scale.y=h;
 for(let i=0;i<3;i++){const lf=add(g,geo('sfl',()=>{const q=new THREE.SphereGeometry(.14,10,8);q.scale(1,.15,.7);q.translate(.12,0,0);return q;}),mat('#7DB047'),0,h*(.3+i*.2),0);lf.rotation.y=i*2.2;lf.rotation.z=-.3;}
 const hd=new THREE.Group();hd.position.set(0,h,0);hd.quaternion.setFromUnitVectors(V(0,0,1),face.clone().normalize());g.add(hd);
 add(hd,geo('sfd',()=>new THREE.CylinderGeometry(.13,.13,.06,20)),mat('#5A3A22',{rough:.9}),0,0,0).rotation.x=Math.PI/2;
 for(let i=0;i<16;i++){const pe=add(hd,geo('sfp',()=>{const q=new THREE.SphereGeometry(.07,8,6);q.scale(.5,1.5,.25);q.translate(0,.2,0);return q;}),mat(i%2?'#F2C14E':'#E8A93A',{rough:.5}),0,0,.02,false);pe.rotation.z=i/16*Math.PI*2;}return g;}
export function pumpkin(p,x,y,z,s=1,col='#D9824A'){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 add(g,geo('pmk',()=>{const q=new THREE.SphereGeometry(.3,24,16);const ps=q.attributes.position;const t=V();for(let i=0;i<ps.count;i++){t.fromBufferAttribute(ps,i);const a=Math.atan2(t.z,t.x);const k=1-.08*Math.pow(Math.abs(Math.cos(a*4)),.5);ps.setXYZ(i,t.x*k,t.y*.72,t.z*k);}q.computeVertexNormals();q.translate(0,.21,0);return q;}),mat(col,{rough:.5}),0,0,0);
 add(g,geo('pst',()=>new THREE.CylinderGeometry(.03,.045,.14,8)),mat('#6E5434'),0,.48,0).rotation.z=.25;
 const lf=add(g,geo('pml',()=>{const q=new THREE.SphereGeometry(.16,10,8);q.scale(1,.12,.8);return q;}),mat('#7DB047'),.25,.06,.12);lf.rotation.y=.8;return g;}
export function pumpkinPatch(p,x,z,y=0){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);const cols=['#D9824A','#E39A55','#F2C14E','#E9E1D3','#C77E82'];
 for(let i=0;i<7;i++){const a=i*2.4,r=.4+i*.18;pumpkin(g,Math.cos(a)*r,0,Math.sin(a)*r,.7+rnd()*.6,cols[i%cols.length]);}
 for(let i=0;i<10;i++){const a=rnd()*6.3,r=rnd()*1.4;const lf=add(g,geo('pml2',()=>{const q=new THREE.SphereGeometry(.22,10,8);q.scale(1,.12,.85);return q;}),mat(i%2?'#7DB047':'#6F9C42'),Math.cos(a)*r,.04,Math.sin(a)*r);lf.rotation.y=rnd()*6;}return g;}
export function appleTree(p,x,y,z,h=3.6){const g=acTree2(p,x,y,z,h,'#86B84E');for(let i=0;i<16;i++){const a=i*2.39,yy=h*(.48+(i%4)*.1),r=h*.3*(.95+(i%2)*.1);add(g,geo('apl',()=>new THREE.SphereGeometry(.1,12,10)),mat(i%3?'#C9483E':'#E07A4E',{rough:.35}),Math.cos(a)*r,yy,Math.sin(a)*r);}
 const bk=new THREE.Group();bk.position.set(h*.22,0,h*.12);g.add(bk);pot(bk,0,0,0,.24,.26,'basket');for(let i=0;i<5;i++)add(bk,geo('apl',()=>null),mat('#C9483E',{rough:.35}),(i%3-1)*.08,.27,(i>2?.06:-.04));return g;}
export function autumnTree(p,x,y,z,h=4,base='#D9824A'){return acTree2(p,x,y,z,h,base);}
export function poppies(p,x,z,y=0,n=12){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);for(let i=0;i<n;i++){const a=rnd()*6.3,r=rnd()*.6,hh=.45+rnd()*.25;const st=add(g,geo('pps',()=>{const q=new THREE.CylinderGeometry(.008,.01,1,4);q.translate(0,.5,0);return q;}),mat('#7A9A4A'),Math.cos(a)*r,0,Math.sin(a)*r,false);st.scale.y=hh;
 bigBloom(g,Math.cos(a)*r,hh,Math.sin(a)*r,i%4?'#C9483E':'#E07A4E',.9,V(.2,1,.2),'#262119');}return g;}
export function hayBale(p,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const hay=canvas(128,64,(c,w,h)=>{c.fillStyle='#E3C27A';c.fillRect(0,0,w,h);for(let i=0;i<220;i++){c.strokeStyle=['#C9A55A','#F0D79A','#D8B468'][i%3];c.beginPath();const xx=rnd()*w,yy=rnd()*h;c.moveTo(xx,yy);c.lineTo(xx+6+rnd()*10,yy+(rnd()-.5)*3);c.stroke();}},{rep:[1,1]});
 add(g,new THREE.BoxGeometry(1.1,.55,.6),mat('#fff',{map:hay,rough:1,bump:.4}),0,.275,0);[-.25,.25].forEach(xx=>box(g,.04,.57,.62,'#B06A4A',xx,0,0,.01));return g;}
