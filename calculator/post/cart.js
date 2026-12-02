// A vintage coffee cart for the Live stage queue: rounded body, a propped serving hatch with a scalloped awning,
// an espresso machine and a barista inside, a cup sign on the roof, string lights, a menu, a chalk sign, bistro tables.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {P,canvas,woodTex,mat,geo,add,box,blob} from './kit.js?v=1202091943';
const FONT="'Hanken Grotesk',system-ui,sans-serif";
export function buildCart(isl,x,z,ry){const g=new THREE.Group();g.position.set(x,.35,z);g.rotation.y=ry;isl.add(g);const C={g,lights:[]};
 const creamM=mat('#F4ECDD',{rough:.45}),roseM=mat('#D98F86',{rough:.5}),chrome=mat('#DCDFE3',{rough:.18,metalness:.85}),ink=mat('#262119',{rough:.5});
 // body: a rounded capsule, rose below a chrome belt, cream above
 const body=new THREE.Group();body.position.y=.55;g.add(body);
 add(body,new RoundedBoxGeometry(4.0,1.0,1.9,6,.38),roseM,0,.5,0);add(body,new RoundedBoxGeometry(4.0,1.45,.98,6,.4),creamM,0,1.42,-.46);// the back half; the front is a frame around a real opening
 add(body,new RoundedBoxGeometry(.62,1.45,.98,4,.3),creamM,-1.69,1.42,.46);add(body,new RoundedBoxGeometry(1.06,1.45,.98,4,.3),creamM,1.47,1.42,.46);
 box(body,2.42,.3,.94,creamM,-.2,1.85,.47,.05);box(body,2.42,.1,.94,creamM,-.2,.98,.47,.02);
 add(body,new THREE.PlaneGeometry(2.4,.9),mat('#5A4436',{rough:.9}),-.2,1.5,.03,false);box(body,2.4,.04,.9,mat('#fff',{map:woodTex('#A87750',3,'cfloor')}),-.2,1.05,.48,.01);
 add(body,new THREE.BoxGeometry(4.02,.07,1.92),chrome,0,1.0,0,false);add(body,new RoundedBoxGeometry(3.7,.12,1.7,4,.05),creamM,0,2.2,0);
 // the windscreen and a round headlight at the front end
 const ws=add(body,new RoundedBoxGeometry(.06,.75,1.5,4,.03),new THREE.MeshPhysicalMaterial({color:'#CFE3EA',roughness:.05,metalness:.2,transparent:true,opacity:.75}),2.0,1.55,0,false);ws.rotation.z=-.22;
 [-.6,.6].forEach(zz=>{add(body,geo('hl',()=>new THREE.CylinderGeometry(.14,.14,.08,20)),chrome,2.0,.62,zz,false).rotation.z=Math.PI/2;add(body,geo('hlg',()=>new THREE.CircleGeometry(.1,20)),new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,1.7,1.4)}),2.05,.62,zz,false).rotation.y=Math.PI/2;});
 add(body,new RoundedBoxGeometry(.14,.16,1.9,3,.05),chrome,2.02,.18,0,false);add(body,new RoundedBoxGeometry(.14,.16,1.9,3,.05),chrome,-2.02,.18,0,false);
 // wheels with white walls and hubcaps
 [-1.25,1.25].forEach(xx=>[-.86,.86].forEach(zz=>{const w=new THREE.Group();w.position.set(xx,.32,zz);g.add(w);const t=add(w,geo('tyre',()=>new THREE.TorusGeometry(.24,.11,12,24)),ink,0,0,0);add(w,geo('ww',()=>new THREE.TorusGeometry(.2,.035,8,24)),mat('#F7F3EA'),0,0,zz>0?.07:-.07,false);add(w,geo('hub',()=>new THREE.SphereGeometry(.12,16,10,0,Math.PI*2,0,Math.PI/2)),chrome,0,0,zz>0?.06:-.06,false).rotation.x=zz>0?Math.PI/2:-Math.PI/2;}));
 // the serving hatch on the +z side: a dark opening, the counter shelf, the propped lid, a scalloped awning
 const hz=.96;
 box(body,2.4,.06,.06,chrome,-.2,1.06,hz,.02);box(body,2.6,.07,.42,mat('#fff',{map:woodTex('#A87750',3,'cshelf'),rough:.5}),-.2,1.07,hz+.16,.02);
 const lid=new THREE.Group();lid.position.set(-.2,2.03,hz);lid.rotation.x=-1.15;body.add(lid);add(lid,new RoundedBoxGeometry(2.5,.06,1.0,3,.03),creamM,0,0,.5);
 [-1.1,.7].forEach(xx=>{const s=add(body,geo('strut',()=>new THREE.CylinderGeometry(.015,.015,.95,6)),chrome,-.2+xx,1.75,hz+.26,false);s.rotation.x=.6;});
 const aw=canvas(512,96,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<12;i++){c.fillStyle=i%2?'#F7F1E4':'#D98F86';c.fillRect(i*w/12,0,w/12+1,56);c.beginPath();c.arc(i*w/12+w/24,56,w/24,0,Math.PI);c.fill();}});
 const awn=add(lid,new THREE.PlaneGeometry(2.5,.42),new THREE.MeshStandardMaterial({map:aw,transparent:true,side:THREE.DoubleSide,roughness:.8,alphaTest:.5}),0,-.04,1.0,false);awn.rotation.x=1.15+Math.PI/2-.2;awn.position.set(0,-.18,1.03);
 // on the shelf: cups, a tip jar, a napkin box, a tiny plant
 for(let i=0;i<4;i++){add(body,geo('cup',()=>new THREE.CylinderGeometry(.05,.04,.13,12)),mat(i%2?'#F7F3EA':'#E7B9AE'),-1.1+i*.13,1.17,hz+.2,false);add(body,geo('lid',()=>new THREE.CylinderGeometry(.052,.052,.025,12)),mat('#3A2D26'),-1.1+i*.13,1.245,hz+.2,false);}
 add(body,geo('jar',()=>new THREE.CylinderGeometry(.08,.08,.2,14)),new THREE.MeshPhysicalMaterial({color:'#E3EEF0',transparent:true,opacity:.5,roughness:.05}),.55,1.2,hz+.2,false);box(body,.2,.12,.12,'#F7F3EA',.85,1.1,hz+.2,.02);
 add(body,geo('pp',()=>new THREE.CylinderGeometry(.06,.05,.1,12)),mat('#C98F2E'),.25,1.15,hz+.22,false);for(let i=0;i<5;i++){const l=add(body,geo('ppl',()=>{const q=new THREE.SphereGeometry(.05,8,6);q.scale(1,.4,2);return q;}),mat('#7F9A62'),.25+Math.cos(i*1.3)*.04,1.25+i*.012,hz+.22+Math.sin(i*1.3)*.04,false);l.rotation.set(.5,i,0);}
 // inside: the espresso machine with two group heads, a grinder, the back menu board
 const em=new THREE.Group();em.position.set(-.75,1.08,.32);body.add(em);add(em,new RoundedBoxGeometry(.9,.5,.45,3,.04),chrome,0,.25,0);add(em,new RoundedBoxGeometry(.9,.1,.45,3,.03),roseM,0,.52,0);
 [-.2,.2].forEach(xx=>{add(em,geo('gh',()=>new THREE.CylinderGeometry(.06,.05,.1,12)),ink,xx,.14,.25,false);box(em,.04,.03,.18,ink,xx,.08,.33,.01);});for(let i=0;i<3;i++)add(em,geo('ecup',()=>new THREE.CylinderGeometry(.045,.035,.07,12)),mat('#F7F3EA'),-.25+i*.25,.6,0,false);
 add(body,geo('grind',()=>new THREE.ConeGeometry(.12,.3,16)),new THREE.MeshPhysicalMaterial({color:'#5A3A22',transparent:true,opacity:.8,roughness:.1}),.82,1.55,.3,false).rotation.x=Math.PI;box(body,.22,.32,.22,ink,.82,1.08,.3,.03);
 const mb=canvas(512,256,(c,w,h)=>{c.fillStyle='#2E2A26';c.fillRect(0,0,w,h);c.strokeStyle='#C98F2E';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#F7F1E4';c.font="700 40px Caveat,cursive";c.textAlign='center';c.fillText('Menu',w/2,58);c.font="600 30px Caveat,cursive";['Flat white','Oat latte','Chai','Mocha'].forEach((t,i)=>c.fillText(t,w/2,104+i*38));});
 add(body,new THREE.PlaneGeometry(1.0,.5),mat('#fff',{map:mb}),-.2,1.58,.05,false);
 const il=new THREE.PointLight('#FFE0B0',1.6,3.5,1.6);il.position.set(-.2,1.95,.4);body.add(il);
 // side menu on the cart's back end, and the cart name above the hatch
 const nm=canvas(512,96,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#3A2D26';c.font="700 66px Caveat,cursive";c.textAlign='center';c.textBaseline='middle';c.fillText('Intermission Coffee',w/2,h/2+4);});
 add(body,new THREE.PlaneGeometry(2.3,.42),new THREE.MeshStandardMaterial({map:nm,transparent:true,roughness:.6}),-.2,2.38,hz+.02,false);
 // the giant cup on the roof
 const cup=new THREE.Group();cup.position.set(.9,2.32,0);body.add(cup);add(cup,geo('bcup',()=>new THREE.CylinderGeometry(.42,.3,.95,24)),mat('#F7F3EA',{rough:.5}),0,.47,0);add(cup,geo('bslv',()=>new THREE.CylinderGeometry(.4,.35,.3,24)),roseM,0,.45,0);
 add(cup,geo('blid',()=>new THREE.CylinderGeometry(.45,.44,.1,24)),mat('#3A2D26'),0,1.0,0);add(cup,geo('blid2',()=>new THREE.CylinderGeometry(.34,.42,.12,24)),mat('#3A2D26'),0,1.1,0);
 for(let i=0;i<3;i++){const s=add(cup,geo('steam',()=>new THREE.TorusGeometry(.12,.035,8,16,Math.PI*1.4)),new THREE.MeshStandardMaterial({color:'#FFFFFF',transparent:true,opacity:.7}),-.12+i*.12,1.4+i*.2,0,false);s.rotation.z=i;C.steam=(C.steam||[]).concat(s);}
 // string lights from the roof to a pole by the tables
 const pole=new THREE.Group();pole.position.set(-1.2,0,3.6);g.add(pole);add(pole,geo('spole',()=>new THREE.CylinderGeometry(.05,.06,3.2,8)),ink,0,1.6,0);
 const a=new THREE.Vector3(-1.6,2.95,.5),b=new THREE.Vector3(-1.2,3.2,3.6),c2=new THREE.Vector3(1.6,2.95,.5);
 for(const [p0,p1] of [[a,b],[c2,b]]){for(let i=0;i<=10;i++){const t=i/10;const p=p0.clone().lerp(p1,t);p.y-=Math.sin(t*Math.PI)*.35;add(g,geo('sl',()=>new THREE.SphereGeometry(.055,10,8)),new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.75,1.2)}),p.x,p.y,p.z,false);}
  const pts=[];for(let i=0;i<=16;i++){const t=i/16;const p=p0.clone().lerp(p1,t);p.y-=Math.sin(t*Math.PI)*.35+.05;pts.push(p);}const tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.008,4);add(g,tube,ink,0,0,0,false);}
 // a chalk A-frame sign and two bistro tables with stools
 const ch=canvas(256,320,(c,w,h)=>{c.fillStyle='#2E2A26';c.fillRect(0,0,w,h);c.strokeStyle='#C9A86A';c.lineWidth=8;c.strokeRect(6,6,w-12,h-12);c.fillStyle='#F7F1E4';c.textAlign='center';c.font="700 46px Caveat,cursive";c.fillText('Coffee',w/2,74);c.fillText('& tea',w/2,122);c.font="600 32px Caveat,cursive";c.fillStyle='#E7B9AE';c.fillText('between',w/2,190);c.fillText('the sessions',w/2,226);c.fillStyle='#F7F1E4';c.beginPath();c.arc(w/2,272,16,0,7);c.stroke();});
 const af=new THREE.Group();af.position.set(2.7,0,1.8);af.rotation.y=-.5;g.add(af);[-1,1].forEach(k=>{const p=new THREE.Group();p.rotation.x=k*.2;af.add(p);box(p,.66,.92,.04,mat('#fff',{map:woodTex('#8A6448',2,'af'),rough:.6}),0,0,k*.0,.01);add(p,new THREE.PlaneGeometry(.56,.76),mat('#fff',{map:ch}),0,.46,k*.025,false).rotation.y=k>0?0:Math.PI;});
 for(const [tx,tz] of [[-2.4,2.6],[.2,3.4]]){const t=new THREE.Group();t.position.set(tx,0,tz);g.add(t);add(t,geo('btop',()=>new THREE.CylinderGeometry(.42,.42,.05,24)),mat('#F7F3EA',{rough:.3}),0,.95,0);add(t,geo('bleg',()=>new THREE.CylinderGeometry(.035,.035,.95,8)),ink,0,.47,0);add(t,geo('bbase',()=>new THREE.CylinderGeometry(.24,.26,.04,20)),ink,0,.02,0);
  add(t,geo('cup',()=>null),mat('#F7F3EA'),.12,1.04,.05,false);
  [[-.7,.4],[.7,-.3]].forEach(([sx,sz])=>{add(t,geo('stoolT',()=>new THREE.CylinderGeometry(.19,.17,.06,18)),roseM,sx,.68,sz);add(t,geo('stoolL2',()=>new THREE.CylinderGeometry(.03,.03,.66,8)),ink,sx,.33,sz);});}
 blob(isl,6.4,4.0,x+Math.sin(ry)*1.2,.37,z+Math.cos(ry)*1.2);
 {const bv=new THREE.Vector3(.3,0,.55).applyAxisAngle(new THREE.Vector3(0,1,0),ry);C.barista={x:x+bv.x,z:z+bv.z,ry};}
 C.sitters=[[-2.4,2.6],[.2,3.4]].map(([tx,tz])=>{const wv=new THREE.Vector3(tx,0,tz);wv.applyAxisAngle(new THREE.Vector3(0,1,0),ry);return {x:x+wv.x,z:z+wv.z};});
 return C;}
