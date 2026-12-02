// The Live stage garden, after AC's museum garden: brick paths in a cross, four raised beds with little name signs,
// a rose arch at the gate, a white picket fence, iron benches, lamp posts, a cypress pair, and in the middle a fountain
// built around a big gold vintage microphone spraying into a scalloped shell basin.
import * as THREE from 'three';
import {P,canvas,mat,geo,add,box,rnd,woodTex,plasterTex} from './kit.js?v=1202131415';
import * as PL from './plants.js?v=1202131415';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const FONT="'Hanken Grotesk',system-ui,sans-serif";
function sign(p,x,y,z,text,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);box(g,.06,.5,.06,'#8A6448',0,0,0,.01);
 const t=canvas(256,96,(c,w,h)=>{c.fillStyle='#F3E6CC';c.beginPath();c.roundRect(4,4,w-8,h-8,14);c.fill();c.strokeStyle='#8A6448';c.lineWidth=6;c.stroke();c.fillStyle='#5A3A22';c.font=`700 46px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,w/2,h/2+3);});
 add(g,new THREE.BoxGeometry(.7,.26,.05),[mat('#8A6448'),mat('#8A6448'),mat('#8A6448'),mat('#8A6448'),mat('#fff',{map:t}),mat('#fff',{map:t})],0,.6,.03,false);return g;}
function bed(p,x,z,w,d,fill){const g=new THREE.Group();g.position.set(x,0,z);p.add(g);const wd=mat('#fff',{map:woodTex('#A0714F',2,'bed2'),rough:.7});
 [[-1,0],[1,0]].forEach(([k])=>box(g,.14,.32,d+.14,wd,k*w/2,0,0,.03));[[-1],[1]].forEach(([k])=>box(g,w+.14,.32,.14,wd,0,0,k*d/2,.03));
 add(g,new THREE.BoxGeometry(w,.06,d),mat('#6B4A33',{rough:1}),0,.26,0,false);fill(g,w,d);return g;}
export function buildGarden(isl,GX,GZ,y0=.35){const g=new THREE.Group();g.position.set(GX,y0,GZ);isl.add(g);const A={drops:[]};
 // the ground: a soft gravel pad and two brick paths crossing at the fountain
 add(g,new THREE.CylinderGeometry(5.2,5.2,.06,6),mat('#E6D8BE',{rough:1,map:plasterTex('#E6D8BE')}),0,.03,0,false).rotation.y=Math.PI/6;
 const brick=canvas(128,128,(c,w,h)=>{for(let y=0;y<h;y+=16)for(let x=0;x<w;x+=32){c.fillStyle=['#B4583F','#A8503B','#BE6448','#AD5A42'][((x+y)/16)%4];c.fillRect(x+((y/16)%2?16:0)+1,y+1,30,14);}c.fillStyle='rgba(0,0,0,0)';});
 [[0,0,1.3,9.6],[0,0,9.6,1.3]].forEach(([x,z,w,d])=>{const t=brick.clone();t.needsUpdate=true;t.repeat.set(w/1.2,d/1.2);add(g,new THREE.BoxGeometry(w,.05,d),mat('#fff',{map:t,rough:.85}),x,.07,z,false);});
 // four raised beds, each its own flower, each with a name sign
 const beds=[[-2.6,-2.6,'Tulips',(b,w,d)=>{for(let i=0;i<5;i++)for(let k=0;k<4;k++)PL.tulip2(b,-w/2+.35+i*(w-.7)/4,.29,-d/2+.35+k*(d-.7)/3,['#F7F3EA','#F2C0C8','#F7F3EA','#E9A0AE'][(i+k)%4],.42);}],
  [2.6,-2.6,'Sunflowers',(b,w,d)=>{for(let i=0;i<3;i++)PL.sunflower(b,-w/2+.5+i*(w-1)/2,.29,-.2,1.5+(i%2)*.25,V(0,.25,1));PL.wheatPatch(b,-w/2+.15,.15,w-.3,d/2-.25,.29,80);}],
  [-2.6,2.6,'Roses',(b,w,d)=>{for(let i=0;i<3;i++)for(let k=0;k<2;k++)PL.roseBush(b,-w/2+.5+i*(w-1)/2,.29,-d/2+.55+k*(d-1.1),1.1,[['#D9707A','#F2D4CF','#B23A4A'],['#F7F3EA','#F2D4CF','#E9A0AE']][(i+k)%2]);}],
  [2.6,2.6,'Poppies',(b,w,d)=>{PL.poppies(b,-.6,-.4,.29,14);PL.poppies(b,.6,.4,.29,14);PL.pumpkin(b,.7,.29,-.55,.8,'#E39A55');}]];
 beds.forEach(([x,z,name,fill])=>{bed(g,x,z,3.0,3.0,fill);sign(g,x+(x<0?1.25:-1.25),.06,z+(z<0?1.62:-1.62),name,z<0?0:Math.PI);});
 // a white picket fence around it, open at the front gate, with a rose arch over the gate
 const pk=mat('#F6F1E7',{rough:.6});const R=5.0;
 for(let i=0;i<48;i++){const a=i/48*Math.PI*2;if(Math.abs(Math.sin(a)-1)<.06||Math.abs(Math.cos(a))>.995&&false)continue;const x=Math.cos(a)*R,z=Math.sin(a)*R;if(z>4.6&&Math.abs(x)<1)continue;
  const pst=new THREE.Group();pst.position.set(x,.06,z);pst.rotation.y=-a;g.add(pst);box(pst,.09,.62,.06,pk,0,0,0,.015);add(pst,geo('pkt',()=>new THREE.ConeGeometry(.065,.12,4)),pk,0,.68,0).rotation.y=Math.PI/4;}
 for(let k=0;k<2;k++){const rail=add(g,new THREE.TorusGeometry(R,.025,4,96),pk,0,.25+k*.25,0,false);rail.rotation.x=Math.PI/2;}
 {const ar=new THREE.Group();ar.position.set(0,.06,R);g.add(ar);const iron=mat('#2E2A2C',{rough:.4,metalness:.5});[-1,1].forEach(k=>box(ar,.07,2.1,.07,iron,k*.8,0,0,.02));
  const arc=add(ar,new THREE.TorusGeometry(.8,.04,6,24,Math.PI),iron,0,2.1,0,false);
  for(let i=0;i<26;i++){const t=i/25;const x=-.8+t*1.6,yy=t<.15?t/.15*2.1:t>.85?(1-t)/.15*2.1:2.1+Math.sin((t-.15)/.7*Math.PI)*.8;const side=t<.5?-1:1;const ax=t<.15?-.8:t>.85?.8:Math.cos(Math.PI*(1-(t-.15)/.7))*.8;const ay=t<.15||t>.85?yy:2.1+Math.sin(Math.PI*(1-(t-.15)/.7))*.8;
   PL.bigBloom(ar,ax+(rnd()-.5)*.12,ay,(rnd()-.5)*.14,i%3?'#E9A0AE':'#F7F3EA',.9,V(rnd()-.5,.4,1));if(i%2)add(ar,geo('arl',()=>{const q=new THREE.SphereGeometry(.12,8,6);q.scale(1,.5,.8);return q;}),mat('#6F9C42'),ax+(rnd()-.5)*.15,ay-.1,(rnd()-.5)*.15);}}
 // iron benches facing the fountain, lamp posts, a cypress pair at the back
 const iron=mat('#2E2A2C',{rough:.45,metalness:.4});
 for(const a of [Math.PI*.25,Math.PI*.75]){const b=new THREE.Group();b.position.set(Math.cos(a)*3.9,.06,-Math.sin(a)*3.9);b.rotation.y=a-Math.PI/2+Math.PI;g.add(b);const wm=mat('#fff',{map:woodTex('#B98A5E',4,'bench'),rough:.7});
  for(let i=0;i<3;i++)box(b,1.5,.06,.15,wm,0,.42,i*.17-.17,.02);for(let i=0;i<2;i++)box(b,1.5,.08,.06,wm,0,.62+i*.2,-.3,.02);[-1,1].forEach(k=>{box(b,.06,.45,.06,iron,k*.68,0,.16,.01);box(b,.06,.95,.06,iron,k*.68,0,-.3,.01);const sc=add(b,new THREE.TorusGeometry(.14,.02,6,16,Math.PI*1.5),iron,k*.72,.55,-.05,false);sc.rotation.y=Math.PI/2;});}
 for(const [x,z] of [[-4.2,-4.2],[4.2,-4.2]]){PL.cypress2(g,x,.06,z,3.8);}
 for(const [x,z] of [[-1.2,4.2],[1.2,4.2]]){const l=new THREE.Group();l.position.set(x,.06,z);g.add(l);add(l,geo('glp',()=>new THREE.CylinderGeometry(.05,.07,2.2,10)),iron,0,1.1,0);box(l,.3,.38,.3,iron,0,2.2,0,.03);add(l,new THREE.BoxGeometry(.22,.3,.32),new THREE.MeshBasicMaterial({color:new THREE.Color(1.9,1.6,1.1)}),0,2.39,0,false);add(l,geo('glc',()=>new THREE.ConeGeometry(.26,.2,4)),iron,0,2.68,0).rotation.y=Math.PI/4;}
 // THE FOUNTAIN: a scalloped shell basin, a fluted pedestal, and a big gold vintage microphone on a stand
 const scal=geo('shellBasin',()=>{const q=new THREE.CylinderGeometry(1.7,1.55,.55,96,1);const ps=q.attributes.position;const t=V();for(let i=0;i<ps.count;i++){t.fromBufferAttribute(ps,i);const a=Math.atan2(t.z,t.x);const r=Math.hypot(t.x,t.z);if(r>.5){const k=1+.07*Math.cos(a*12);ps.setX(i,t.x*k);ps.setZ(i,t.z*k);}}q.computeVertexNormals();return q;});
 add(g,scal,mat('#F3E9D8',{rough:.5}),0,.34,0);for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const rib=add(g,geo('srib',()=>{const q=new THREE.CylinderGeometry(.05,.05,.5,8);return q;}),mat('#E6D8C1',{rough:.5}),Math.cos(a)*1.78,.36,Math.sin(a)*1.78);}
 add(g,new THREE.CylinderGeometry(1.52,1.52,.04,48),new THREE.MeshPhysicalMaterial({color:'#9ED3DB',roughness:.05,metalness:.1,clearcoat:1,transparent:true,opacity:.85}),0,.58,0,false);
 const ped=add(g,geo('fped',()=>{const pts=[[0,0],[.42,0],[.42,.1],[.3,.18],[.24,.6],[.3,.72],[.36,.78],[0,.78]].map(([a,b])=>new THREE.Vector2(a,b));return new THREE.LatheGeometry(pts,24);}),mat('#F3E9D8',{rough:.45}),0,.5,0);
 const gold=new THREE.MeshStandardMaterial({color:'#D9A441',metalness:.85,roughness:.22,envMapIntensity:1.4});const grille=new THREE.MeshStandardMaterial({color:'#7A5A22',metalness:.7,roughness:.45});
 const mic=new THREE.Group();mic.position.set(0,1.28,0);g.add(mic);
 add(mic,geo('mrod',()=>new THREE.CylinderGeometry(.06,.07,1.2,14)),gold,0,.6,0);add(mic,geo('mbase',()=>new THREE.CylinderGeometry(.24,.3,.12,24)),gold,0,.06,0);
 const yoke=add(mic,new THREE.TorusGeometry(.42,.045,10,28,Math.PI),gold,0,1.55,0,false);yoke.rotation.z=Math.PI;
 const head=new THREE.Group();head.position.set(0,1.62,0);head.rotation.x=-.12;mic.add(head);
 add(head,geo('mbody',()=>{const q=new THREE.SphereGeometry(.4,28,20);q.scale(.82,1.25,.62);return q;}),gold,0,0,0);
 for(let i=0;i<9;i++){const yy=-.38+i*.095;const w=Math.sqrt(Math.max(0,1-(yy/.5)**2))*.34;add(head,new THREE.BoxGeometry(w*2,.035,.03),grille,0,yy,.25,false);add(head,new THREE.BoxGeometry(w*2,.035,.03),grille,0,yy,-.25,false);}
 add(head,new THREE.TorusGeometry(.33,.04,8,32),gold,0,0,0,false).scale.set(1,1.5,1);add(head,new THREE.BoxGeometry(.7,.09,.5),gold,0,0,0,false);
 const badge=canvas(128,64,(c,w,h)=>{c.fillStyle='#262119';c.beginPath();c.roundRect(0,0,w,h,12);c.fill();c.fillStyle='#F2D28A';c.font=`800 34px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('LIVE',w/2,h/2+2);});add(head,new THREE.PlaneGeometry(.3,.15),new THREE.MeshBasicMaterial({map:badge}),0,0,.27,false);
 // water: drops arcing out of the grille both ways into the basin, plus a ring of splashes
 const dm=new THREE.MeshBasicMaterial({color:new THREE.Color(1.3,1.55,1.7),transparent:true,opacity:.75});
 for(let s of [-1,1])for(let i=0;i<14;i++){const d=add(g,geo('wdrop',()=>new THREE.SphereGeometry(.045,8,6)),dm,0,0,0,false);A.drops.push({d,s,o:i/14,lane:(i%3)-1});}
 A.splash=[];for(let i=0;i<10;i++){const r=add(g,new THREE.TorusGeometry(.12,.012,4,20),new THREE.MeshBasicMaterial({color:'#E8F6F8',transparent:true,opacity:.6}),0,.6,0,false);r.rotation.x=Math.PI/2;A.splash.push({r,o:i/10});}
 A.headY=1.28+1.62+.35;A.g=g;return A;}
export function stepGarden(A,t){if(!A)return;A.drops.forEach(o=>{const k=(t*.55+o.o)%1;const x=o.s*(.25+k*1.05),y=A.headY+.05+k*.55-k*k*3.2+(o.lane*.05),z=o.lane*.14*k;o.d.position.set(x,y,z);});
 A.splash.forEach((o,i)=>{const k=(t*.7+o.o)%1;const side=i%2?1:-1;o.r.position.set(side*1.28+(i%3-1)*.1,.61,((i%5)-2)*.1);o.r.scale.setScalar(.4+k*1.6);o.r.material.opacity=.6*(1-k);});}
