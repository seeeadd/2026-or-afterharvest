// The Content studio, extended: two floors and a roof terrace, one room per department, open at the front like a dollhouse.
// Interiors follow Thea's references: the curtain-and-boucle podcast set and the arched-niche solo set (filming), a warm
// kitchen lounge, an industrial tech lab, a white slides room with arched lit shelves and marble desks, an email loft with
// ducts, orange pendants and corkboards, and a glass strategy room. Everything is in B-local units (1 = about 0.6 m).
import * as THREE from 'three';
import {P,rnd,canvas,woodTex,printTex,wallpaperTex,rugTex,plasterTex,mat,crystalMat,geo,rbox,add,box,blob,leafTree} from './kit.js?v=1203014705';

export const W=30,D=11,F=4.2,BACK=-D/2;
const FONT="'Hanken Grotesk',system-ui,sans-serif";
export const ROOMS={
 film:{name:'Filming studio',floor:0,x0:-15,x1:-4.5,blurb:'Your intro video, promo clips and the live set.'},
 lounge:{name:'Lounge and kitchen',floor:0,x0:-4.5,x1:4,blurb:'Coffee, quick check-ins, the stairs up.'},
 tech:{name:'Pages and tech lab',floor:0,x0:4,x1:15,blurb:'Your sign-up page, checkout and every link, tested.'},
 slides:{name:'Slides department',floor:1,x0:-15,x1:-4.5,blurb:'Your three days of slides, built from your outline.'},
 email:{name:'Email department',floor:1,x0:-4.5,x1:5,blurb:'Every invite, reminder and cart email, in your voice.'},
 strategy:{name:'Strategy room',floor:1,x0:5,x1:15,blurb:'The plan, the offer and the price options.'}};

/* ---------- textures ---------- */
const T={};
function tx(){if(T.ok)return T;T.ok=1;
 T.herring=canvas(512,512,(c,w,h)=>{c.fillStyle='#B78B62';c.fillRect(0,0,w,h);const L=64,TT=16;for(let y=-L;y<h+L;y+=TT*2)for(let x=-L;x<w+L;x+=L)[0,1].forEach(k=>{c.save();c.translate(x+(k?TT:0),y);c.rotate(k?Math.PI/4:-Math.PI/4);const col=new THREE.Color('#BD9068').offsetHSL(0,(rnd()-.5)*.06,(rnd()-.5)*.08);c.fillStyle='#'+col.getHexString();c.fillRect(0,0,L*.7,TT*.9);c.fillStyle='rgba(70,40,20,.35)';c.fillRect(0,TT*.9,L*.7,1.5);c.restore();});},{rep:[2.6,1.4]});
 T.herringDark=canvas(512,512,(c,w,h)=>{c.fillStyle='#6E4A33';c.fillRect(0,0,w,h);const L=64,TT=16;for(let y=-L;y<h+L;y+=TT*2)for(let x=-L;x<w+L;x+=L)[0,1].forEach(k=>{c.save();c.translate(x+(k?TT:0),y);c.rotate(k?Math.PI/4:-Math.PI/4);const col=new THREE.Color('#7A5238').offsetHSL(0,(rnd()-.5)*.05,(rnd()-.5)*.07);c.fillStyle='#'+col.getHexString();c.fillRect(0,0,L*.7,TT*.9);c.fillStyle='rgba(30,15,5,.4)';c.fillRect(0,TT*.9,L*.7,1.5);c.restore();});},{rep:[2.6,1.4]});
 T.terrazzo=canvas(512,512,(c,w,h)=>{c.fillStyle='#EDE6DA';c.fillRect(0,0,w,h);const cs=['#C9B9A2','#D9A091','#B6AFC4','#A9B48A','#F7F3EC','#C98F2E'];for(let i=0;i<900;i++){c.fillStyle=cs[i%6];c.globalAlpha=.7;c.beginPath();const x=rnd()*w,y=rnd()*h,r=1.5+rnd()*4;c.moveTo(x+r,y);for(let a=1;a<6;a++)c.lineTo(x+Math.cos(a*1.2)*r*(.6+rnd()*.6),y+Math.sin(a*1.2)*r*(.6+rnd()*.6));c.fill();}c.globalAlpha=1;},{rep:[2,1.4]});
 T.concrete=canvas(512,512,(c,w,h)=>{c.fillStyle='#CFCAC2';c.fillRect(0,0,w,h);for(let i=0;i<60;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'90,80,70'},.05)`;c.beginPath();c.arc(rnd()*w,rnd()*h,20+rnd()*60,0,7);c.fill();}for(let i=0;i<5000;i++){c.fillStyle='rgba(60,50,40,.06)';c.fillRect(rnd()*w,rnd()*h,1.5,1.5);}c.strokeStyle='rgba(80,70,60,.18)';c.lineWidth=2;c.strokeRect(0,0,w,h);},{rep:[3,1.5]});
 T.oak=woodTex('#D2AE84',10,'oak');T.oak.repeat.set(2.4,2);
 T.carpet=canvas(256,256,(c,w,h)=>{c.fillStyle='#E4D9C6';c.fillRect(0,0,w,h);for(let i=0;i<6000;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'120,100,80'},.07)`;c.fillRect(rnd()*w,rnd()*h,2,2);}},{rep:[4,3]});
 T.boucle=canvas(256,256,(c,w,h)=>{c.fillStyle='#F3EDE3';c.fillRect(0,0,w,h);for(let i=0;i<3500;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'170,150,125'},.35)`;c.beginPath();c.arc(rnd()*w,rnd()*h,1.2+rnd()*1.8,0,7);c.fill();}},{rep:[2,2]});
 T.marble=canvas(512,512,(c,w,h)=>{c.fillStyle='#F4F2EE';c.fillRect(0,0,w,h);c.strokeStyle='rgba(150,140,135,.35)';for(let i=0;i<16;i++){c.lineWidth=.8+rnd()*2.5;c.beginPath();let x=rnd()*w,y=rnd()*h;c.moveTo(x,y);for(let k=0;k<9;k++){x+=(rnd()-.4)*80;y+=(rnd()-.5)*60;c.lineTo(x,y);}c.stroke();}});
 T.marbleBlack=canvas(512,512,(c,w,h)=>{c.fillStyle='#26232A';c.fillRect(0,0,w,h);c.strokeStyle='rgba(235,230,240,.35)';for(let i=0;i<14;i++){c.lineWidth=1+rnd()*3;c.beginPath();let x=rnd()*w,y=rnd()*h;c.moveTo(x,y);for(let k=0;k<8;k++){x+=(rnd()-.4)*90;y+=(rnd()-.5)*70;c.lineTo(x,y);}c.stroke();}});
 T.tiles=canvas(256,256,(c,w,h)=>{c.fillStyle='#FBF8F2';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=(y/32%2)*32;x<w;x+=64){c.fillStyle=new THREE.Color('#F4EEE3').offsetHSL(0,0,(rnd()-.5)*.03).getStyle();c.fillRect(x+1,y+1,62,30);}c.fillStyle='#E4DCCD';for(let y=0;y<h;y+=32)c.fillRect(0,y,w,2);},{rep:[3,1]});
 T.brick=canvas(512,256,(c,w,h)=>{c.fillStyle='#F2EEE8';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=24)for(let x=(y/24%2)*32;x<w;x+=64){c.fillStyle=new THREE.Color('#F6F3EE').offsetHSL(0,0,(rnd()-.5)*.04).getStyle();c.fillRect(x+2,y+2,60,20);}},{rep:[3,2]});
 T.pinkFoam=canvas(256,256,(c,w,h)=>{for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){const v=(x/32+y/32)%2;for(let i=0;i<8;i++){c.fillStyle=i%2?'#B9566A':'#D97B8C';if(v)c.fillRect(x,y+i*4,32,4);else c.fillRect(x+i*4,y,4,32);}}},{rep:[4,3]});
 T.pegboard=canvas(256,256,(c,w,h)=>{c.fillStyle='#D8CFC2';c.fillRect(0,0,w,h);c.fillStyle='#A99D8C';for(let y=8;y<h;y+=16)for(let x=8;x<w;x+=16){c.beginPath();c.arc(x,y,2.2,0,7);c.fill();}},{rep:[3,2]});
 T.persian=canvas(512,512,(c,w,h)=>{c.fillStyle='#A9453A';c.fillRect(0,0,w,h);c.strokeStyle='#E8C99A';c.lineWidth=14;c.strokeRect(20,20,w-40,h-40);c.strokeStyle='#3E5A78';c.lineWidth=8;c.strokeRect(44,44,w-88,h-88);
  c.fillStyle='#3E5A78';c.beginPath();c.moveTo(w/2,90);c.lineTo(w-130,h/2);c.lineTo(w/2,h-90);c.lineTo(130,h/2);c.closePath();c.fill();c.fillStyle='#E8C99A';c.beginPath();c.moveTo(w/2,170);c.lineTo(w-210,h/2);c.lineTo(w/2,h-170);c.lineTo(210,h/2);c.closePath();c.fill();
  c.fillStyle='#A9453A';c.beginPath();c.arc(w/2,h/2,40,0,7);c.fill();for(let i=0;i<5000;i++){c.fillStyle='rgba(0,0,0,.05)';c.fillRect(rnd()*w,rnd()*h,2,2);}});
 T.shag=canvas(256,256,(c,w,h)=>{c.fillStyle='#D9707C';c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.strokeStyle=rnd()<.5?'#E58A95':'#C4606C';c.lineWidth=2;c.beginPath();const x=rnd()*w,y=rnd()*h;c.moveTo(x,y);c.lineTo(x+(rnd()-.5)*8,y+(rnd()-.5)*8);c.stroke();}});
 T.swirl=canvas(512,512,(c,w,h)=>{c.fillStyle='#E7E2DA';c.fillRect(0,0,w,h);c.strokeStyle='#CFC8BD';c.lineWidth=7;for(let i=0;i<14;i++){c.beginPath();c.ellipse(w*.45,h*.5,20+i*17,14+i*13,.4,0,7);c.stroke();}});
 T.jute=canvas(256,256,(c,w,h)=>{c.fillStyle='#CDB28A';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=6)for(let x=0;x<w;x+=6){c.fillStyle=`rgba(${(x+y)%12?'120,90,55':'235,215,180'},.25)`;c.fillRect(x,y,4,5);}},{rep:[2,1]});
 T.wallpaperSage=wallpaperTex('#E4E7D6','#8A9068','sprig');
 T.wallpaperStripe=wallpaperTex('#F2E9DA','#E6D6BE','stripe');
 return T;}

/* ---------- small builders ---------- */
const BLACK='#211E1B',WHITE='#F7F5F1';
function screenMat(draw,w=320,h=200){const t=canvas(w,h,draw,{rep:[1,1]});t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;return new THREE.MeshStandardMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.55,roughness:.3});}
export function monitor(p,x,y,z,ry,draw,{w=1.3,h=.8,frame='#E9E6E1',stand=true,curve=false}={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
 box(g,w+.08,h+.08,.06,frame,0,stand?.34:0,0,.03);add(g,new THREE.PlaneGeometry(w,h),screenMat(draw),0,(stand?.34:0)+(h+.08)/2,.035,false);
 if(stand){box(g,.1,.34,.08,frame,0,0,-.06,.02);box(g,.42,.02,.26,frame,0,0,-.06,.01);}return g;}
const SCR={
 slide:(c,w,h)=>{c.fillStyle='#EBECF0';c.fillRect(0,0,w,h);c.fillStyle='#7D2AE8';c.fillRect(0,0,w,18);c.fillStyle='#2A2B33';c.fillRect(0,18,34,h);c.fillStyle='#fff';c.fillRect(54,34,w-80,(w-80)*9/16);c.fillStyle=P.yolk;c.fillRect(64,46,60,8);c.fillStyle=P.ink;c.font=`800 22px ${FONT}`;c.fillText('Day 1',64,80);c.fillStyle='#CBC7BC';c.fillRect(64,92,110,6);c.fillRect(64,104,90,6);c.fillStyle=P.dusk;c.fillRect(196,44,60,90);c.fillStyle='#D9DCE3';for(let i=0;i<5;i++)c.fillRect(54+i*46,h-28,40,22);},
 mail:(c,w,h)=>{c.fillStyle='#F2F4F7';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,20);c.fillStyle='#155EEF';c.fillRect(w-46,5,38,11);c.fillStyle='#EAF0F6';c.fillRect(70,26,w-80,h-30);c.fillStyle='#fff';c.fillRect(100,34,w-140,h-40);c.fillStyle=P.ink;c.font=`800 13px ${FONT}`;c.fillText('Come and learn how to',112,58);c.fillStyle='#D0D5DD';for(let i=0;i<4;i++)c.fillRect(112,70+i*10,w-180-(i%2)*30,5);c.fillStyle=P.ink;c.fillRect(112,118,70,16);c.fillStyle='#fff';c.fillRect(6,26,58,h-32);c.strokeStyle='#D0D5DD';for(let i=0;i<4;i++)for(let k=0;k<2;k++)c.strokeRect(10+k*27,32+i*28,23,23);},
 web:(c,w,h)=>{c.fillStyle='#F9F9F7';c.fillRect(0,0,w,h);c.fillStyle='#E9E4DB';c.fillRect(0,0,w,16);c.fillStyle=P.ink;c.font=`600 24px Georgia,serif`;c.fillText('Land your',20,60);c.fillText('first clients',20,88);c.fillStyle='#fff';c.strokeStyle='#DDD5C7';c.fillRect(20,104,130,18);c.strokeRect(20,104,130,18);c.fillStyle=P.sage;c.fillRect(20,128,130,18);c.fillStyle='#EAC3A2';c.beginPath();c.arc(w-70,80,26,0,7);c.fill();c.fillStyle='#8A9068';c.beginPath();c.arc(w-70,150,44,Math.PI,0);c.fill();},
 checkout:(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#F6F8FA';c.fillRect(0,0,w/2,h);c.fillStyle='#30313D';c.beginPath();c.arc(22,22,9,0,7);c.fill();c.font=`600 11px ${FONT}`;c.fillStyle='#6A7383';c.fillText('Your course',16,52);c.fillStyle='#30313D';c.font=`800 24px ${FONT}`;c.fillText('$ ___',16,80);c.fillStyle='#000';c.fillRect(w/2+14,20,w/2-28,20);c.strokeStyle='#E3E8EE';for(let i=0;i<4;i++)c.strokeRect(w/2+14,52+i*26,w/2-28,20);c.fillStyle='#635BFF';c.fillRect(w/2+14,h-34,w/2-28,22);},
 code:(c,w,h)=>{c.fillStyle='#1F1D24';c.fillRect(0,0,w,h);const cs=['#C77E82','#E2C48A','#8A9068','#B6AFC4','#F7F3EA'];for(let i=0;i<14;i++){let x=14+(i%4)*14;for(let k=0;k<3;k++){const ww=20+((i*7+k*13)%60);c.fillStyle=cs[(i+k)%5];c.fillRect(x,12+i*13,ww,6);x+=ww+8;}}},
 plan:(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#E7C7B6';c.fillRect(0,0,w,34);c.fillStyle='#37352F';c.font=`800 20px ${FONT}`;c.fillText('Launch plan',20,62);c.strokeStyle='#E9E9E7';[0,1,2].forEach(i=>{c.fillStyle='#FBF7F3';c.fillRect(20+i*92,76,84,46);c.strokeRect(20+i*92,76,84,46);c.fillStyle=P.rust;c.font=`700 11px ${FONT}`;c.fillText('Day '+(i+1),28+i*92,94);});c.fillStyle='#FBF7F3';c.fillRect(20,130,268,26);},
 chart:(c,w,h)=>{c.fillStyle='#F7F4EE';c.fillRect(0,0,w,h);c.fillStyle=P.ink;c.font=`700 14px ${FONT}`;c.fillText('Price options',16,26);[P.sage,P.yolk,P.plum].forEach((col,i)=>{c.fillStyle='#fff';c.fillRect(16+i*100,44,90,120);c.fillStyle=col;c.fillRect(16+i*100,44,90,6);c.strokeStyle='#D8CFBF';c.setLineDash([4,3]);c.strokeRect(26+i*100,70,70,22);c.setLineDash([]);});},
 call:(c,w,h)=>{c.fillStyle='#1E1D22';c.fillRect(0,0,w,h);const tiles=[['#D9C4AE','Pip'],['#C9D3DC','Guest'],['#E6D7F2','Lotte'],['#E9E0CF','You']];tiles.forEach(([bg,n],i)=>{const x=10+(i%2)*(w/2-5),y=10+Math.floor(i/2)*(h/2-8);c.fillStyle=bg;c.fillRect(x,y,w/2-15,h/2-18);c.fillStyle=n==='Guest'?'#8C8273':'#EAC3A2';c.beginPath();c.arc(x+(w/2-15)/2,y+(h/2-18)*.42,16,0,7);c.fill();c.fillStyle=n==='Guest'?'#58513F':'#6E6079';c.beginPath();c.arc(x+(w/2-15)/2,y+(h/2-18)+6,30,Math.PI,0);c.fill();c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x+6,y+(h/2-18)-18,46,14);c.fillStyle='#fff';c.font=`700 10px ${FONT}`;c.fillText(n,x+10,y+(h/2-18)-7);});c.fillStyle='#2A2930';c.fillRect(0,h-16,w,16);c.fillStyle='#E5483A';c.beginPath();c.arc(w/2,h-8,5,0,7);c.fill();},
 notes:(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.fillStyle='#37352F';c.font=`800 16px ${FONT}`;c.fillText('Buyer research',16,30);c.fillStyle='#E9E9E7';for(let i=0;i<8;i++)c.fillRect(16,46+i*16,w-40-(i%3)*40,6);c.fillStyle='#FCE9E7';c.fillRect(16,h-46,w-32,32);},
 sheet:(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);c.strokeStyle='#E2E2E2';for(let x=0;x<w;x+=40){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<h;y+=14){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}c.fillStyle='#E7F1EA';c.fillRect(0,0,w,14);c.fillStyle='#8A9068';c.fillRect(120,40,40,100);c.fillStyle=P.yolk;c.fillRect(170,70,40,70);}};
export {SCR};
function chair(p,x,y,z,ry,col,{type='office'}={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry+Math.PI;// ry = the way the sitter faces, like a person's ry
 p.add(g);
 if(type==='office'){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const l=box(g,.05,.035,.36,'#BFC3C7',Math.sin(a)*.17,.05,Math.cos(a)*.17,.015);l.rotation.y=a;add(g,geo('wheel',()=>new THREE.SphereGeometry(.035,8,6)),mat(BLACK),Math.sin(a)*.34,.04,Math.cos(a)*.34,false);}
  add(g,geo('gasl',()=>new THREE.CylinderGeometry(.035,.035,.38,8)),mat('#BFC3C7',{rough:.3}),0,.27,0);box(g,.56,.1,.52,BLACK,0,.44,0,.05);box(g,.54,.66,.06,mat(col,{map:printTex('weave',col,'#000',8),bump:.3}),0,.56,.26,.05);}
 else if(type==='velvet'){[-1,1].forEach(a=>[-1,1].forEach(b=>{box(g,.04,.42,.04,BLACK,a*.2,0,b*.2,.01);add(g,geo('gtip',()=>new THREE.CylinderGeometry(.022,.022,.06,8)),mat('#C9A86A',{rough:.3,metalness:.6}),a*.2,.03,b*.2,false);}));
  add(g,geo('velvSeat',()=>new RoundedBoxGeometry(.52,.14,.5,3,.06)),mat(col,{rough:.95}),0,.48,0);const bk=add(g,geo('velvBack',()=>{const s=new THREE.Shape();s.absarc(0,.18,.26,0,Math.PI);s.lineTo(-.26,-.1);s.lineTo(.26,-.1);return new THREE.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:3});}),mat(col,{rough:.95}),0,.62,.2);bk.rotation.x=-.08;}
 else if(type==='boucle'){[-1,1].forEach(a=>[-1,1].forEach(b=>box(g,.03,.44,.03,'#C9CCD0',a*.2,0,b*.2,.01)));box(g,.5,.12,.48,mat('#fff',{map:tx().boucle,bump:.5,rough:1}),0,.44,0,.05);box(g,.5,.4,.08,mat('#fff',{map:tx().boucle,bump:.5,rough:1}),0,.56,.22,.04);}
 else if(type==='stool'){add(g,geo('stoolL',()=>new THREE.CylinderGeometry(.03,.03,.82,8)),mat(BLACK),0,.41,0);add(g,geo('stoolS',()=>new THREE.CylinderGeometry(.2,.18,.08,20)),mat('#C9A16B',{map:woodTex('#C9A16B',3,'stool')}),0,.86,0);add(g,geo('stoolR',()=>new THREE.TorusGeometry(.16,.015,6,20)),mat(BLACK),0,.32,0).rotation.x=Math.PI/2;add(g,geo('stoolB',()=>new THREE.CylinderGeometry(.18,.2,.03,20)),mat(BLACK),0,.015,0);}
 return g;}
function plantPot(p,x,y,z,h=2.2,cols,pot='#EDE7DD'){add(p,new THREE.CylinderGeometry(.32*h/2.2,.24*h/2.2,.5*h/2.2,24),mat(pot,{rough:.6}),x,y+.25*h/2.2,z);const t=leafTree(p,x,z,h,cols);t.position.y=y+.45*h/2.2;return t;}
function smallPlant(p,x,y,z,s=1,col='#7F9A62'){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);add(g,geo('spot',()=>new THREE.CylinderGeometry(.16,.12,.24,16)),mat('#F2EDE4',{rough:.6}),0,.12,0);
 for(let i=0;i<9;i++){const l=add(g,geo('sleaf',()=>{const g2=new THREE.SphereGeometry(.12,8,6);g2.scale(1,.35,1.9);return g2;}),mat(i%2?col:new THREE.Color(col).offsetHSL(0,0,.08).getStyle()),Math.cos(i*.7)*.1,.3+i*.025,Math.sin(i*1.9)*.1);l.rotation.set(.5+i*.1,i*.9,.3);}return g;}
function books(p,x,y,z,n=6,w=.8){let cx=x-w/2;const cs=[P.ink,P.sage,P.rose,'#EDE6D8',P.yolk,P.dusk,P.rust,P.plum];for(let i=0;i<n;i++){const bw=.07+rnd()*.05,bh=.24+rnd()*.12;box(p,bw,bh,.2,cs[(i*3)%8],cx+bw/2,y,z,.01);cx+=bw+.01;if(cx>x+w/2)break;}}
function rug(p,x,y,z,w,d,map,{r=.08,shape='rect'}={}){let g;if(shape==='round'){g=new THREE.CylinderGeometry(w/2,w/2,.04,48);}else g=rbox(w,.04,d,Math.min(r,d/2-.01));const m=add(p,g,mat('#fff',{map,bump:.3,rough:1}),x,y+.02,z,false);return m;}
function pendant(p,x,y,z,len,col='#D9824A'){add(p,geo('cord',()=>new THREE.CylinderGeometry(.008,.008,1,4)),mat(BLACK),x,y-len/2,z,false).scale.y=len;add(p,geo('cone',()=>new THREE.ConeGeometry(.34,.34,28,1,true)),mat(col,{rough:.5,side:THREE.DoubleSide}),x,y-len-.17,z);
 add(p,geo('bulb',()=>new THREE.SphereGeometry(.09,12,10)),new THREE.MeshBasicMaterial({color:new THREE.Color(2,1.7,1.2)}),x,y-len-.3,z,false);const l=new THREE.PointLight('#FFC58A',1.6,5,1.8);l.position.set(x,y-len-.45,z);p.add(l);}
function track(p,x0,x1,y,z,n){box(p,x1-x0,.05,.07,BLACK,(x0+x1)/2,y-.05,z,.015);for(let i=0;i<n;i++){const c=add(p,geo('can',()=>new THREE.CylinderGeometry(.06,.06,.2,14)),mat(BLACK,{rough:.4}),x0+.4+i*((x1-x0-.8)/Math.max(1,n-1)),y-.18,z);c.rotation.x=.45;}}
function softbox(p,x,y,z,rx,rz){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.set(rx,0,rz);p.add(g);
 const c=add(g,geo('sbc',()=>new THREE.ConeGeometry(.65,.55,16,1,true)),mat('#1F1D1C',{rough:.5,side:THREE.DoubleSide}),0,0,0);c.rotation.x=Math.PI;
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2;const rib=add(g,geo('rib',()=>new THREE.CylinderGeometry(.008,.008,.6,4)),mat('#C9CCD0',{rough:.3}),Math.cos(a)*.33,0,Math.sin(a)*.33,false);rib.rotation.set(Math.sin(a)*-.9,0,Math.cos(a)*.9);}
 add(g,geo('sbd',()=>new THREE.CircleGeometry(.63,32)),new THREE.MeshStandardMaterial({color:'#FFFDF6',emissive:'#FFF4DE',emissiveIntensity:1.2,side:THREE.DoubleSide}),0,-.27,0,false).rotation.x=Math.PI/2;
 box(g,.26,.28,.26,'#E9EBEE',0,.26,0,.05);const L=new THREE.SpotLight('#FFF1DA',5,8,.9,.6,1.4);L.position.set(0,-.3,0);L.target.position.set(0,-4,0);g.add(L);g.add(L.target);return g;}
function camera(p,x,y,z,ry,{h=1.5}={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
 [0,2.1,4.2].forEach(a=>{const l=add(g,geo('tleg',()=>new THREE.CylinderGeometry(.025,.02,h,6)),mat(BLACK),Math.sin(a)*.24,h/2-.03,Math.cos(a)*.24);l.rotation.set(Math.cos(a)*.3,0,-Math.sin(a)*.3);});
 add(g,geo('thead',()=>new THREE.CylinderGeometry(.045,.045,.22,8)),mat(P.rust,{rough:.4}),0,h+.02,0);box(g,.36,.3,.48,'#25221F',0,h+.1,0,.06);const ln=add(g,geo('lens',()=>new THREE.CylinderGeometry(.13,.15,.32,20)),mat('#25221F',{rough:.35}),0,h+.26,.38);ln.rotation.x=Math.PI/2;
 add(g,geo('lensg',()=>new THREE.CircleGeometry(.1,20)),new THREE.MeshStandardMaterial({color:'#5F86A3',metalness:.6,roughness:.05}),0,h+.26,.545,false);
 const mon=new THREE.Group();mon.position.set(.22,h+.44,-.1);mon.rotation.y=Math.PI-.3;g.add(mon);box(mon,.32,.22,.04,'#1D1B19',0,0,0,.02);add(mon,new THREE.PlaneGeometry(.28,.18),screenMat((c,w,h2)=>{c.fillStyle='#D8C3AC';c.fillRect(0,0,w,h2);c.fillStyle='#EAC3A2';c.beginPath();c.arc(w/2,h2*.45,40,0,7);c.fill();c.fillStyle='#E5483A';c.beginPath();c.arc(20,20,8,0,7);c.fill();},128,80),0,.11,.025,false);
 const red=add(g,geo('tally',()=>new THREE.SphereGeometry(.025,8,6)),new THREE.MeshBasicMaterial({color:'#FF3B2F'}),.14,h+.3,.2,false);g.userData.red=red;return g;}
function curtain(p,w,h,col,x,y,z,ry=0){const g=new THREE.PlaneGeometry(w,h,Math.round(w*14),1);const ps=g.attributes.position;for(let i=0;i<ps.count;i++){const X=ps.getX(i);ps.setZ(i,Math.sin(X*9)*.07+Math.sin(X*23)*.015);}g.computeVertexNormals();const m=add(p,g,mat(col,{rough:.95,side:THREE.DoubleSide}),x,y+h/2,z);m.rotation.y=ry;return m;}
function glassPane(p,w,h,x,y,z,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);add(g,new THREE.PlaneGeometry(w,h),new THREE.MeshPhysicalMaterial({color:'#E8F0F2',roughness:.05,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}),0,h/2,0,false);
 box(g,w,.05,.06,BLACK,0,0,0,.01);box(g,w,.05,.06,BLACK,0,h-.05,0,.01);const n=Math.max(1,Math.round(w/1.3));for(let i=0;i<=n;i++)box(g,.05,h,.06,BLACK,-w/2+i*w/n,0,0,.01);return g;}
function windowWall(p,x,y,z,w,h,ry=0,{frame=BLACK,panes=3}={}){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
 add(g,new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({color:'#EAF2F4',emissive:'#F6FAF7',emissiveIntensity:.5,roughness:.1}),0,h/2,0,false);
 box(g,w+.1,.08,.12,frame,0,-.04,0,.02);box(g,w+.1,.08,.12,frame,0,h-.04,0,.02);for(let i=0;i<=panes;i++)box(g,.06,h,.1,frame,-w/2+i*w/panes,0,.02,.01);box(g,w,.05,.1,frame,0,h*.66,.02,.01);box(g,w+.2,.06,.22,'#EDE6DA',0,-.06,.08,.02);return g;}

/* ======================= the building ======================= */
export function buildStudio(B){const X=tx();const A={};const screens=[];
 const shell=mat('#F1EBE2',{map:plasterTex('#F1EBE2'),bump:.05});
 // foundation, floors, the upper slab with a deep front fascia, the roof slab
 box(B,W+.7,.5,D+.7,'#DCD0BE',0,-.5,0,.16);
 const floorAt=(x0,x1,y,map,o={})=>add(B,rbox(x1-x0-.02,.08,D-.02,.02),mat('#fff',{map,bump:o.bump??.12,rough:o.rough??.6}),(x0+x1)/2,y+.04,0,false);
 floorAt(-15,-4.5,0,X.herring);floorAt(-4.5,4,0,X.terrazzo,{rough:.35});floorAt(4,15,0,X.concrete,{rough:.45});
 box(B,W,.42,D,'#EDE6D8',0,F-.42,0,.05);box(B,W,.5,.18,'#E4DACA',0,F-.46,D/2-.05,.05);
 floorAt(-15,-4.5,F,X.herringDark,{rough:.5});floorAt(-4.5,5,F,X.oak);floorAt(5,15,F,X.carpet,{rough:1,bump:.2});
 box(B,W+.5,.45,D+.5,'#EAE0D2',0,2*F,0,.12);box(B,W+.5,.6,.24,'#E1D6C5',0,2*F-.12,D/2+.12,.06);
 // outer walls: back (full), left, right; exterior skins
 box(B,W,2*F,.3,shell,0,0,BACK+.15,.04);box(B,.3,2*F,D,shell,-W/2+.15,0,0,.04);box(B,.3,2*F,D,shell,W/2-.15,0,0,.04);
 box(B,.14,2*F+.45,D+.35,mat('#D9A091',{map:plasterTex('#D9A091'),bump:.08}),-W/2-.05,0,0,.05);
 box(B,.14,2*F+.45,D+.35,mat('#E6DCCB',{map:plasterTex('#E6DCCB'),bump:.08}),W/2+.05,0,0,.05);
 box(B,W+.35,2*F+.45,.14,mat('#E6DCCB',{map:plasterTex('#E6DCCB'),bump:.08}),0,0,BACK-.06,.05);
 // a belt course between the floors and a wood plinth outside
 [-1,1].forEach(k=>{box(B,.22,.26,D+.5,'#F7F2EA',k*(W/2+.14),F-.2,0,.06);box(B,.24,.5,D+.5,'#B98A5E',k*(W/2+.14),0,0,.05);});
 // interior partitions with a doorway at the front, each side finished to its room
 const part=(x,y,h,mL,mR,z1=2.2)=>{const len=z1-BACK;box(B,.2,h,len,mat('#F1EBE2'),x,y,BACK+len/2,.03);add(B,new THREE.PlaneGeometry(len,h),mL,x-.105,y+h/2,BACK+len/2,false).rotation.y=-Math.PI/2;add(B,new THREE.PlaneGeometry(len,h),mR,x+.105,y+h/2,BACK+len/2,false).rotation.y=Math.PI/2;};
 const wp=m=>mat('#fff',{map:m,bump:.04});
 part(-4.5,0,F-.42,wp(X.wallpaperStripe),wp(X.wallpaperSage));part(4,0,F-.42,wp(X.wallpaperSage),mat('#D8CFC2'));
 part(-4.5,F,F-.42,mat('#F7F5F1'),mat('#F2EEE8',{map:X.brick,bump:.1}),1.6);
 // back wall finishes per room
 const backFace=(x0,x1,y,h,m)=>add(B,new THREE.PlaneGeometry(x1-x0,h),m,(x0+x1)/2,y+h/2,BACK+.31,false);
 backFace(-4.5,4,0,F-.42,wp(X.wallpaperSage));backFace(4,15,0,F-.42,mat('#D8CFC2',{map:X.pegboard,bump:.15}));
 backFace(-15,-4.5,F,F-.42,mat('#F7F5F1'));backFace(-4.5,5,F,F-.42,mat('#F2EEE8',{map:X.brick,bump:.1}));backFace(5,15,F,F-.42,mat('#F4F1EA'));
 // skirting everywhere
 for(const [x0,x1,y] of [[-15,15,0],[-15,15,F]])box(B,x1-x0-.4,.14,.05,'#FBF7F0',(x0+x1)/2,y+.08,BACK+.33,.02);

 /* ===== FILMING STUDIO (ground, left) ===== */
 const fs=new THREE.Group();B.add(fs);
 // podcast set: curved pleated curtains, curved boucle sofa, black marble tables, swirl rug
 for(let i=0;i<9;i++){const a=-1.0+i*.25;const c=curtain(fs,1.05,F-.55,'#D9C5AD',-10.6+Math.sin(a)*3.6,.08,-1.9-Math.cos(a)*3.1,-a);}
 box(fs,7.4,.06,.06,BLACK,-10.6,F-.5,BACK+.45,.02);
 rug(fs,-10.6,.08,-1.2,5.2,3.4,X.swirl,{r:1.3});
 const boucleM=mat('#fff',{map:X.boucle,bump:.5,rough:1});
 for(let i=0;i<7;i++){const a=-1.15+i/6*2.3;const s=new THREE.Group();s.position.set(-10.6+Math.sin(a)*2.5,.08,-2.6+Math.cos(a)*-1.2+1.2);s.rotation.y=a*.8;fs.add(s);box(s,.82,.46,.95,boucleM,0,0,0,.2);box(s,.8,.9,.34,boucleM,0,.32,-.36,.16);box(s,.82,.07,.95,'#B48A60',0,0,0,.02);}
 add(fs,new THREE.SphereGeometry(.22,24,16),boucleM,-9.9,.78,-2.5);
 {const g=new THREE.Group();g.position.set(-10.6,.08,-.9);fs.add(g);const mm=mat('#fff',{map:X.marbleBlack,rough:.22});add(g,new THREE.CylinderGeometry(.9,.9,.1,40),mm,0,.6,0);add(g,new THREE.CylinderGeometry(.16,.5,.56,24),mm,0,.28,0);
  box(g,.66,.09,.48,'#F9F7F2',-.15,.65,.05,.02);box(g,.6,.08,.42,BLACK,-.15,.74,.05,.02);add(g,new THREE.SphereGeometry(.1,24,16),new THREE.MeshStandardMaterial({color:'#fff',metalness:1,roughness:.08}),.3,.75,.2);}
 [-13.2,-8].forEach((x,i)=>{const g=new THREE.Group();g.position.set(x,.08,-1.2);fs.add(g);const mm=mat('#fff',{map:X.marbleBlack,rough:.22});add(g,new THREE.CylinderGeometry(.36,.36,.07,30),mm,0,.58,0);add(g,new THREE.CylinderGeometry(.08,.26,.56,20),mm,0,.28,0);});
 // podcast mics on arms
 [[-12.4,-1.2,.7],[-8.8,-1.2,-.7]].forEach(([x,z,ry])=>{const g=new THREE.Group();g.position.set(x,.66,z);g.rotation.y=ry;fs.add(g);add(g,new THREE.CylinderGeometry(.02,.02,.7,8),mat(BLACK),0,.35,0);const arm=add(g,new THREE.CylinderGeometry(.018,.018,.6,8),mat(P.rose),0,.78,.2);arm.rotation.x=1.05;const m=add(g,new THREE.CylinderGeometry(.07,.06,.24,16),mat('#2E2A26',{rough:.4}),0,.86,.48);m.rotation.x=1.2;});
 // solo set: arched niches glowing warm, a boucle armchair on a cloud rug, a brass lamp, a checker side table
 {const t=canvas(512,512,(c,w,h)=>{c.fillStyle='#EDE3D6';c.fillRect(0,0,w,h);for(let r=0;r<2;r++)for(let k=0;k<2;k++){const x=70+k*220,y=40+r*240,ww=150,hh=190;const g=c.createLinearGradient(0,y,0,y+hh);g.addColorStop(0,'#FFE7B8');g.addColorStop(1,'#E9C48C');c.fillStyle=g;c.beginPath();c.moveTo(x,y+hh);c.lineTo(x,y+ww/2);c.arc(x+ww/2,y+ww/2,ww/2,Math.PI,0);c.lineTo(x+ww,y+hh);c.closePath();c.fill();c.fillStyle='rgba(120,80,40,.25)';c.fillRect(x,y+hh-8,ww,8);}});
  add(fs,rbox(3.2,3.2,.3,.06),[mat('#EDE3D6'),mat('#EDE3D6'),mat('#EDE3D6'),mat('#EDE3D6'),new THREE.MeshStandardMaterial({map:t,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.3,roughness:.8}),mat('#EDE3D6')],-6.4,.08+1.6,BACK+.5);
  [[-7.1,.65],[-5.7,.65],[-7.1,2.08],[-5.7,2.08]].forEach(([x,y],i)=>add(fs,geo('vase'+i%2,()=>new THREE.LatheGeometry([[0,0],[.11,.02],[.15,.13],[.09,.28],[.06,.34],[0,.34]].map(a=>new THREE.Vector2(a[0],a[1])),18)),mat(['#F9F7F2','#C9A16B'][i%2],{rough:.4}),x,.08+y,BACK+.75));
  const pl=new THREE.PointLight('#FFD49A',2.2,5,1.6);pl.position.set(-6.4,1.8,BACK+1.2);fs.add(pl);
  const cl=new THREE.Shape();const n=40;for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=1+Math.sin(a*5)*.07+Math.sin(a*3+1)*.05;i?cl.lineTo(Math.cos(a)*1.5*r,Math.sin(a)*1.2*r):cl.moveTo(Math.cos(a)*1.5*r,Math.sin(a)*1.2*r);}
  const cg=new THREE.ExtrudeGeometry(cl,{depth:.04,bevelEnabled:true,bevelThickness:.02,bevelSize:.04,bevelSegments:2});cg.rotateX(-Math.PI/2);const uv=cg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/3+.5,uv.getY(i)/2.4+.5);add(fs,cg,mat('#fff',{map:X.swirl,bump:.2,rough:1}),-6.4,.1,-2.6,false);
  const ac=new THREE.Group();ac.position.set(-6.4,.1,-3.2);fs.add(ac);add(ac,geo('armB',()=>{const g=new THREE.SphereGeometry(.6,24,16,0,Math.PI*2,0,Math.PI*.62);g.scale(1,.9,.85);return g;}),boucleM,0,.5,0).rotation.x=-.25;box(ac,.9,.22,.8,boucleM,0,.3,.12,.1);[-1,1].forEach(k=>add(ac,geo('cleg',()=>new THREE.CylinderGeometry(.025,.02,.3,8)),mat('#C9A86A',{rough:.3,metalness:.6}),k*.35,.15,.3));
  const lamp=new THREE.Group();lamp.position.set(-4.95,.08,-3.6);fs.add(lamp);add(lamp,new THREE.CylinderGeometry(.03,.03,1.6,8),mat('#C9A86A',{rough:.3,metalness:.6}),0,.8,0);add(lamp,new THREE.CylinderGeometry(.18,.22,.36,20,1,true),mat('#F6EAD2',{side:THREE.DoubleSide,glow:'#5A4020'}),0,1.7,0);const ll=new THREE.PointLight('#FFD9A0',1.2,3,1.8);ll.position.set(0,1.6,0);lamp.add(ll);
  const ck=canvas(128,128,(c,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#5A2E22':'#E9DCC6';c.fillRect(x*16,y*16,16,16);}});box(fs,.55,.5,.55,mat('#fff',{map:ck,rough:.5}),-7.6,.08,-3.2,.04);add(fs,geo('mush',()=>new THREE.SphereGeometry(.14,16,10,0,Math.PI*2,0,Math.PI/2)),mat('#C9A86A',{rough:.25,metalness:.7}),-7.6,.72,-3.2);}
 // lighting grid with parabolic softboxes and a lantern; two cameras; an olive tree; a C-stand with a light
 box(fs,9.6,.08,.08,'#BFC3C7',-9.6,F-.62,-1.0,.02);box(fs,.08,.08,4,'#BFC3C7',-9.6,F-.62,-1.0,.02);
 softbox(fs,-12.4,F-.95,-.4,.25,-.35);softbox(fs,-8.6,F-.95,-.4,.25,.35);softbox(fs,-6.4,F-.95,-1.2,.35,0);
 {const g=new THREE.Group();g.position.set(-10.6,F-1.15,-1.1);fs.add(g);add(g,new THREE.CylinderGeometry(.42,.42,.75,16),mat('#1F1D1C',{rough:.5}),0,0,0);add(g,new THREE.CircleGeometry(.42,24),new THREE.MeshStandardMaterial({color:'#fff',emissive:'#FFF2DC',emissiveIntensity:1.1}),0,-.38,0,false).rotation.x=Math.PI/2;}
 A.cam1=camera(fs,-10.6,.08,2.0,Math.PI);A.cam2=camera(fs,-6.3,.08,.4,Math.PI-.1);
 plantPot(fs,-14.2,.08,-4.6,3.2,['#8E9A78','#A2AB8C','#7D8A6B','#B3BA9B']);
 {const g=new THREE.Group();g.position.set(-13.8,.08,1.2);fs.add(g);[0,2.1,4.2].forEach(a=>{const l=add(g,new THREE.CylinderGeometry(.02,.02,.5,6),mat('#BFC3C7'),Math.sin(a)*.25,.18,Math.cos(a)*.25);l.rotation.set(Math.cos(a)*.6,0,-Math.sin(a)*.6);});add(g,new THREE.CylinderGeometry(.025,.025,2.4,8),mat('#BFC3C7'),0,1.4,0);box(g,.55,.4,.18,'#1F1D1C',0,2.5,.05,.04);add(g,new THREE.PlaneGeometry(.48,.32),new THREE.MeshStandardMaterial({color:'#fff',emissive:'#FFF2DC',emissiveIntensity:1}),0,2.7,.15,false);g.rotation.y=.6;}
 // cable runs on the floor
 for(const pts of [[[-10.6,2.0],[-11.6,1.0],[-13.6,1.0]],[[-6.3,.4],[-5.2,1.4],[-5.0,3.0]]]){const cv=new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,.1,z)));add(fs,new THREE.TubeGeometry(cv,30,.02,5),mat(BLACK),0,0,0,false);}
 // neon on the curtains
 {const t=canvas(512,160,(c,w,h)=>{c.font=`italic 700 92px Georgia,serif`;c.textAlign='center';c.textBaseline='middle';c.shadowColor='#FF8FB0';c.shadowBlur=18;c.fillStyle='#FFD6E2';c.fillText('go live',w/2,h/2);c.fillText('go live',w/2,h/2);});const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.75),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,color:new THREE.Color(1.5,1.25,1.35)}));m.position.set(-10.6,2.7,BACK+1.35);fs.add(m);}
 const filmLight=new THREE.PointLight('#FFE3BC',3,12,1.5);filmLight.position.set(-9.5,2.8,0);fs.add(filmLight);

 /* ===== LOUNGE AND KITCHEN (ground, middle) ===== */
 const lg=new THREE.Group();B.add(lg);
 // kitchen run along the back: base cabinets, a long oak top, tiled splash, open shelves, a fridge, a coffee machine
 add(lg,new THREE.PlaneGeometry(5.6,1.2),mat('#fff',{map:X.tiles,bump:.1,rough:.4}),-1.4,1.62,BACK+.33,false);
 for(let i=0;i<6;i++){box(lg,.9,.9,.62,P.sage,-3.9+i*.92,.08,BACK+.66,.03);box(lg,.03,.3,.02,'#C9A86A',-3.9+i*.92+.32,.62,BACK+.98,.01);}
 box(lg,5.6,.08,.68,mat('#fff',{map:woodTex('#C9A16B',3,'ktop'),rough:.5}),-1.6,.98,BACK+.66,.02);
 for(let s=0;s<2;s++){box(lg,2.6,.06,.32,mat('#fff',{map:woodTex('#C9A16B',2,'shelf')}),-2.6,2.4+s*.6,BACK+.48,.01);}
 for(let i=0;i<6;i++){add(lg,geo('jar',()=>new THREE.CylinderGeometry(.08,.08,.22,14)),new THREE.MeshPhysicalMaterial({color:'#F4F2EE',roughness:.05,transparent:true,opacity:.5}),-3.6+i*.36,2.57,BACK+.48);}
 for(let i=0;i<5;i++)add(lg,geo('cup',()=>new THREE.CylinderGeometry(.07,.06,.12,14)),mat([P.rose,'#F9F9F7',P.sage,P.yolk,'#F9F9F7'][i],{rough:.35}),-3.6+i*.4,3.1,BACK+.48);
 smallPlant(lg,-1.6,2.97,BACK+.48,.9);
 {const g=new THREE.Group();g.position.set(-.3,1.06,BACK+.6);lg.add(g);box(g,.56,.62,.46,'#D6D8DB',0,0,0,.05);box(g,.5,.12,.2,BLACK,0,.1,.22,.02);add(g,geo('cmcup',()=>new THREE.CylinderGeometry(.06,.05,.1,12)),mat('#F9F9F7'),0,.08,.18);box(g,.12,.04,.04,'#C9CCD0',-.15,.48,.24,.01);}
 box(lg,1.1,2.9,.8,'#E9E6E1',2.9,.08,BACK+.72,.04);box(lg,.04,.7,.04,'#C9CCD0',2.4,1.5,BACK+1.14,.01);box(lg,.04,.4,.04,'#C9CCD0',2.4,.6,BACK+1.14,.01);
 // island counter with three stools
 box(lg,2.6,.92,.9,'#F1EBE2',-1.4,.08,-1.8,.04);box(lg,2.8,.08,1.1,mat('#fff',{map:X.marble,rough:.25}),-1.4,1.0,-1.8,.02);
 [-2.3,-1.4,-.5].forEach(x=>chair(lg,x,.08,-.95,0,'#C9A16B',{type:'stool'}));
 add(lg,geo('fruit',()=>new THREE.CylinderGeometry(.22,.14,.1,20)),mat('#F9F9F7'),-.7,1.13,-1.9);for(let i=0;i<4;i++)add(lg,geo('fr',()=>new THREE.SphereGeometry(.06,12,8)),mat(['#E8A23A','#C0391B','#8FAE5A','#E8A23A'][i]),-.75+Math.cos(i*1.6)*.08,1.2,-1.9+Math.sin(i*1.6)*.08);
 // reading corner: a plum sofa on a rug, a round side table, a floor lamp; the stairs go up the right side
 rug(lg,-2.6,.08,1.9,3.2,2.2,rugTex('#E8D8C2','#B06A4A','#6E6079'));
 {const g=new THREE.Group();g.position.set(-3.2,.08,2.2);g.rotation.y=Math.PI/2-.1;lg.add(g);box(g,2.4,.42,.95,P.plum,0,0,0,.16);box(g,2.4,.75,.28,P.plum,0,.3,-.36,.13);[-1.12,1.12].forEach(x=>box(g,.28,.6,.95,'#5E5169',x,.1,0,.12));[-.55,.55].forEach(x=>box(g,1.05,.2,.82,'#8A7C99',x,.42,.05,.1));box(g,.45,.42,.16,P.yolk,-.7,.58,-.18,.1).rotation.z=.2;}
 {const g=new THREE.Group();g.position.set(-1.5,.08,2.1);lg.add(g);add(g,new THREE.CylinderGeometry(.5,.5,.06,28),mat('#fff',{map:woodTex('#B98A5E',3,'ct')}),0,.46,0);add(g,new THREE.CylinderGeometry(.06,.08,.44,10),mat(BLACK),0,.22,0);books(g,0,.5,0,3,.4);}
 for(let i=0;i<12;i++){const y=i*(F/12);box(lg,1.2,.14,.5,mat('#fff',{map:woodTex('#C69A6E',2,'st'),rough:.6}),3.3,y,2.8-i*.42,.03);}
 add(lg,new THREE.CylinderGeometry(.02,.02,F*1.08,6),mat(BLACK),2.72,F*.5,.5,false).rotation.x=-Math.atan2(F,5.04);
 plantPot(lg,1.6,.08,BACK+1.0,2.4,['#5E7F4C','#6F8F58','#4F6E40','#7C9A62'],'#F1EEE8');
 pendant(lg,-1.9,F-.42,-1.8,.9,'#E9DCC6');pendant(lg,-.9,F-.42,-1.8,.9,'#E9DCC6');
 {const t=canvas(256,256,(c,w,h)=>{c.fillStyle='#F9F9F7';c.fillRect(0,0,w,h);c.fillStyle=P.ink;c.font=`800 34px ${FONT}`;c.fillText('This week',20,52);c.font=`600 22px ${FONT}`;['Slides: Day 1','Emails: invites','Page: test run','Film: intro'].forEach((s,i)=>{c.fillStyle=[P.yolk,P.plum,P.sage,P.rose][i];c.fillRect(20,80+i*40,14,14);c.fillStyle=P.ink2||'#58513F';c.fillText(s,44,94+i*40);});});
  add(lg,new THREE.PlaneGeometry(1.1,1.1),mat('#fff',{map:t}),1.0,2.6,BACK+.34,false);box(lg,1.16,1.16,.03,'#C9A16B',1.0,2.03,BACK+.32,.01);}

 /* ===== PAGES AND TECH LAB (ground, right) ===== */
 const tl=new THREE.Group();B.add(tl);
 rug(tl,9.5,.08,-1.6,7.6,3.6,X.jute);
 const standDesk=(x,z,draws)=>{const g=new THREE.Group();g.position.set(x,.08,z);tl.add(g);box(g,2.2,.06,.9,mat('#fff',{map:woodTex('#D7B48A',3,'sd'),rough:.5}),0,1.16,0,.02);[-1,1].forEach(k=>{box(g,.08,1.16,.08,BLACK,k*.95,0,0,.01);box(g,.1,.04,.8,BLACK,k*.95,0,0,.01);});
  draws.forEach((d,i)=>{monitor(g,(i-(draws.length-1)/2)*1.0,1.22,-.25,0,d,{w:.92,h:.56,frame:BLACK});});box(g,.7,.03,.22,'#F7F7F5',0,1.22,.15,.01);return g;};
 standDesk(7.2,-4.2,[SCR.web,SCR.code]);standDesk(11.4,-4.2,[SCR.checkout,SCR.web]);
 // device testing wall: phones and tablets on stands showing the page
 {const g=new THREE.Group();g.position.set(14.55,1.1,-2.2);g.rotation.y=-Math.PI/2;tl.add(g);box(g,3.6,.06,.4,'#C9A16B',0,0,.2,.02);box(g,3.6,.06,.4,'#C9A16B',0,.9,.2,.02);
  for(let i=0;i<5;i++){const ph=i%2?[.3,.55]:[.5,.66];const d=new THREE.Group();d.position.set(-1.4+i*.7,.06+(i>2?.9:0),.2);d.rotation.x=-.2;g.add(d);box(d,ph[0]+.04,ph[1]+.04,.04,BLACK,0,0,0,.03);add(d,new THREE.PlaneGeometry(ph[0],ph[1]),screenMat(SCR.web,160,220),0,(ph[1]+.04)/2,.025,false);}}
 // small server rack with blinking lights, a whiteboard with the funnel flow, a beanbag, a neon
 {const g=new THREE.Group();g.position.set(14.2,.08,1.4);tl.add(g);box(g,.7,1.9,.8,'#2A2830',0,0,0,.04);const leds=[];for(let r=0;r<6;r++){box(g,.6,.22,.02,'#3A3842',0,.2+r*.28,.41,.01);for(let k=0;k<3;k++){const l=add(g,geo('led',()=>new THREE.SphereGeometry(.018,6,4)),new THREE.MeshBasicMaterial({color:['#7CE38B','#E8C04A','#7CE38B'][k]}),-.2+k*.06,.31+r*.28,.43,false);leds.push(l);}}A.leds=leds;}
 {const g=new THREE.Group();g.position.set(9.4,.08,-.2);g.rotation.y=-.2;tl.add(g);box(g,2.2,1.4,.05,'#FBFAF7',0,.75,0,.03);
  const t=canvas(512,320,(c,w,h)=>{c.fillStyle='#FBFAF7';c.fillRect(0,0,w,h);c.strokeStyle='#2E5A9A';c.lineWidth=4;c.font=`700 24px ${FONT}`;c.fillStyle='#2E5A9A';['Sign-up','Thank you','Reminders','Day 1','Checkout'].forEach((s,i)=>{const x=20+(i%3)*165,y=40+Math.floor(i/3)*140;c.strokeRect(x,y,140,60);c.fillText(s,x+12,y+38);if(i<4){c.beginPath();c.moveTo(x+140,y+30);c.lineTo(x+160,y+30);c.stroke();}});c.fillStyle=P.rose;c.fillRect(380,220,80,60);});
  add(g,new THREE.PlaneGeometry(2.1,1.3),mat('#fff',{map:t,rough:.3}),0,1.45,.03,false);[-1,1].forEach(k=>{box(g,.05,1.5,.05,'#BFC3C7',k*1.1,0,0,.01);box(g,.06,.05,.6,'#BFC3C7',k*1.1,.08,0,.01);});}
 {const bb=add(tl,geo('bean',()=>{const g=new THREE.SphereGeometry(.6,24,16);g.scale(1,.62,1);return g;}),mat(P.yolk,{rough:.9}),12.6,.4,1.6);}
 {const t=canvas(512,140,(c,w,h)=>{c.font=`800 84px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.shadowColor='#9EE8B0';c.shadowBlur=18;c.fillStyle='#D9FBE2';c.fillText('it works',w/2,h/2);c.fillText('it works',w/2,h/2);});const m=new THREE.Mesh(new THREE.PlaneGeometry(2,.55),new THREE.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,color:new THREE.Color(1.3,1.5,1.35)}));m.position.set(9.3,3.0,BACK+.36);tl.add(m);}
 plantPot(tl,5.2,.08,BACK+1,2.2,['#5E7F4C','#6F8F58','#4F6E40','#7C9A62'],'#3A3842');
 track(tl,5,14.4,F-.42,-1.2,5);const techLight=new THREE.PointLight('#F2F6FF',2.4,12,1.5);techLight.position.set(9.5,2.8,0);tl.add(techLight);

 /* ===== SLIDES DEPARTMENT (upper, left): white, arched lit shelves, marble desks, blush velvet chairs, a call screen ===== */
 const sd=new THREE.Group();B.add(sd);const Y=F;
 for(let i=0;i<4;i++){const x=-9.6+i*1.4;const t=canvas(128,256,(c,w,h)=>{c.fillStyle='#FBF9F6';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,20,0,h);g.addColorStop(0,'#FFF3D9');g.addColorStop(1,'#F4E2C2');c.fillStyle=g;c.beginPath();c.moveTo(14,h-10);c.lineTo(14,64);c.arc(64,64,50,Math.PI,0);c.lineTo(114,h-10);c.closePath();c.fill();});
  add(sd,rbox(1.3,2.9,.36,.03),[mat('#F7F5F1'),mat('#F7F5F1'),mat('#F7F5F1'),mat('#F7F5F1'),new THREE.MeshStandardMaterial({map:t,emissive:'#fff',emissiveMap:t,emissiveIntensity:.25,roughness:.7}),mat('#F7F5F1')],x,Y+1.55,BACK+.5);
  for(let s=0;s<3;s++){box(sd,1.0,.04,.3,'#F2EEE8',x,Y+.55+s*.75,BACK+.62,.01);if((i+s)%2)books(sd,x,Y+.59+s*.75,BACK+.62,5,.7);else add(sd,geo('obj'+s,()=>s===1?new THREE.TorusKnotGeometry(.09,.03,40,8):new THREE.SphereGeometry(.12,16,12)),mat(['#C9A16B','#F2EEE8','#B6AFC4'][s],{rough:.3,metalness:s===0?.5:0}),x,Y+.72+s*.75,BACK+.62);}}
 const ldl=new THREE.PointLight('#FFE7C2',1.6,6,1.7);ldl.position.set(-7.5,Y+2,BACK+1.3);sd.add(ldl);
 rug(sd,-10,Y+.08,-1.6,5.6,3.4,rugTex('#EFE7DD','#C77E82','#E8D7CB'));
 const marbleDesk=(x,z,draw)=>{const g=new THREE.Group();g.position.set(x,Y+.08,z);sd.add(g);box(g,2.3,.08,1.1,mat('#fff',{map:X.marble,rough:.25}),0,.98,0,.02);[-1,1].forEach(k=>{box(g,.05,.98,.05,BLACK,k*1.08,0,-.5,.01);box(g,.05,.98,.05,BLACK,k*1.08,0,.5,.01);box(g,.05,.05,1,BLACK,k*1.08,.02,0,.01);});
  monitor(g,0,1.06,-.3,0,draw,{w:1.5,h:.62,frame:BLACK});box(g,.66,.03,.2,'#F7F7F5',0,1.06,.12,.01);box(g,.4,.5,.9,'#F7F5F1',.75,0,0,.03);return g;};
 marbleDesk(-12.4,-4.1,SCR.slide);marbleDesk(-8.6,-4.1,SCR.slide);
 chair(sd,-12.4,Y+.08,-3.15,Math.PI,'#E7B9AE',{type:'velvet'});chair(sd,-8.6,Y+.08,-3.15,Math.PI,'#E7B9AE',{type:'velvet'});
 // the call screen on the left wall
 {const g=new THREE.Group();g.position.set(-14.7,Y+1.0,-1.6);g.rotation.y=Math.PI/2;sd.add(g);box(g,3.0,1.75,.08,BLACK,0,0,0,.03);add(g,new THREE.PlaneGeometry(2.9,1.65),screenMat(SCR.call,512,292),0,.875,.045,false);box(g,1.6,.06,.4,'#C9A16B',0,-.5,.2,.02);A.callScreen=g;}
 plantPot(sd,-6,Y+.08,-4.4,2.6,['#6F8F58','#83A066','#5E7F4C','#94AE74'],'#F1EEE8');plantPot(sd,-14.2,Y+.08,1.6,2.2,['#6F8F58','#83A066','#5E7F4C','#94AE74'],'#F1EEE8');
 track(sd,-14.4,-5,2*F-.02,-1.6,4);box(sd,6.6,.03,.03,'#F7F2E4',-9.6,2*F-.6,-2.6,.01);add(sd,new THREE.CylinderGeometry(.004,.004,.55,4),mat(BLACK),-12.6,2*F-.3,-2.6,false);add(sd,new THREE.CylinderGeometry(.004,.004,.55,4),mat(BLACK),-6.6,2*F-.3,-2.6,false);
 {const l=new THREE.PointLight('#FFF4E6',2.2,11,1.5);l.position.set(-9.6,Y+2.8,-.5);sd.add(l);}

 /* ===== EMAIL DEPARTMENT (upper, middle): loft with ducts, track lights, orange pendants, corkboards, a Persian rug ===== */
 const ed=new THREE.Group();B.add(ed);
 windowWall(ed,.2,Y+.6,BACK+.36,5.6,2.6);
 {const duct=mat('#F2F0EC',{rough:.7});const d=add(ed,new THREE.CylinderGeometry(.26,.26,9.4,20),duct,.25,2*F-.45,-2.6);d.rotation.z=Math.PI/2;for(let i=0;i<7;i++){const r=add(ed,geo('dring',()=>new THREE.TorusGeometry(.27,.03,8,20)),duct,-4+i*1.4,2*F-.45,-2.6,false);r.rotation.y=Math.PI/2;}}
 track(ed,-4.2,4.6,2*F-.02,.6,5);
 rug(ed,.2,Y+.08,-1.6,5.2,3.4,X.persian);
 const emailDesk=(x,z,draw,chairCol)=>{const g=new THREE.Group();g.position.set(x,Y+.08,z);ed.add(g);box(g,2.0,.06,1.0,'#FBFAF7',0,1.0,0,.02);[-1,1].forEach(k=>box(g,.05,1.0,.9,'#FBFAF7',k*.97,0,0,.02));
  monitor(g,0,1.06,-.28,0,draw,{w:1.1,h:.66});box(g,.6,.03,.2,'#F7F7F5',0,1.06,.14,.01);box(g,.44,.62,.48,'#F2EFE9',.7,0,0,.03);
  chair(ed,x,Y+.08,z+.95,Math.PI,chairCol,{type:'boucle'});return g;};
 emailDesk(-2.6,-4.1,SCR.mail);emailDesk(.2,-4.1,SCR.mail);emailDesk(3.0,-4.1,SCR.mail);
 [-1.2,1.6].forEach(x=>pendant(ed,x,2*F-.02,-3.2,1.1));
 {const t=canvas(512,256,(c,w,h)=>{c.fillStyle='#C99E6E';c.fillRect(0,0,w,h);for(let i=0;i<3000;i++){c.fillStyle=`rgba(${rnd()<.5?'120,80,40':'230,200,160'},.3)`;c.fillRect(rnd()*w,rnd()*h,2,2);}
  for(let i=0;i<22;i++){c.save();c.translate(20+rnd()*(w-60),20+rnd()*(h-60));c.rotate((rnd()-.5)*.25);c.fillStyle=[P.yolk,'#F4A3A8','#E9E2A0','#F9F9F7',P.dusk,'#BFD4C0'][i%6];c.fillRect(0,0,40+rnd()*30,40+rnd()*20);c.fillStyle='rgba(38,33,25,.35)';for(let k=0;k<3;k++)c.fillRect(6,10+k*9,26,3);c.fillStyle='#B0503C';c.beginPath();c.arc(20,5,3.5,0,7);c.fill();c.restore();}});
  [-3.6,-1.1].forEach(z=>{box(ed,.06,1.3,2.2,'#B89068',-4.38,Y+1.3,z,.02);const p2=add(ed,new THREE.PlaneGeometry(2.1,1.2),mat('#fff',{map:t,bump:.05}),-4.34,Y+1.95,z,false);p2.rotation.y=Math.PI/2;});}
 {const g=new THREE.Group();g.position.set(3.6,Y+.08,1.4);g.rotation.y=-.5;ed.add(g);box(g,1.8,1.3,.05,'#FBFAF7',0,.7,0,.03);const t=canvas(256,192,(c,w,h)=>{c.fillStyle='#FAFAF8';c.fillRect(0,0,w,h);c.fillStyle='#2E5A9A';c.font=`700 18px ${FONT}`;c.fillText('Email plan',14,26);c.strokeStyle='#2E5A9A';c.lineWidth=2;for(let i=0;i<5;i++){c.strokeRect(14,40+i*28,90,20);if(i<4){c.beginPath();c.moveTo(59,60+i*28);c.lineTo(59,68+i*28);c.stroke();}}for(let i=0;i<6;i++){c.fillStyle=[P.yolk,'#F4A3A8','#E9E2A0',P.dusk][i%4];c.fillRect(130+(i%2)*56,40+Math.floor(i/2)*46,44,38);}});
  add(g,new THREE.PlaneGeometry(1.7,1.2),mat('#fff',{map:t,rough:.3}),0,1.35,.03,false);[-1,1].forEach(k=>{box(g,.05,1.4,.05,'#C9A87C',k*.9,0,0,.01);box(g,.06,.05,.6,'#C9A87C',k*.9,.08,0,.01);});}
 plantPot(ed,4.3,Y+.08,-4.6,2.4,['#5E7F4C','#6F8F58','#4F6E40','#7C9A62'],'#F1EEE8');smallPlant(ed,-3.9,Y+1.14,-4.3,.8);
 {const l=new THREE.PointLight('#FFE7C4',2.2,11,1.5);l.position.set(.2,Y+2.6,0);ed.add(l);}

 /* ===== STRATEGY ROOM (upper, right): glass walls, a long oak table, a whiteboard wall, the plan on a big screen ===== */
 const st=new THREE.Group();B.add(st);
 glassPane(st,7.7,F-.45,5.1,Y+.04,-1.65,Math.PI/2);glassPane(st,9.8,F-.45,10,Y+.04,2.2,0);
 // door in the glass front left open: a gap in the front pane is implied by the frame posts
 {const t=canvas(1024,320,(c,w,h)=>{c.fillStyle='#FBFAF7';c.fillRect(0,0,w,h);c.fillStyle=P.ink;c.font=`800 30px ${FONT}`;c.fillText('Launch plan',24,44);
  ['Kickoff','Offer','Build','Promotion','Live','Cart','Results'].forEach((s,i)=>{const x=24+i*140;c.fillStyle=['#E8EFE3','#F3EAD9','#EFE6D6','#F7E3D2','#F2D9A0','#E6EED8','#E4ECEE'][i];c.fillRect(x,70,128,40);c.fillStyle=P.ink;c.font=`700 20px ${FONT}`;c.fillText(s,x+10,96);});
  for(let i=0;i<18;i++){c.save();c.translate(24+(i%9)*110+rnd()*20,140+Math.floor(i/9)*80+rnd()*10);c.rotate((rnd()-.5)*.2);c.fillStyle=[P.yolk,'#F4A3A8','#E9E2A0','#BFD4C0',P.dusk][i%5];c.fillRect(0,0,70,58);c.fillStyle='rgba(38,33,25,.4)';for(let k=0;k<3;k++)c.fillRect(8,12+k*12,50,4);c.restore();}
  c.strokeStyle='#C0391B';c.lineWidth=5;c.beginPath();c.ellipse(650,90,90,32,0,0,7);c.stroke();});
  add(st,new THREE.PlaneGeometry(9.2,2.6),mat('#fff',{map:t,rough:.3}),10,Y+1.85,BACK+.34,false);box(st,9.4,.06,.12,'#BFC3C7',10,Y+.5,BACK+.42,.01);}
 {const g=new THREE.Group();g.position.set(10,Y+.08,-1.9);st.add(g);box(g,5.2,.08,1.5,mat('#fff',{map:woodTex('#C99E72',4,'lt'),rough:.45}),0,.96,0,.03);[-1,1].forEach(k=>{box(g,.1,.96,1.2,BLACK,k*2.3,0,0,.02);});
  monitor(g,-1.3,1.04,.1,Math.PI,SCR.plan,{w:.9,h:.56});box(g,.8,.03,.5,'#30313D',1.2,1.04,0,.02);add(g,geo('lap',()=>new THREE.PlaneGeometry(.76,.46)),screenMat(SCR.sheet,256,160),1.2,1.27,-.2,false).rotation.x=-.3;box(g,.8,.5,.03,'#30313D',1.2,1.04,-.24,.02).rotation.x=-.3;
  for(let i=0;i<4;i++)add(g,geo('stcup',()=>new THREE.CylinderGeometry(.06,.05,.12,12)),mat(['#F9F9F7',P.sage,'#F9F9F7',P.rose][i]),-2+i*1.3,1.06,.5);
  [-1.8,0,1.8].forEach(x=>{chair(st,10+x,Y+.08,-1.9+1.05,Math.PI,'#E7E2DA',{type:'boucle'});});[-1,1].forEach(x=>chair(st,10+x*.9,Y+.08,-1.9-1.05,0,'#E7E2DA',{type:'boucle'}));}
 box(st,2.6,.8,.5,'#C9A16B',13.6,Y+.08,BACK+.6,.03);smallPlant(st,13.2,Y+.92,BACK+.6,.9);books(st,14.1,Y+.92,BACK+.6,5,.6);
 plantPot(st,14.3,Y+.08,1.2,2.6,['#5E7F4C','#6F8F58','#4F6E40','#7C9A62'],'#F1EEE8');
 pendant(st,8.5,2*F-.02,-1.9,1.2,'#262119');pendant(st,11.5,2*F-.02,-1.9,1.2,'#262119');
 {const l=new THREE.PointLight('#FFF1DC',2.2,10,1.5);l.position.set(10,Y+2.6,-.5);st.add(l);}

 // railing along the open upper floor, with a gap at the stairs
 for(let i=0;i<31;i++){const x=-W/2+.5+i*.97;if(x>2.4&&x<4.2)continue;box(B,.045,.95,.045,BLACK,x,F,D/2-.18,.015);}
 box(B,W-.6,.05,.06,BLACK,0,F+.95,D/2-.18,.02);

 /* ===== EXTERIOR ===== */
 // windows on the side walls
 [[-1,-2.6],[-1,1.6],[1,-2.6]].forEach(([k,z])=>[0,1].forEach(fl=>{const g=new THREE.Group();g.position.set(k*(W/2+.13),fl*F+1.2,z);g.rotation.y=k*Math.PI/2;B.add(g);box(g,1.6,1.9,.12,'#F7F2EA',0,0,0,.03);add(g,new THREE.PlaneGeometry(1.36,1.66),new THREE.MeshPhysicalMaterial({color:'#BFD6DE',roughness:.05,metalness:.1,emissive:'#FFE9C2',emissiveIntensity:.18}),0,.95,.07,false);box(g,.05,1.66,.05,'#F7F2EA',0,.12,.08,.01);box(g,1.36,.05,.05,'#F7F2EA',0,1.0,.08,.01);box(g,1.8,.1,.3,'#F7F2EA',0,-.08,.1,.02);
  if(fl===0){const pb=box(g,1.5,.3,.34,mat('#fff',{map:woodTex('#B98A5E',2,'wb')}),0,-.42,.28,.04);for(let i=0;i<6;i++)add(g,geo('wbf',()=>new THREE.SphereGeometry(.1,10,8)),mat(['#F4EFE6',P.rose,'#F0CF78'][i%3]),-.6+i*.24,-.04,.3);}}));
 // the entrance on the right side: a door with an awning, steps, planters, a bench, a bike
 {const g=new THREE.Group();g.position.set(W/2+.13,0,1.6);g.rotation.y=Math.PI/2;B.add(g);box(g,1.6,2.6,.14,BLACK,0,0,0,.03);add(g,new THREE.PlaneGeometry(1.3,2.3),new THREE.MeshPhysicalMaterial({color:'#C9DCE2',roughness:.05,emissive:'#FFE7BE',emissiveIntensity:.25}),0,1.18,.08,false);box(g,.04,.5,.06,'#C9A86A',.5,1.1,.1,.01);
  const aw=canvas(256,64,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#F9F9F7':P.sage;c.fillRect(i*w/8,0,w/8+1,h);}});const a=new THREE.Mesh(new THREE.BoxGeometry(2.2,.08,1.1),[mat('#F9F9F7'),mat('#F9F9F7'),new THREE.MeshStandardMaterial({map:aw}),mat('#F9F9F7'),mat('#F9F9F7'),mat('#F9F9F7')]);a.position.set(0,2.85,.5);a.rotation.x=.35;a.castShadow=true;g.add(a);
  for(let i=0;i<3;i++)box(g,2,.12,.4,'#E6DCCB',0,i*.0,.4+i*.4,.03).scale.y=1-i*.3;
  const sign=canvas(256,256,(c,w,h)=>{c.fillStyle='#262119';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.fillStyle='#F9F9F7';c.font=`800 40px ${FONT}`;c.textAlign='center';c.fillText('After',128,118);c.fillText('Harvest',128,162);});add(g,new THREE.CircleGeometry(.4,32),mat('#fff',{map:sign}),1.2,2.1,.1,false);
  [-1.25,1.25].forEach(x=>{box(g,.6,.6,.6,'#3A3842',x,0,.8,.06);plantPot(g,x,.6,.8,1.4,['#5E7F4C','#6F8F58','#4F6E40','#7C9A62'],'#3A3842');});}
 // roof terrace: deck, parapet, string lights, loungers, an umbrella, planters, the sign and a clear crystal cluster
 {const R=new THREE.Group();R.position.y=2*F+.45;B.add(R);const deck=woodTex('#C49A70',12,'deck');deck.repeat.set(4,2);add(R,rbox(W-.6,.06,D-.6,.02),mat('#fff',{map:deck,rough:.6}),0,.03,0,false);
  box(R,W+.5,.7,.25,'#E6DCCB',0,0,-D/2-.12,.06);box(R,.25,.7,D+.5,'#E6DCCB',-W/2-.12,0,0,.06);box(R,.25,.7,D+.5,'#E6DCCB',W/2+.12,0,0,.06);
  box(R,W+.5,.35,.2,'#E6DCCB',0,0,D/2+.1,.05);
  const pts=[];for(let i=0;i<=40;i++){const t=i/40;pts.push(new THREE.Vector3(-W/2+.4+t*(W-.8),2.2-Math.sin(t*Math.PI*4)**2*.4,0));}const cv=new THREE.CatmullRomCurve3(pts);add(R,new THREE.TubeGeometry(cv,80,.012,4),mat(BLACK),0,0,0,false);[-W/2+.4,-5,5,W/2-.4].forEach(x=>add(R,new THREE.CylinderGeometry(.04,.04,2.3,8),mat(BLACK),x,1.15,0));
  for(let i=0;i<=28;i++){const p=cv.getPoint(i/28);add(R,geo('sbulb',()=>new THREE.SphereGeometry(.07,10,8)),new THREE.MeshBasicMaterial({color:new THREE.Color(1.8,1.55,1.1)}),p.x,p.y-.09,0,false);}
  [[-9,1.6],[-7.2,1.6]].forEach(([x,z])=>{const l=new THREE.Group();l.position.set(x,.06,z);R.add(l);box(l,.8,.25,1.9,'#B98A5E',0,0,0,.04);box(l,.75,.14,1.3,'#F7F3EA',0,.25,.25,.06);const bk=box(l,.75,.12,.7,'#F7F3EA',0,.3,-.6,.06);bk.rotation.x=.6;});
  {const u=new THREE.Group();u.position.set(-8.1,.06,-1);R.add(u);add(u,new THREE.CylinderGeometry(.03,.03,2.4,8),mat('#F7F3EA'),0,1.2,0);const um=canvas(256,64,(c,w,h)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#F9F9F7':P.yolk;c.fillRect(i*w/8,0,w/8+1,h);}});add(u,new THREE.ConeGeometry(1.4,.5,16,1,true),new THREE.MeshStandardMaterial({map:um,side:THREE.DoubleSide,roughness:.8}),0,2.45,0);add(u,new THREE.CylinderGeometry(.45,.45,.06,24),mat('#F7F3EA'),0,.7,0);add(u,new THREE.CylinderGeometry(.04,.04,.7,8),mat(BLACK),0,.35,0);}
  for(let i=0;i<4;i++){box(R,1.6,.55,.6,mat('#fff',{map:woodTex('#B98A5E',2,'rp'),rough:.7}),-2+i*3.6,.06,-D/2+.7,.05);for(let k=0;k<6;k++)add(R,geo('rpl',()=>new THREE.SphereGeometry(.2,10,8)),mat(['#7F9A62','#93AE74','#6E8A55'][k%3]),-2.6+i*3.6+k*.24,.7+(k%2)*.1,-D/2+.7);}
  const t=canvas(1024,200,(c,w,h)=>{c.fillStyle='#262119';c.beginPath();c.roundRect(0,0,w,h,40);c.fill();c.font=`800 120px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle='#F9F9F7';c.fillText('Content studio',w/2,h/2+8);});
  const s=new THREE.Mesh(rbox(7.2,1.4,.26,.14),[mat('#262119'),mat('#262119'),mat('#262119'),mat('#262119'),new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:.03,roughness:.5}),mat('#262119')]);s.position.set(4,1.25,D/2-.2);s.castShadow=true;R.add(s);[-2.6,2.6].forEach(x=>box(R,.12,.6,.12,BLACK,4+x,0,D/2-.25,.02));
  const cr=new THREE.Group();cr.position.set(11.5,.06,-1.6);R.add(cr);A.crystals=[];for(let i=0;i<9;i++){const h=1.2+rnd()*2.2,r=.3+rnd()*.28;const m=crystalMat(['#E9E4F2','#F2EEF6','#E4ECF2'][i%3]);const c=add(cr,new THREE.CylinderGeometry(r,r,h,6),m,Math.cos(i*1.1)*.9,h/2,Math.sin(i*1.7)*.7);c.rotation.set((rnd()-.5)*.5,i,(rnd()-.5)*.5);add(c,new THREE.ConeGeometry(r,r*1.5,6),m,0,h/2+r*.75,0);A.crystals.push(c);}}

 // people anchors (B-local): seat = seated at a desk or on a chair; look = what they face when they turn
 A.spots={
  bodhi:{x:-10.6,y:0,z:2.55,ry:Math.PI,room:'film',shot:'back'},otis:{x:-13.3,y:0,z:.6,ry:Math.PI-.7,room:'film',shot:'front'},suki:{x:-6.4,y:.18,z:-3.0,ry:0,room:'film',seat:.62,shot:'front'},
  kofi:{x:7.2,y:0,z:-3.25,ry:Math.PI,room:'tech',stand:1,shot:'desk'},dash:{x:11.4,y:0,z:-3.25,ry:Math.PI,room:'tech',stand:1,shot:'desk'},
  pip:{x:-12.4,y:F,z:-3.15,ry:Math.PI,room:'slides',seat:.6,shot:'desk'},lotte:{x:-8.6,y:F,z:-3.15,ry:Math.PI,room:'slides',seat:.6,shot:'desk'},
  wren:{x:-2.6,y:F,z:-3.15,ry:Math.PI,room:'email',seat:.6,shot:'desk'},ines:{x:.2,y:F,z:-3.15,ry:Math.PI,room:'email',seat:.6,shot:'desk'},clem:{x:3.0,y:F,z:-3.15,ry:Math.PI,room:'email',seat:.6,shot:'desk'},
  noor:{x:9.4,y:F,z:-4.35,ry:Math.PI,room:'strategy',shot:'board'},remy:{x:8.2,y:F,z:-.85,ry:Math.PI,room:'strategy',seat:.6,shot:'table'},rocco:{x:11.8,y:F,z:-.85,ry:Math.PI,room:'strategy',seat:.6,shot:'table'},
  gus:{x:-1.4,y:0,z:-.3,ry:Math.PI,room:'lounge',walker:1,shot:'front'}};
 return A;}
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export {tx,screenMat,chair,plantPot,smallPlant,books,rug,pendant,track,softbox,camera,curtain,glassPane,windowWall,BLACK,WHITE};
