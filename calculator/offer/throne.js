// The throne: the creator's own palace. They sit on the throne for the whole launch and every piece of work is carried in
// to them to see. Open at the front like a dollhouse. From Thea's refs (inspo/throne/REFS.md): a cream and gold palace with
// a green mansard roof, oval dormers, statues and urns on the roof balustrade and a glass dome (refs 5, 12, 13); inside, a
// two-storey red velvet throne room with a crowned gold canopy, swagged drapes and tassels, crystal chandeliers, candelabra
// stands and a red Persian rug (refs 1 to 3); a grand stair with a green runner (ref 4); a pink Art Nouveau salon with a
// winter garden (ref 10); a gallery with the launch weeks hung as tapestries and a balcony over the roses; and the crew
// office, joined by a glass skybridge (ref 7) to a clock tower (ref 11).
// Behind the throne the cash stacks start on Day 2, when the offer is presented, and grow until the cart closes. They are
// a picture only: there is no dollar figure anywhere on this island.
import * as THREE from 'three';
import {rnd,canvas,woodTex,plasterTex,mat,geo,rbox,add,box} from './kit.js?v=1203093550';
import * as PL from './plants.js?v=1203093550';
import {tx,screenMat,rug,SCR} from './building.js?v=1203093550';
import {cityWindow,bookStack,framed,lamp,shelfBay,officeChair,macbook,ipad,chiavari,bust,cup} from './planning_in.js?v=1203093550';

export const W=30,D=11,F=4.6,BACK=-D/2,TOP=2*F;
export const ROOMS={
 stair:{name:'The grand stair',floor:0,x0:-15,x1:-6,blurb:'Where the team carries each piece of work in to you.'},
 throne:{name:'The throne room',floor:0,x0:-6,x1:6,blurb:'Your seat for the whole launch. Every draft comes to you here.'},
 salon:{name:'The review salon',floor:0,x0:6,x1:15,blurb:'Pages, emails and slides laid out for you to look over.'},
 gallery:{name:'The balcony gallery',floor:1,x0:-15,x1:-6,blurb:'Where your own invites get ready.'},
 office:{name:'The crew office',floor:1,x0:6,x1:15,blurb:'Where AfterHarvest keeps every island moving.'}};
const GOLD='#D9B45A',RED='#9E2430';const DS=THREE.DoubleSide;
const LIT="'Literata',serif",OLI="Olivera,'Literata',serif";
const glowM=(c,k=1)=>new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k)});
const GOLDM=mat(GOLD,{rough:.25,metalness:.8}),GILT=mat('#C29A45',{rough:.32,metalness:.75}),VEL=mat('#A3212E',{rough:.95}),VELD=mat('#741621',{rough:.95});
const velM=c=>mat(c,{rough:.95});
const wall=(p,w,h,x,y,z,ry,tex,rough=.8)=>{const m=add(p,new THREE.PlaneGeometry(w,h),mat('#fff',{map:tex,rough}),x,y+h/2,z,false);m.rotation.y=ry;return m;};

/* ---------------- textures ---------------- */
const VIEW={};
// what you see out of every window: a pink and blue morning over the rose garden, cypress, clipped hedges and a path
function gardenView(seed=1){if(VIEW[seed])return VIEW[seed];let s=seed*7919+11;const r=()=>((s=(s*9301+49297)%233280)/233280);
 return VIEW[seed]=canvas(256,384,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#B9CFEC');g.addColorStop(.4,'#F5D8DE');g.addColorStop(.6,'#FBE6CE');g.addColorStop(1,'#FBE6CE');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<5;i++){const x=r()*w,y=30+r()*110;c.fillStyle='rgba(255,255,255,.6)';for(let k=0;k<5;k++){c.beginPath();c.arc(x+k*14-28,y+Math.sin(k)*5,11+r()*10,0,7);c.fill();}}
  c.fillStyle='#A9C092';for(let x=-10;x<w+20;x+=18){c.beginPath();c.arc(x,h*.6,13+r()*12,0,7);c.fill();}c.fillStyle='#8DAE7C';c.fillRect(0,h*.6,w,h);
  for(let i=0;i<4;i++){const x=16+r()*(w-32);c.fillStyle='#4E7A4A';c.beginPath();c.ellipse(x,h*.53,8,44,0,0,7);c.fill();}
  c.fillStyle='#EBDDC6';c.beginPath();c.moveTo(w*.4,h);c.lineTo(w*.47,h*.64);c.lineTo(w*.53,h*.64);c.lineTo(w*.6,h);c.fill();
  c.fillStyle='#5E8A48';for(let k=0;k<4;k++){const y=h*.68+k*30;c.fillRect(0,y,w*.38-k*6,9);c.fillRect(w*.62+k*6,y,w,9);}
  for(let i=0;i<110;i++){c.fillStyle=['#F2A9B8','#E46A80','#FFF4F0','#F7C9A8'][i%4];c.beginPath();c.arc(r()*w,h*.66+r()*h*.34,2.6,0,7);c.fill();}});}
const T={};
function texs(){if(T.ok)return T;T.ok=1;
 T.check=canvas(256,256,(c,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){c.fillStyle=(x+y)%2?'#2B282A':'#F4EFE6';c.fillRect(x*32,y*32,32,32);}c.strokeStyle='rgba(201,162,75,.6)';c.lineWidth=1.5;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.stroke();c.beginPath();c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke();}},{rep:[3,3.7]});
 T.persian=canvas(384,576,(c,w,h)=>{c.fillStyle='#8E1D26';c.fillRect(0,0,w,h);c.fillStyle='#1F2A44';c.fillRect(14,14,w-28,h-28);c.fillStyle='#8E1D26';c.fillRect(44,44,w-88,h-88);
  for(let i=0;i<20;i++){const y=26+i*(h-52)/20;for(const x of [29,w-29]){c.fillStyle=i%2?'#E2B65C':'#C9473E';c.beginPath();c.ellipse(x,y+12,8,10,0,0,7);c.fill();}}
  for(let i=0;i<12;i++){const x=26+i*(w-52)/12;for(const y of [29,h-29]){c.fillStyle=i%2?'#E2B65C':'#C9473E';c.beginPath();c.ellipse(x+14,y,10,8,0,0,7);c.fill();}}
  for(let i=0;i<160;i++){const x=60+rnd()*(w-120),y=60+rnd()*(h-120);c.fillStyle=['#B23A3A','#6E1520','#D9A55A','#2E3A5C'][i%4];c.globalAlpha=.55;c.beginPath();c.moveTo(x,y-7);c.lineTo(x+5,y);c.lineTo(x,y+7);c.lineTo(x-5,y);c.fill();}c.globalAlpha=1;
  for(const [x,y] of [[48,48],[w-48,48],[48,h-48],[w-48,h-48]]){c.fillStyle='#1F2A44';c.beginPath();c.arc(x,y,60,0,7);c.fill();c.fillStyle='#E2B65C';c.beginPath();c.arc(x,y,12,0,7);c.fill();}
  const cx=w/2,cy=h/2;c.fillStyle='#1F2A44';c.beginPath();c.ellipse(cx,cy,92,140,0,0,7);c.fill();c.fillStyle='#E2B65C';c.beginPath();c.ellipse(cx,cy,72,116,0,0,7);c.fill();c.fillStyle='#8E1D26';c.beginPath();c.ellipse(cx,cy,60,100,0,0,7);c.fill();
  for(let k=0;k<12;k++){const a=k/12*Math.PI*2;c.fillStyle=k%2?'#E2B65C':'#F2E6CC';c.beginPath();c.ellipse(cx+Math.cos(a)*36,cy+Math.sin(a)*58,10,16,a,0,7);c.fill();}
  c.fillStyle='#F2E6CC';c.beginPath();c.arc(cx,cy,16,0,7);c.fill();c.strokeStyle='#E2B65C';c.lineWidth=4;c.strokeRect(10,10,w-20,h-20);c.strokeRect(48,48,w-96,h-96);});
 T.damask=canvas(128,128,(c,w,h)=>{c.fillStyle='#8A1C28';c.fillRect(0,0,w,h);c.fillStyle='rgba(196,74,74,.55)';
  const fl=(x,y)=>{c.beginPath();c.moveTo(x,y-26);c.bezierCurveTo(x+18,y-10,x+14,y+10,x,y+26);c.bezierCurveTo(x-14,y+10,x-18,y-10,x,y-26);c.fill();c.beginPath();c.arc(x,y-31,5,0,7);c.fill();for(const k of [-1,1]){c.beginPath();c.ellipse(x+k*14,y+8,10,5,k*.6,0,7);c.fill();}};
  fl(32,40);fl(96,104);fl(96,-24);fl(32,168);c.fillStyle='rgba(226,182,92,.7)';for(const [x,y] of [[96,40],[32,104],[0,40],[128,40]]){c.beginPath();c.arc(x,y,3,0,7);c.fill();}},{rep:[4,5]});
 // the throne room's back wall, 12 m by 9.2 m: marble dado, gilded panels, fluted pilasters, a frieze at the upper floor and a gold cornice
 T.tWall=canvas(960,736,(c,w,h)=>{const m=80,Y=y=>h-y*m;c.fillStyle='#F5EDDD';c.fillRect(0,0,w,h);
  c.fillStyle='#E7DCCB';c.fillRect(0,Y(.95),w,.95*m);c.fillStyle='#C9A24B';c.fillRect(0,Y(.98),w,4);c.fillRect(0,Y(.14),w,3);
  c.strokeStyle='#C9A24B';c.lineWidth=4;for(const [x0,x1] of [[.55,2.85],[9.15,11.45]]){c.strokeRect(x0*m,Y(F-.75),(x1-x0)*m,(F-.75-1.25)*m);c.lineWidth=2;c.strokeRect(x0*m+10,Y(F-.75)+10,(x1-x0)*m-20,(F-.75-1.25)*m-20);c.lineWidth=4;
   c.strokeRect(x0*m,Y(TOP-.85),(x1-x0)*m,(TOP-.85-F-.25)*m);}
  c.fillStyle='#EAD9B6';c.fillRect(0,Y(F+.05),w,.55*m);c.strokeStyle='#C9A24B';c.lineWidth=3;for(let x=12;x<w;x+=42){c.beginPath();c.arc(x,Y(F-.22),12,0,7);c.stroke();c.beginPath();c.moveTo(x+12,Y(F-.22));c.lineTo(x+30,Y(F-.22));c.stroke();}
  const g=c.createLinearGradient(0,0,0,.6*m);g.addColorStop(0,'#A9842F');g.addColorStop(.5,'#F0D58A');g.addColorStop(1,'#B8902E');c.fillStyle=g;c.fillRect(0,0,w,.6*m);
  for(const x of [.35,3.15,8.85,11.65]){const px=x*m-16;const pg=c.createLinearGradient(px,0,px+32,0);pg.addColorStop(0,'#E3CE9C');pg.addColorStop(.5,'#FBF3E0');pg.addColorStop(1,'#E3CE9C');c.fillStyle=pg;c.fillRect(px,Y(TOP-.6),32,(TOP-.6-.95)*m);
   c.strokeStyle='rgba(169,132,47,.45)';c.lineWidth=2;for(let k=6;k<32;k+=7){c.beginPath();c.moveTo(px+k,Y(TOP-.9));c.lineTo(px+k,Y(1.2));c.stroke();}c.fillStyle='#C9A24B';c.fillRect(px-6,Y(TOP-.6),44,14);c.fillRect(px-6,Y(1.1),44,12);}});
 T.salon=canvas(720,336,(c,w,h)=>{c.fillStyle='#F2CACB';c.fillRect(0,0,w,h);c.fillStyle='#F8E3DF';c.fillRect(0,h-72,w,72);c.strokeStyle='#FFFFFF';c.lineCap='round';
  for(let i=0;i<5;i++){const x=40+i*160;c.lineWidth=5;c.beginPath();c.moveTo(x,h-72);c.bezierCurveTo(x-30,h-170,x+60,h-200,x+20,40);c.stroke();c.beginPath();c.moveTo(x+20,40);c.bezierCurveTo(x+40,20,x+90,30,x+80,70);c.stroke();
   c.lineWidth=3;c.beginPath();c.moveTo(x+20,h-72);c.bezierCurveTo(x+70,h-150,x+10,h-220,x+60,h-280);c.stroke();c.fillStyle='#E49AA8';c.beginPath();c.arc(x+80,72,7,0,7);c.fill();c.beginPath();c.arc(x+60,h-280,5,0,7);c.fill();}
  c.fillStyle='#C9A24B';c.fillRect(0,h-74,w,3);c.fillRect(0,0,w,6);for(let x=20;x<w;x+=60){c.strokeStyle='#E9B3BA';c.lineWidth=2;c.strokeRect(x,h-58,40,40);}},{rep:[1,1]});
 const panel=(base,line,wm,hm,dado)=>canvas(Math.round(wm*48),Math.round(hm*48),(c,w,h)=>{const m=48;c.fillStyle=base;c.fillRect(0,0,w,h);c.fillStyle=dado;c.fillRect(0,h-.9*m,w,.9*m);c.strokeStyle=line;c.lineWidth=3;
  const n=Math.max(1,Math.round(wm/1.5)),pw=w/n;for(let i=0;i<n;i++){c.strokeRect(i*pw+10,h-.9*m+9,pw-20,.9*m-18);c.strokeRect(i*pw+10,18,pw-20,h-.9*m-36);c.lineWidth=1.5;c.strokeRect(i*pw+18,26,pw-36,h-.9*m-52);c.lineWidth=3;}
  c.fillStyle=line;c.fillRect(0,h-.9*m-4,w,4);c.fillRect(0,0,w,7);});
 T.stairW=panel('#F5EDDE','#C9A24B',9,F,'#E4D6C0');T.stairBack=panel('#F5EDDE','#C9A24B',9,TOP,'#E4D6C0');T.galW=panel('#E4E8DA','#C9A24B',9,F,'#D5DCC8');T.offW=panel('#F3EEE4','#9C7A3C',9,F,'#7A4E32');
 T.side=panel('#F5EDDE','#C9A24B',11,F,'#E4D6C0');T.part=panel('#F5EDDE','#C9A24B',4.4,F-.42,'#E4D6C0');T.partS=panel('#F6DCDA','#C9A24B',4.4,F-.42,'#F8E3DF');T.partG=panel('#E4E8DA','#C9A24B',3.5,TOP-F,'#D5DCC8');T.partO=panel('#F3EEE4','#9C7A3C',3.5,TOP-F,'#7A4E32');T.sideG=panel('#E4E8DA','#C9A24B',11,F,'#D5DCC8');T.sideO=panel('#F3EEE4','#9C7A3C',11,F,'#7A4E32');
 T.coffer=canvas(256,256,(c,w,h)=>{c.fillStyle='#F6EFE2';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=64)for(let x=0;x<w;x+=64){c.fillStyle='#EFE3CC';c.fillRect(x+8,y+8,48,48);c.strokeStyle='#C9A24B';c.lineWidth=2;c.strokeRect(x+8,y+8,48,48);c.fillStyle='#D9B45A';c.beginPath();c.arc(x+32,y+32,5,0,7);c.fill();}},{rep:[2.5,3]});
 T.lay=canvas(256,192,(c,w,h)=>{c.fillStyle='#FFF6E4';c.fillRect(0,0,w,h);c.strokeStyle='rgba(176,140,60,.8)';c.lineWidth=3;for(let x=0;x<=w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke();}for(let y=0;y<=h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke();}
  c.strokeStyle='rgba(200,120,130,.7)';c.lineWidth=4;c.beginPath();c.ellipse(w/2,h/2,70,50,0,0,7);c.stroke();for(let k=0;k<8;k++){const a=k/8*Math.PI*2;c.fillStyle=['rgba(240,170,180,.6)','rgba(190,215,170,.6)'][k%2];c.beginPath();c.ellipse(w/2+Math.cos(a)*70,h/2+Math.sin(a)*50,12,8,a,0,7);c.fill();}},{srgb:true});
 T.ceil=canvas(768,704,(c,w,h)=>{c.fillStyle='#F4EAD6';c.fillRect(0,0,w,h);const cx=w/2,cy=h/2-.6*64;
  const g=c.createRadialGradient(cx,cy,60,cx,cy,330);g.addColorStop(0,'#CFE0F2');g.addColorStop(.55,'#F3D9DF');g.addColorStop(.8,'#F7E2C8');g.addColorStop(1,'rgba(244,234,214,0)');c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,340,300,0,0,7);c.fill();
  for(let i=0;i<16;i++){const a=rnd()*Math.PI*2,r=230+rnd()*60;c.fillStyle='rgba(255,255,255,.75)';for(let k=0;k<4;k++){c.beginPath();c.arc(cx+Math.cos(a)*r+k*12,cy+Math.sin(a)*r*.85+Math.sin(k)*6,14+rnd()*10,0,7);c.fill();}}
  c.strokeStyle='#C9A24B';c.lineWidth=10;c.beginPath();c.ellipse(cx,cy,345,305,0,0,7);c.stroke();c.lineWidth=3;c.beginPath();c.ellipse(cx,cy,360,320,0,0,7);c.stroke();
  for(let k=0;k<24;k++){const a=k/24*Math.PI*2;c.fillStyle='#D9B45A';c.beginPath();c.arc(cx+Math.cos(a)*345,cy+Math.sin(a)*305,7,0,7);c.fill();}
  for(const [x,y] of [[50,50],[w-50,50],[50,h-50],[w-50,h-50]]){c.fillStyle='#E8D3A6';c.beginPath();c.arc(x,y,36,0,7);c.fill();c.strokeStyle='#B8902E';c.lineWidth=3;c.stroke();for(let k=0;k<8;k++){const a=k/8*Math.PI*2;c.beginPath();c.ellipse(x+Math.cos(a)*20,y+Math.sin(a)*20,9,4,a,0,7);c.stroke();}}
  c.strokeStyle='#C9A24B';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20);});
 T.slate=canvas(128,128,(c,w,h)=>{c.fillStyle='#4C7A67';c.fillRect(0,0,w,h);for(let r=0;r<5;r++)for(let k=-1;k<7;k++){const x=k*22+(r%2)*11,y=r*28;c.fillStyle=['#5A8C76','#4F806B','#62957F'][(r+k+9)%3];c.beginPath();c.arc(x+11,y+14,11,0,Math.PI);c.lineTo(x,y);c.lineTo(x+22,y);c.fill();c.strokeStyle='rgba(40,70,58,.6)';c.lineWidth=1.5;c.beginPath();c.arc(x+11,y+14,11,0,Math.PI);c.stroke();}});
 T.stone=canvas(256,256,(c,w,h)=>{c.fillStyle='#F2EADB';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=40){c.fillStyle='rgba(150,130,100,.3)';c.fillRect(0,y,w,3);for(let x=((y/40)%2)*70;x<w;x+=140)c.fillRect(x,y,3,40);}for(let i=0;i<400;i++){c.fillStyle='rgba(140,120,90,.06)';c.fillRect(rnd()*w,rnd()*h,2,2);}});
 T.note=canvas(128,64,(c,w,h)=>{c.fillStyle='#D5E3C6';c.fillRect(0,0,w,h);c.strokeStyle='#5F8457';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10);c.fillStyle='#A9C59A';c.beginPath();c.ellipse(w*.5,h*.5,15,20,0,0,7);c.fill();c.strokeStyle='#5F8457';c.lineWidth=2;c.stroke();
  for(let y=12;y<h-8;y+=6){c.fillStyle='rgba(95,132,87,.28)';c.fillRect(12,y,24,2);c.fillRect(w-36,y,24,2);}c.fillStyle='#EAD59A';c.fillRect(w*.4,0,w*.2,h);c.strokeStyle='#B8902E';c.lineWidth=2;c.strokeRect(w*.4,1,w*.2,h-2);});
 T.mirror=canvas(128,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#EDE3DA');g.addColorStop(.45,'#CFC7C2');g.addColorStop(.55,'#F6F0EA');g.addColorStop(1,'#BDB4AE');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.moveTo(10,h*.7);c.lineTo(60,h*.18);c.lineTo(82,h*.18);c.lineTo(32,h*.7);c.fill();c.fillStyle='rgba(160,50,60,.2)';c.fillRect(0,h*.64,w,h*.36);});
 T.feather=canvas(64,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(120,150,70,.9)';c.beginPath();c.ellipse(32,60,26,58,0,0,7);c.fill();for(const [r,col] of [[22,'#2E7A6A'],[16,'#2A4E9A'],[10,'#1C2A5A'],[5,'#D9B45A']]){c.fillStyle=col;c.beginPath();c.ellipse(32,40,r,r*1.25,0,0,7);c.fill();}},{srgb:true});
 T.blooms=canvas(256,256,(c,w,h)=>{c.fillStyle='#5E8A48';c.fillRect(0,0,w,h);for(let i=0;i<260;i++){const x=rnd()*w,y=rnd()*h,r=7+rnd()*9;c.fillStyle=['#F4B6C2','#FFF4F0','#E46A80','#F7D0B8','#D9707A'][i%5];c.beginPath();c.arc(x,y,r,0,7);c.fill();c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(x-r*.3,y-r*.3,r*.35,0,7);c.fill();}});
 return T;}
const cardT=(fn,w=512,h=320)=>canvas(w,h,fn);
// a framed landscape for the walls (gardens, the sea, the palace from afar; never a person)
const LAND={};function landscape(i){if(LAND[i])return LAND[i];return LAND[i]=canvas(256,192,(c,w,h)=>{const sk=[['#BCD3EC','#F4D9DE'],['#F3C9A8','#F8E8D0'],['#C9DCEB','#EEF2F4'],['#E8B9C4','#F6E3D2']][i%4];const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,sk[0]);g.addColorStop(.6,sk[1]);c.fillStyle=g;c.fillRect(0,0,w,h);
 c.fillStyle=['#7E9E72','#5E7A9A','#8DAE7C','#6E8A5E'][i%4];c.beginPath();c.moveTo(0,h*.62);for(let x=0;x<=w;x+=16)c.lineTo(x,h*.62-Math.sin(x*.03+i)*14-(i%2?x*.05:0));c.lineTo(w,h);c.lineTo(0,h);c.fill();
 if(i%3===0){c.fillStyle='#F6EEDF';c.fillRect(w*.55,h*.46,46,24);c.fillStyle='#4F7F6C';c.fillRect(w*.53,h*.42,52,8);c.beginPath();c.arc(w*.55+23,h*.42,9,Math.PI,0);c.fill();}
 for(let k=0;k<5;k++){c.fillStyle='#4E7A4A';c.beginPath();c.ellipse(20+k*50+(i*13%20),h*.66,5,20,0,0,7);c.fill();}
 c.fillStyle='rgba(255,255,255,.12)';c.fillRect(0,0,w,h);});}

/* ---------------- shared pieces ---------------- */
const BAL=()=>geo('thbal',()=>new THREE.LatheGeometry([[0,0],[.055,0],[.055,.04],[.035,.07],[.03,.13],[.058,.24],[.062,.3],[.042,.41],[.028,.5],[.036,.57],[.052,.6],[.052,.64],[0,.64]].map(p=>new THREE.Vector2(p[0],p[1])),10));
// a balustrade along any straight runs: one instanced draw for all the balusters, plus a rail and a base on each run
function balustrade(p,segs,y,m,{h=.9,gap=.22,base=true}={}){let n=0;const L=[];for(const [x0,z0,x1,z1] of segs){const len=Math.hypot(x1-x0,z1-z0),k=Math.max(1,Math.round(len/gap));L.push([x0,z0,x1,z1,len,k]);n+=k;}
 const im=new THREE.InstancedMesh(BAL(),m,n);const o=new THREE.Object3D();let i=0;const s=(h-.14)/.64;
 for(const [x0,z0,x1,z1,len,k] of L){for(let j=0;j<k;j++){const f=(j+.5)/k;o.position.set(x0+(x1-x0)*f,y+.06,z0+(z1-z0)*f);o.scale.set(1,s,1);o.updateMatrix();im.setMatrixAt(i++,o.matrix);}
  const ry=-Math.atan2(z1-z0,x1-x0);const r=add(p,new THREE.BoxGeometry(len+.08,.08,.15),m,(x0+x1)/2,y+h-.04,(z0+z1)/2,false);r.rotation.y=ry;if(base){const b=add(p,new THREE.BoxGeometry(len+.08,.07,.17),m,(x0+x1)/2,y+.035,(z0+z1)/2,false);b.rotation.y=ry;}}
 im.castShadow=false;im.receiveShadow=true;im.frustumCulled=false;p.add(im);return im;}
function archShape(w,h){const r=w/2,s=new THREE.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,Math.PI,false);s.closePath();return s;}
function archGeo(w,h){const g=new THREE.ShapeGeometry(archShape(w,h),20),ps=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<ps.count;i++)uv.setXY(i,(ps.getX(i)+w/2)/w,ps.getY(i)/h);return g;}
function crown(p,x,y,z,s,ruby){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 add(g,geo('crband',()=>new THREE.CylinderGeometry(1,1,.36,28,1,true)),mat(GOLD,{rough:.25,metalness:.8,side:DS}),0,.18,0,false);add(g,geo('crrim',()=>{const q=new THREE.TorusGeometry(1,.07,8,28);q.rotateX(Math.PI/2);return q;}),GOLDM,0,0,0,false);
 add(g,geo('crcap',()=>{const q=new THREE.SphereGeometry(.95,18,10,0,Math.PI*2,0,Math.PI/2);q.scale(1,.75,1);return q;}),VEL,0,.3,0,false);
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(g,geo('crpt',()=>new THREE.ConeGeometry(.16,.55,8)),GOLDM,Math.cos(a),.62,Math.sin(a),false);add(g,geo('crpl',()=>new THREE.SphereGeometry(.09,10,8)),mat('#FBF7EE',{rough:.2}),Math.cos(a),.93,Math.sin(a),false);}
 for(let i=0;i<2;i++){const ar=add(g,geo('crarc',()=>new THREE.TorusGeometry(1,.055,6,20,Math.PI)),GOLDM,0,.35,0,false);ar.rotation.y=i*Math.PI/2;ar.scale.y=.82;}
 add(g,geo('crorb',()=>new THREE.SphereGeometry(.17,14,10)),GOLDM,0,1.32,0,false);box(g,.06,.34,.06,GOLDM,0,1.42,0,.01);box(g,.22,.06,.06,GOLDM,0,1.6,0,.01);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;add(g,geo('crj',()=>new THREE.SphereGeometry(.075,8,6)),mat(i%2?'#B0182E':'#1E7A52',{rough:.15,metalness:.2}),Math.cos(a)*1.02,.18,Math.sin(a)*1.02,false);}
 return g;}
function candle(p,x,y,z,A,h=.22){add(p,geo('cdb',()=>new THREE.CylinderGeometry(.05,.07,.04,12)),GILT,x,y+.02,z,false);add(p,geo('cds',()=>new THREE.CylinderGeometry(.015,.02,.22,8)),GILT,x,y+.13,z,false);add(p,geo('cdc',()=>new THREE.CylinderGeometry(.045,.04,.04,12)),GILT,x,y+.25,z,false);
 add(p,geo('cdw'+h,()=>new THREE.CylinderGeometry(.022,.022,h,10)),mat('#FBF5E8',{rough:.6}),x,y+.27+h/2,z,false);const f=add(p,geo('cdf',()=>{const q=new THREE.SphereGeometry(.025,8,6);q.scale(1,2.2,1);return q;}),glowM('#FFC46A',2.2),x,y+.3+h,z,false);if(A)A.flames.push(f);return f;}
function bouquet(p,x,y,z,s=1,cols=['#F4B6C2','#FFF4F0','#E46A80','#F7D0B8'],urn=GILT){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 add(g,geo('urn',()=>new THREE.LatheGeometry([[0,0],[.12,0],[.1,.04],[.08,.1],[.16,.22],[.18,.32],[.14,.4],[.17,.44],[0,.44]].map(q=>new THREE.Vector2(q[0],q[1])),16)),urn,0,0,0);
 for(let i=0;i<26;i++){const a=rnd()*Math.PI*2,r=rnd()*.28,hh=.5+rnd()*.32-r*.5;add(g,geo('blm',()=>new THREE.SphereGeometry(.06,10,8)),mat(cols[i%cols.length],{rough:.8}),Math.cos(a)*r,hh,Math.sin(a)*r,false);}
 for(let i=0;i<12;i++){const a=rnd()*Math.PI*2;const l=add(g,geo('blf',()=>{const q=new THREE.SphereGeometry(.05,8,6);q.scale(.6,.2,1.6);return q;}),mat('#6F9C52',{rough:.8}),Math.cos(a)*.3,.5+rnd()*.15,Math.sin(a)*.3,false);l.rotation.y=-a;}
 return g;}
function velChair(p,x,y,z,ry,col='#A3212E'){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
 for(const a of [-1,1])for(const b of [-1,1])add(g,geo('vcl',()=>new THREE.CylinderGeometry(.022,.032,.4,8)),GILT,a*.21,.2,b*.19);
 box(g,.54,.07,.5,GILT,0,.37,0,.02);add(g,rbox(.5,.1,.46,.05),velM(col),0,.48,.01);
 add(g,geo('vcb',()=>{const q=new THREE.CylinderGeometry(.22,.22,.06,24);q.rotateX(Math.PI/2);q.scale(1,1.3,1);return q;}),velM(col),0,.92,-.22);
 add(g,geo('vcr',()=>{const q=new THREE.TorusGeometry(.23,.022,6,28);q.scale(1,1.3,1);return q;}),GILT,0,.92,-.22,false);for(const a of [-1,1])box(g,.035,.36,.035,GILT,a*.2,.42,-.22,.01);
 return g;}
function sideTable(p,x,y,z,top='#fff'){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);add(g,geo('stt',()=>new THREE.CylinderGeometry(.28,.28,.04,24)),mat('#F3EEE6',{rough:.2}),0,.68,0);add(g,geo('stp',()=>new THREE.CylinderGeometry(.03,.05,.64,10)),GILT,0,.33,0);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const l=add(g,geo('stl',()=>new THREE.BoxGeometry(.04,.03,.3)),GILT,Math.cos(a)*.13,.03,Math.sin(a)*.13,false);l.rotation.y=-a+Math.PI/2;}return g;}
function featherVase(p,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);add(g,geo('fvase',()=>new THREE.LatheGeometry([[0,0],[.08,0],[.1,.08],[.07,.22],[.05,.3],[.07,.36],[0,.36]].map(q=>new THREE.Vector2(q[0],q[1])),14)),mat('#1E5A6A',{rough:.2,metalness:.3}),0,0,0);
 const fm=new THREE.MeshStandardMaterial({map:texs().feather,transparent:true,alphaTest:.3,side:DS,roughness:.6});
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2,lean=.25+rnd()*.2,len=.7+rnd()*.25;const st=new THREE.Group();st.position.set(0,.3,0);st.rotation.set(Math.cos(a)*lean,0,Math.sin(a)*lean);g.add(st);add(st,geo('fst',()=>new THREE.CylinderGeometry(.004,.004,1,4)),mat('#8A7A4A'),0,len/2,0,false).scale.y=len;const e=add(st,geo('fey',()=>new THREE.PlaneGeometry(.12,.24)),fm,0,len+.06,0,false);e.rotation.y=a;}
 return g;}
function chandelier(p,x,y,z,s,A,chain=1){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);p.add(g);
 add(g,geo('chc',()=>new THREE.CylinderGeometry(.012,.012,1,4)),GOLDM,0,chain/2+.9,0,false).scale.y=chain;
 add(g,geo('chs',()=>new THREE.CylinderGeometry(.04,.06,.9,10)),GOLDM,0,.45,0,false);
 const rings=[[.95,0],[.68,.34],[.4,.64],[.2,.86]];for(const [r,h] of rings)add(g,geo('chr'+r,()=>{const q=new THREE.TorusGeometry(r,.025,6,32);q.rotateX(Math.PI/2);return q;}),GOLDM,0,h,0,false);
 const cand=geo('chcb',()=>new THREE.CylinderGeometry(.02,.02,.12,8)),bulb=geo('chbl',()=>{const q=new THREE.SphereGeometry(.04,8,6);q.scale(1,1.6,1);return q;});const bm=glowM('#FFD9A0',2.0),cm=mat('#FBF5E8');
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;add(g,cand,cm,Math.cos(a)*.95,.07,Math.sin(a)*.95,false);add(g,bulb,bm,Math.cos(a)*.95,.17,Math.sin(a)*.95,false);}
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3;add(g,cand,cm,Math.cos(a)*.4,.71,Math.sin(a)*.4,false);add(g,bulb,bm,Math.cos(a)*.4,.81,Math.sin(a)*.4,false);}
 const cr=new THREE.MeshStandardMaterial({color:'#F4F8FA',emissive:'#FFF0D4',emissiveIntensity:.55,roughness:.05,metalness:.2,transparent:true,opacity:.88});
 const drop=geo('chdrop',()=>{const q=new THREE.OctahedronGeometry(.035);q.scale(1,1.8,1);return q;});const N=160;const im=new THREE.InstancedMesh(drop,cr,N);const o=new THREE.Object3D();let n=0;
 for(const [r,h] of rings)for(let k=0;k<Math.round(r*34)&&n<N;k++){const a=k/Math.round(r*34)*Math.PI*2;for(let j=0;j<2&&n<N;j++){o.position.set(Math.cos(a)*r,h-.06-j*.09,Math.sin(a)*r);o.updateMatrix();im.setMatrixAt(n++,o.matrix);}}
 im.count=n;im.frustumCulled=false;im.castShadow=false;g.add(im);
 add(g,geo('chfin',()=>{const q=new THREE.SphereGeometry(.1,12,10);q.scale(1,1.6,1);return q;}),cr,0,-.12,0,false);
 if(A)A.chands.push(g);return g;}
function torchere(p,x,y,z,A){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const l=add(g,geo('tcl',()=>new THREE.BoxGeometry(.05,.05,.42)),GILT,Math.cos(a)*.18,.06,Math.sin(a)*.18,false);l.rotation.y=-a+Math.PI/2;add(g,geo('tcf',()=>new THREE.SphereGeometry(.05,8,6)),GOLDM,Math.cos(a)*.36,.05,Math.sin(a)*.36,false);}
 add(g,geo('tcp',()=>new THREE.CylinderGeometry(.04,.07,1.9,12)),GILT,0,1.05,0);for(const h of [.5,1.2,1.85])add(g,geo('tck',()=>new THREE.SphereGeometry(.08,12,8)),GOLDM,0,h,0,false);
 add(g,geo('tct',()=>new THREE.CylinderGeometry(.34,.18,.08,20)),GILT,0,2.04,0);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const cx=i===4?0:Math.cos(a)*.26,cz=i===4?0:Math.sin(a)*.26;candle(g,cx,2.06+(i===4?.08:0),cz,A,.2);}return g;}
function giltMirror(p,x,y,z,w,h,ry){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
 add(g,archGeo(w,h),mat('#fff',{map:texs().mirror,rough:.12,metalness:.35}),0,0,.03,false);
 const sh=archShape(w+.2,h+.1),hole=new THREE.Path();{const r=w/2;hole.moveTo(-r,0);hole.lineTo(r,0);hole.lineTo(r,h-r);hole.absarc(0,h-r,r,0,Math.PI,false);hole.closePath();}sh.holes.push(hole);
 const fr=add(g,new THREE.ExtrudeGeometry(sh,{depth:.08,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:20}),GILT,0,-.05,0,false);
 const crest=add(g,geo('mcrest',()=>new THREE.TorusGeometry(.22,.04,6,16,Math.PI)),GOLDM,0,h+.08,.06,false);add(g,geo('mcrb',()=>new THREE.SphereGeometry(.07,10,8)),GOLDM,0,h+.32,.06,false);for(const s of [-1,1])add(g,geo('mscr',()=>new THREE.TorusGeometry(.1,.03,6,12)),GOLDM,s*(w/2+.06),h*.62,.06,false);
 return g;}
function consoleTable(p,x,y,z,w,ry,A){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);box(g,w,.06,.42,mat('#F3EEE6',{rough:.18}),0,.8,0,.01);box(g,w-.08,.12,.36,GILT,0,.68,0,.01);
 for(const s of [-1,1]){const l=add(g,geo('cnl',()=>{const q=new THREE.CylinderGeometry(.025,.04,.68,8);return q;}),GILT,s*(w/2-.12),.34,.08);l.rotation.z=s*.12;add(g,geo('cnf',()=>new THREE.SphereGeometry(.045,8,6)),GOLDM,s*(w/2-.08),.03,.08,false);}
 box(g,w-.3,.04,.3,GILT,0,.12,0,.01);return g;}
function easel(p,x,y,z,ry,tex,w=1,h=.7){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);
 for(const s of [-1,1]){const l=add(g,geo('esl',()=>new THREE.CylinderGeometry(.02,.025,1.9,8)),GILT,s*.32,.92,0,false);l.rotation.z=s*.16;}const bl=add(g,geo('esb',()=>new THREE.CylinderGeometry(.02,.025,1.9,8)),GILT,0,.9,-.3,false);bl.rotation.x=-.32;
 box(g,w+.08,.05,.12,GILT,0,.82,.08,.01);box(g,w+.06,h+.06,.04,GILT,0,.86,.04,.01);add(g,new THREE.PlaneGeometry(w,h),screenMat(tex,320,220),0,.86+h/2+.03,.065,false);return g;}

/* ======================================================================================================== */
function sconce(p,x,y,z,s,A){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=s*Math.PI/2;p.add(g);
 add(g,geo('scp',()=>{const q=new THREE.CylinderGeometry(.09,.09,.03,16);q.rotateX(Math.PI/2);q.scale(1,1.7,1);return q;}),GOLDM,0,0,.02,false);
 for(const k of [-1,1]){const a=add(g,geo('sca',()=>new THREE.TorusGeometry(.13,.014,6,12,Math.PI)),GOLDM,k*.13,-.04,.12,false);a.rotation.set(0,0,Math.PI);add(g,geo('scc',()=>new THREE.CylinderGeometry(.05,.04,.04,12)),GOLDM,k*.26,-.04,.12,false);candle(g,k*.26,-.02,.12,A,.14);}}
export function buildThrone(B){const X=tx();const t=texs();const A={chands:[],flames:[],cash:null,cashN:0,day:-1,lamps:[],caps:[]};
 const cream=mat('#F6F0E4',{rough:.55}),plaster=mat('#F4EDE0',{map:plasterTex('#F4EDE0'),bump:.05}),stoneM=mat('#fff',{map:t.stone,rough:.7,bump:.08}),
  marble=mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#F4F0EA';c.fillRect(0,0,w,h);c.strokeStyle='rgba(150,140,140,.3)';for(let i=0;i<14;i++){c.lineWidth=.8+rnd()*2;c.beginPath();c.moveTo(rnd()*w,0);c.bezierCurveTo(rnd()*w,h*.3,rnd()*w,h*.6,rnd()*w,h);c.stroke();}}),rough:.18}),
  walnut=mat('#fff',{map:woodTex('#6E4630',3,'thwal'),rough:.4}),runner=mat('#2F5A44',{rough:.95}),ink=mat('#1E1C1E',{rough:.4,metalness:.3}),
  glass=new THREE.MeshPhysicalMaterial({color:'#E2F0F2',roughness:.05,metalness:.1,transparent:true,opacity:.26,side:DS,depthWrite:false}),
  winGlow=new THREE.MeshStandardMaterial({color:'#3E4E5E',emissive:'#FFD29A',emissiveIntensity:.32,roughness:.15,metalness:.3});
 const sl='#F1EAE0';

 /* ===== shell: plinth, floors, the upper slabs (a stairwell on the left), back and side walls, partitions ===== */
 box(B,W+1.4,.3,D+1.4,'#D9CDB6',0,-.8,0,.08);box(B,W+.8,.52,D+.8,'#EEE5D3',0,-.52,0,.16);box(B,W+.82,.05,.05,GOLDM,0,-.12,D/2+.41,.01);
 add(B,rbox(9-.02,.08,D-.02,.02),mat('#fff',{map:t.check,rough:.2}),-10.5,.04,0,false);
 add(B,rbox(12-.02,.08,D-.02,.02),mat('#fff',{map:X.herring||X.oak,rough:.4}),0,.04,0,false);
 add(B,rbox(9-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.42}),10.5,.04,0,false);
 box(B,9,.42,D-1.9,sl,-10.5,F-.42,.95,.05);box(B,1.2,.42,1.9,sl,-14.4,F-.42,-4.55,.05);box(B,9,.42,D,sl,10.5,F-.42,0,.05);
 add(B,rbox(9-.02,.08,D-1.92,.02),mat('#fff',{map:X.herring||X.oak,rough:.45}),-10.5,F+.04,.95,false);add(B,rbox(1.18,.08,1.88,.02),mat('#fff',{map:X.herring||X.oak,rough:.45}),-14.4,F+.04,-4.55,false);
 add(B,rbox(9-.02,.08,D-.02,.02),mat('#fff',{map:X.oak,rough:.42}),10.5,F+.04,0,false);
 for(const x of [-10.5,10.5])box(B,9,.06,.05,GOLDM,x,F-.3,D/2+.02,.01);
 box(B,W,TOP,.3,plaster,0,0,BACK+.15,.04);box(B,.3,TOP,D,plaster,-W/2+.15,0,0,.04);box(B,.3,TOP,D,plaster,W/2-.15,0,0,.04);
 const part=mat('#F3EBDD',{map:plasterTex('#F3EBDD'),bump:.04});
 for(const s of [-1,1]){const x=s*6;
  // ground floor: an arched doorway with a gilt fanlight in the middle
  box(B,.3,F-.42,4.4,part,x,0,-3.3,.02);box(B,.3,F-.42,4.4,part,x,0,3.3,.02);box(B,.3,F-.42-2.9,2.2,part,x,2.9,0,.02);
  for(const f of [-1,1]){const fx=x+f*.16;const fan=add(B,geo('fan',()=>new THREE.CircleGeometry(1.0,24,0,Math.PI)),mat('#fff',{map:canvas(128,64,(c,w,h)=>{c.fillStyle='#F7EBD0';c.fillRect(0,0,w,h);c.strokeStyle='#B8902E';c.lineWidth=3;for(let k=0;k<9;k++){const a=Math.PI*k/8;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.cos(a)*64,64-Math.sin(a)*64);c.stroke();}c.beginPath();c.arc(64,64,20,Math.PI,0);c.stroke();}),rough:.5,side:DS}),fx,2.92,0,false);fan.rotation.y=f*Math.PI/2;
   const fr=add(B,geo('fanr',()=>new THREE.TorusGeometry(1.06,.06,6,24,Math.PI)),GOLDM,fx,2.92,0,false);fr.rotation.y=f*Math.PI/2;for(const k of [-1,1])box(B,.05,2.9,.12,GOLDM,fx,0,k*1.1,.01);}
  // upper floor: a wide opening into the throne room with a little balcony and velvet curtains (a royal box)
  box(B,.3,TOP-F,3.5,part,x,F,-3.75,.02);box(B,.3,TOP-F,3.5,part,x,F,3.75,.02);box(B,.3,TOP-F-3.1,4,part,x,F+3.1,0,.02);
  const bx=x-s*.6;box(B,.9,.3,3.8,cream,bx,F-.22,0,.04);box(B,.92,.05,3.82,GOLDM,bx,F-.24,0,.01);
  balustrade(B,[[x-s*1.04,-1.9,x-s*1.04,1.9],[x-s*1.04,-1.9,x-s*.16,-1.9],[x-s*1.04,1.9,x-s*.16,1.9]],F+.08,GILT,{h:.95,gap:.2});
  for(const k of [-1,1]){const cu=add(B,geo('bxc',()=>{const q=new THREE.PlaneGeometry(.9,3.0,14,1);const ps=q.attributes.position;for(let i=0;i<ps.count;i++){const X2=ps.getX(i),Y=ps.getY(i);ps.setZ(i,Math.sin(X2*14)*.05);ps.setX(i,X2*(1-.45*Math.exp(-Math.pow((Y+.3)/.5,2))));}q.computeVertexNormals();return q;}),mat('#A3212E',{rough:.95,side:DS}),x-s*.18,F+1.6,k*1.62,false);cu.rotation.y=s*Math.PI/2;}
  box(B,.08,.35,4.2,GOLDM,x-s*.18,F+3.0,0,.01);crown(B,x-s*.2,F+3.38,0,.16);}
 // the partitions' outer faces (stair hall, salon, gallery, office): panelled moulding and a pair of candle sconces on each
 // piece of wall, so no room has a bare wall beside the door
 for(const s of [-1,1]){const fx=s*6.16,ry=s*Math.PI/2;
  for(const z of [-3.3,3.3]){wall(B,4.4,F-.42,fx,0,z,ry,s<0?t.part:t.partS,.8);sconce(B,fx+s*.02,2.15,z,s,A);}
  for(const z of [-3.75,3.75]){wall(B,3.5,TOP-F,fx,F,z,ry,s<0?t.partG:t.partO,.8);sconce(B,fx+s*.02,F+2.0,z,s,A);}}


 /* ===== the roof: a slab with a round hole for the dome, a painted ceiling under it in the throne room ===== */
 {const sh=new THREE.Shape();const ex=W/2+.5,ez=D/2+.5;sh.moveTo(-ex,-ez);sh.lineTo(ex,-ez);sh.lineTo(ex,ez);sh.lineTo(-ex,ez);sh.closePath();const hole=new THREE.Path();hole.absarc(0,-.6,3.4,0,Math.PI*2,true);sh.holes.push(hole);
  const rg=new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:40});rg.rotateX(Math.PI/2);add(B,rg,mat('#F1E8D8',{rough:.75}),0,TOP+.5,0,false);
  box(B,2*ex+.04,.07,.06,GOLDM,0,TOP+.06,ez,.01);box(B,2*ex+.04,.07,.06,GOLDM,0,TOP+.4,ez,.01);
  const cs=new THREE.Shape();cs.moveTo(-6,-5.5);cs.lineTo(6,-5.5);cs.lineTo(6,5.5);cs.lineTo(-6,5.5);cs.closePath();const ch=new THREE.Path();ch.absarc(0,-.6,3.4,0,Math.PI*2,true);cs.holes.push(ch);
  const cg=new THREE.ShapeGeometry(cs,40);const ps=cg.attributes.position,uv=cg.attributes.uv;for(let i=0;i<ps.count;i++)uv.setXY(i,(ps.getX(i)+6)/12,1-(ps.getY(i)+5.5)/11);cg.rotateX(Math.PI/2);
  add(B,cg,mat('#fff',{map:t.ceil,rough:.7,side:DS}),0,TOP-.01,0,false);
  add(B,geo('ceilring',()=>{const q=new THREE.TorusGeometry(3.42,.09,8,48);q.rotateX(Math.PI/2);return q;}),GOLDM,0,TOP-.06,-.6,false);}
 // ceilings: coffers with a glowing laylight in every ground floor room, a skylight in every upstairs room
 {const cof=mat('#fff',{map:t.coffer,rough:.8,side:DS});const lay=new THREE.MeshStandardMaterial({map:t.lay,emissive:'#FFF2DA',emissiveMap:t.lay,emissiveIntensity:.85,roughness:.4});
  const ceil=(x,y,z,w,d)=>{const m=add(B,new THREE.PlaneGeometry(w,d),cof,x,y,z,false);m.rotation.x=Math.PI/2;};
  ceil(-10.5,F-.43,.95,9,D-1.9);ceil(10.5,F-.43,0,9,D);ceil(-10.5,TOP-.01,0,9,D);ceil(10.5,TOP-.01,0,9,D);
  for(const [x,y,z,w,d] of [[-10.5,F-.44,1.3,3.2,2.4],[10.5,F-.44,.4,3.4,2.4],[-10.5,TOP-.02,.6,3.2,2.2],[10.5,TOP-.02,.4,3.2,2.2]]){const m=add(B,new THREE.PlaneGeometry(w,d),lay,x,y,z,false);m.rotation.x=Math.PI/2;
   const fr=new THREE.Group();fr.position.set(x,y-.02,z);B.add(fr);for(const k of [-1,1]){box(fr,w+.2,.08,.1,GOLDM,0,-.04,k*(d/2+.05),.01);box(fr,.1,.08,d+.2,GOLDM,k*(w/2+.05),-.04,0,.01);}}}

 /* ===== THE THRONE ROOM ===== */
 wall(B,12,TOP,0,0,BACK+.31,0,t.tWall,.7);
 // the dais: three marble steps with gold nosings and a red runner
 {const steps=[[6.0,3.4,-3.8,.08],[4.6,2.8,-4.1,.28],[3.4,2.2,-4.4,.48]];for(const [w,d,z,y] of steps){box(B,w,.2,d,marble,0,y,z,.03);box(B,w+.02,.035,.04,GOLDM,0,y+.18,z+d/2,.01);}
  for(const [w,d,z,y] of steps)box(B,1.6,.015,d-.02,VEL,0,y+.2,z,.005);for(const [,d,z,y] of steps)box(B,1.6,.2,.015,VEL,0,y,z+d/2+.01,.003);
  for(const [,d,z,y] of steps)add(B,geo('rod',()=>{const q=new THREE.CylinderGeometry(.015,.015,1.7,8);q.rotateZ(Math.PI/2);return q;}),GOLDM,0,y+.215,z+d/2-.03,false);}
 // the red damask behind the throne, framed in gold
 wall(B,4.6,5.8,0,.7,BACK+.33,0,t.damask,.95);for(const s of [-1,1])box(B,.1,5.8,.06,GOLDM,s*2.35,.7,BACK+.36,.01);box(B,4.8,.1,.06,GOLDM,0,6.5,BACK+.36,.01);
 // the throne: gilt legs and frame, red velvet seat and back, a carved arch and a little crown on top
 {const th=new THREE.Group();th.position.set(0,.68,-4.2);B.add(th);A.throne=th;
  for(const sx of [-1,1])for(const sz of [-1,1]){add(th,geo('thleg',()=>new THREE.CylinderGeometry(.05,.075,.38,12)),GILT,sx*.42,.19,sz*.28);add(th,geo('thft',()=>new THREE.SphereGeometry(.08,10,8)),GOLDM,sx*.42,.04,sz*.28);}
  box(th,1.04,.1,.74,GILT,0,.36,0,.03);add(th,rbox(.92,.13,.66,.06),VEL,0,.5,.03);box(th,1.06,.05,.05,GOLDM,0,.38,.37,.01);
  box(th,1.08,1.6,.14,GILT,0,.46,-.33,.04);add(th,rbox(.82,1.28,.07,.04),VEL,0,1.24,-.25);for(let i=0;i<9;i++)add(th,geo('thbt',()=>new THREE.SphereGeometry(.025,8,6)),GOLDM,-.3+(i%3)*.3,.78+Math.floor(i/3)*.42,-.21,false);
  add(th,geo('tharc',()=>new THREE.TorusGeometry(.52,.075,8,24,Math.PI)),GOLDM,0,2.04,-.33,false);add(th,geo('tharc2',()=>new THREE.CircleGeometry(.48,24,0,Math.PI)),VEL,0,2.04,-.3,false);
  for(const s of [-1,1]){add(th,geo('thfin',()=>new THREE.SphereGeometry(.09,12,10)),GOLDM,s*.55,2.1,-.33,false);box(th,.12,.3,.7,GILT,s*.5,.4,0,.03);add(th,rbox(.13,.08,.66,.03),VEL,s*.5,.76,0);const sc=add(th,geo('thscr',()=>new THREE.TorusGeometry(.08,.035,8,14)),GOLDM,s*.5,.74,.36,false);sc.rotation.y=Math.PI/2;}
  crown(th,0,2.6,-.33,.24);}
 // the canopy: a red velvet valance with gold fringe, a big crown on top, drapes swagged back with gold tassels
 {const cz=BACK+.32;const val=add(B,geo('valc',()=>new THREE.CylinderGeometry(2.1,2.1,.8,32,1,true,-Math.PI/2,Math.PI)),mat('#A3212E',{rough:.95,side:DS}),0,6.4,cz,false);
  add(B,geo('vallid',()=>{const q=new THREE.CircleGeometry(2.1,32,0,Math.PI);q.rotateX(-Math.PI/2);return q;}),GOLDM,0,6.8,cz,false);
  for(const [r,h] of [[2.12,6.0],[2.14,6.78]])add(B,geo('valr'+h,()=>{const q=new THREE.TorusGeometry(r,.05,6,32,Math.PI);q.rotateX(Math.PI/2);return q;}),GOLDM,0,h,cz,false);
  const fr=geo('fringe',()=>new THREE.ConeGeometry(.035,.16,6));for(let i=0;i<30;i++){const a=i/29*Math.PI;add(B,fr,GOLDM,Math.cos(a)*2.12,5.92,cz+Math.sin(a)*2.12,false).rotation.x=Math.PI;}
  for(let i=0;i<5;i++){const a=(i+.5)/5*Math.PI;const sw=add(B,geo('swag',()=>{const q=new THREE.TorusGeometry(.38,.09,8,16,Math.PI);q.rotateZ(Math.PI);return q;}),VELD,Math.cos(a)*2.2,6.18,cz+Math.sin(a)*2.2,false);sw.rotation.y=-a+Math.PI/2;}
  crown(B,0,6.86,cz+.9,.55);
  // drapes: wide at the top and the floor, pulled in at a tasselled tie-back
  const drape=(side)=>{const w=1.5,h=6.0;const g=new THREE.PlaneGeometry(w,h,18,30);const ps=g.attributes.position;for(let i=0;i<ps.count;i++){const X2=ps.getX(i),Y=ps.getY(i),tt=(Y+h/2)/h;const outer=side*w/2;const k=1-.62*Math.exp(-Math.pow((tt-.36)/.16,2));ps.setX(i,outer+(X2-outer)*k);ps.setZ(i,Math.sin(X2*10)*.07*(1+(1-tt)*.6));}g.computeVertexNormals();
   const m=add(B,g,mat('#A3212E',{rough:.95,side:DS}),side*1.55,.08+h/2,cz+1.9,false);return m;};
  drape(-1);drape(1);for(const s of [-1,1]){const tx2=s*2.2;add(B,geo('tieb',()=>{const q=new THREE.TorusGeometry(.12,.035,6,14);q.rotateY(Math.PI/2);return q;}),GOLDM,tx2,2.25,cz+1.9,false);const ts=new THREE.Group();ts.position.set(tx2,2.1,cz+1.98);B.add(ts);A.tass=(A.tass||[]).concat(ts);
   add(ts,geo('tsk',()=>new THREE.SphereGeometry(.07,10,8)),GOLDM,0,0,0,false);add(ts,geo('tss',()=>new THREE.ConeGeometry(.09,.34,12)),GOLDM,0,-.22,0,false);}}
 // the cash, behind the throne on gilt trays: a picture of the takings growing, never a figure
 {const g=new THREE.BoxGeometry(.36,.1,.17);const m=new THREE.MeshStandardMaterial({map:t.note,roughness:.75});const LAY=[[3,3],[3,3],[3,2],[2,2],[2,2],[2,1],[1,1],[1,1]];let n=0;for(const [a,b] of LAY)n+=a*b*2;
  const im=new THREE.InstancedMesh(g,m,n);const o=new THREE.Object3D();let i=0;
  for(const s of [-1,1])box(B,1.22,.04,.66,GILT,s*1.15,.68,-4.78,.01);
  LAY.forEach(([a,b],L)=>{for(let u=0;u<a;u++)for(let v=0;v<b;v++)for(const s of [-1,1]){o.position.set(s*1.15+(u-(a-1)/2)*.37+(rnd()-.5)*.03,.77+L*.1,-4.78+(v-(b-1)/2)*.18+(rnd()-.5)*.02);o.rotation.set(0,(rnd()-.5)*.12,0);o.updateMatrix();im.setMatrixAt(i++,o.matrix);}});
  im.count=0;im.frustumCulled=false;im.castShadow=false;B.add(im);A.cash=im;A.cashN=n;}
 // the day card on a gilt stand by the dais
 {const dayT=(tt,s,big=84)=>{const tex=canvas(450,300,(c,w,h)=>{c.fillStyle='#FBF4E6';c.fillRect(0,0,w,h);c.strokeStyle='#C9A24B';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.lineWidth=2;c.strokeRect(24,24,w-48,h-48);
   c.textAlign='center';c.textBaseline='middle';c.fillStyle=RED;c.font=`700 28px ${OLI}`;c.letterSpacing='6px';c.fillText('THE LAUNCH',w/2+3,72);c.letterSpacing='0px';c.fillStyle='#2A1E18';c.font=`700 ${big}px ${LIT}`;c.fillText(tt,w/2,148);c.font=`italic 500 30px ${LIT}`;c.fillStyle='#5A4636';c.fillText(s,w/2,226);});tex.userData.live=1;return tex;};
  A.dayTex=[dayT('Day 1','You teach'),dayT('Day 2','You present the offer'),dayT('Day 3','The cart is open'),dayT('Cart closes','The last orders come in',64)];
  const g=new THREE.Group();g.position.set(-2.75,.08,-1.75);g.rotation.y=.45;B.add(g);add(g,geo('dsb',()=>new THREE.CylinderGeometry(.18,.22,.06,16)),GILT,0,.03,0);add(g,geo('dsp',()=>new THREE.CylinderGeometry(.025,.03,1.1,10)),GILT,0,.6,0);
  box(g,.96,.66,.05,GILT,0,1.12,0,.01);A.daySign=add(g,new THREE.PlaneGeometry(.9,.6),new THREE.MeshStandardMaterial({map:A.dayTex[0],roughness:.6}),0,1.45,.03,false);}
 // Lotte's easel with today's slides for review
 easel(B,2.95,.08,-2.35,-.75,SCR.slide,1.0,.66);
 // candelabra stands, chandeliers, mirrors and consoles, velvet chairs, feather vases, palms in gilt urns
 for(const s of [-1,1])torchere(B,s*3.45,.08,-2.6,A);
 chandelier(B,0,6.55,-.6,1.35,A,TOP+3.4-6.55-.9);for(const s of [-1,1])chandelier(B,s*3.4,7.25,1.6,.85,A,TOP-7.25-.9);
 for(const s of [-1,1]){giltMirror(B,s*4.3,1.05,BACK+.3,1.3,2.8,0);consoleTable(B,s*4.3,.08,BACK+.55,1.6,0,A);const c0=B.children.length;candle(B,s*4.3-.55,.88,BACK+.55,A,.2);candle(B,s*4.3+.55,.88,BACK+.55,A,.2);bouquet(B,s*4.3,.88,BACK+.55,.8);
  for(const z of [-.7,1.7])velChair(B,s*5.3,.08,z,-s*Math.PI/2);sideTable(B,s*5.35,.08,.5);featherVase(B,s*5.35,.78,.5);
  PL.pot(B,s*5.3,.08,4.6,.38,.55,'cream');PL.palm2(B,s*5.3,.63,4.6,2.6);}
 for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*5.3,.08,4.6);B.add(g);for(let i=0;i<10;i++){const a=i/10*Math.PI*2;add(g,geo('urnb',()=>new THREE.SphereGeometry(.05,8,6)),GOLDM,Math.cos(a)*.4,.5,Math.sin(a)*.4,false);}}
 // high windows either side of the canopy, two storeys up, with sun shafts
 for(const s of [-1,1]){cityWindow(B,s*4.3,F+.35,BACK+.32,1.6,3.0,0,{arch:true,cols:3,rows:4,seed:2+s,floorY:.08,frame:'#B8902E',view:gardenView(2+s)});box(B,1.9,.12,.4,GOLDM,s*4.3,F+.2,BACK+.5,.02);
  const cu=add(B,geo('wdr',()=>{const q=new THREE.PlaneGeometry(.55,3.4,8,1);const ps=q.attributes.position;for(let i=0;i<ps.count;i++)ps.setZ(i,Math.sin(ps.getX(i)*24)*.04);q.computeVertexNormals();return q;}),mat('#A3212E',{rough:.95,side:DS}),s*4.3-.95,F+1.9,BACK+.42,false);
  const cu2=cu.clone();cu2.position.x=s*4.3+.95;B.add(cu2);box(B,2.4,.08,.08,GOLDM,s*4.3,F+3.55,BACK+.42,.01);}
 // the Persian rug and a writing desk where Rocco notes your changes
 rug(B,0,.08,.9,3.6,5.6,t.persian);
 {const g=new THREE.Group();g.position.set(-2.85,.08,1.2);B.add(g);box(g,.62,.05,1.1,walnut,0,.74,0,.01);box(g,.56,.1,1.04,GILT,0,.64,0,.01);for(const a of [-1,1])for(const b of [-1,1])add(g,geo('dkl',()=>new THREE.CylinderGeometry(.022,.03,.64,8)),GILT,a*.24,.32,b*.46);
  add(g,new THREE.PlaneGeometry(.3,.4),screenMat(SCR.mail,200,260),-.05,.795,.12,false).rotation.x=-Math.PI/2;bookStack(g,.12,.79,-.38,3,.8);candle(g,.18,.79,.36,A,.18);cup(g,.15,.79,.0);
  add(g,geo('quill',()=>new THREE.ConeGeometry(.02,.3,6)),mat('#FBF7EE'),.0,.86,.32,false).rotation.z=.9;add(g,geo('inkp',()=>new THREE.CylinderGeometry(.04,.045,.06,12)),mat('#1E2A44',{rough:.1}),.05,.82,.3,false);
  velChair(B,-3.5,.08,1.2,Math.PI/2);}
 // light in the throne room: the candles' glow on the throne and a dome beam
 {const l=new THREE.PointLight('#FFC98C',1.5,11,1.4);l.position.set(0,4.2,-2.2);B.add(l);
  const bt=canvas(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,240,210,.9)');g.addColorStop(1,'rgba(255,240,210,0)');c.fillStyle=g;c.fillRect(0,0,w,h);},{srgb:false});
  const bm=new THREE.MeshBasicMaterial({map:bt,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:DS,opacity:.07});const beam=add(B,new THREE.CylinderGeometry(1.5,.9,7.2,24,1,true),bm,.4,TOP-2.6,-2.2,false);beam.rotation.x=.18;beam.rotation.z=-.1;}

 /* ===== THE GRAND STAIR ===== */
 wall(B,9,TOP,-10.5,0,BACK+.31,0,t.stairBack,.8);wall(B,D,F,-W/2+.31,0,0,Math.PI/2,t.side,.8);
 {const N=24,run=.275,rise=(F+.08-.08)/N,x0=-7.2,z0=-4.55,w=1.6;
  for(let i=0;i<N;i++){const x=x0-(i+.5)*run,top=.08+(i+1)*rise;box(B,run,top-.08,w,stoneM,x,.08,z0,.01);box(B,run+.03,.03,w+.02,marble,x+.015,top-.03,z0,.008);box(B,run,.012,1.0,runner,x,top,z0,.004);box(B,.012,rise,1.0,runner,x+run/2+.002,top-rise,z0,.003);
   add(B,geo('srod',()=>{const q=new THREE.CylinderGeometry(.01,.01,1.06,6);q.rotateX(Math.PI/2);return q;}),GOLDM,x+run/2-.01,top-rise+.02,z0,false);
   const bal=add(B,geo('sbal',()=>new THREE.CylinderGeometry(.022,.022,.92,8)),GILT,x,top+.46,z0+w/2-.06,false);}
  const L=Math.hypot(N*run,F),ang=Math.atan2(F,N*run);const hr=add(B,new THREE.CylinderGeometry(.04,.04,L+.2,10),walnut,x0-N*run/2,.08+F/2+.95,z0+w/2-.06,false);hr.rotation.z=-(Math.PI/2-ang);
  const sg=add(B,new THREE.BoxGeometry(L+.1,.24,.05),GILT,x0-N*run/2,.08+F/2-.05,z0+w/2+.02,false);sg.rotation.z=ang;
  // the newel post with a bronze lantern
  box(B,.26,1.1,.26,walnut,x0+.05,.08,z0+w/2-.06,.03);add(B,geo('newk',()=>new THREE.SphereGeometry(.15,14,10)),GOLDM,x0+.05,1.3,z0+w/2-.06,false);add(B,geo('newp',()=>new THREE.CylinderGeometry(.03,.03,.7,8)),GOLDM,x0+.05,1.75,z0+w/2-.06,false);
  add(B,geo('newg',()=>new THREE.SphereGeometry(.17,16,12)),glowM('#FFE3B0',1.6),x0+.05,2.2,z0+w/2-.06,false);
  // paintings climbing the stair wall
  [[-8.0,1.9,1.1,.8],[-10.2,3.1,1.3,.95],[-12.4,4.3,1.1,.8],[-10.2,6.4,1.8,1.3]].forEach(([x,y,w2,h2],i)=>framed(B,x,y+h2,BACK+.33,w2,h2,0,landscape(i),'#B8902E'));}
 // the balustrade round the stairwell upstairs
 balustrade(B,[[-13.8,-3.55,-6.2,-3.55]],F+.08,GILT,{h:.95,gap:.2});
 // windows on the garden side, a gilt mirror between them over a velvet bench, a round table with a big arrangement
 for(const z of [-1.6,3.0])cityWindow(B,-W/2+.32,.9,z,1.5,2.7,Math.PI/2,{arch:true,cols:3,rows:4,seed:5,floorY:.08,frame:'#B8902E',view:gardenView(5)});
 giltMirror(B,-W/2+.32,1.2,.7,.9,2.2,Math.PI/2);{const g=new THREE.Group();g.position.set(-14.45,.08,.7);g.rotation.y=Math.PI/2;B.add(g);add(g,rbox(1.3,.18,.45,.08),velM('#2F5A44'),0,.46,0);box(g,1.34,.06,.48,GILT,0,.3,0,.01);for(const a of [-1,1])for(const b of [-1,1])add(g,geo('bnl',()=>new THREE.CylinderGeometry(.02,.03,.3,8)),GILT,a*.58,.15,b*.18);}
 {const g=new THREE.Group();g.position.set(-10.4,.08,1.5);B.add(g);add(g,geo('rtt',()=>new THREE.CylinderGeometry(.85,.85,.06,40)),marble,0,.8,0);add(g,geo('rtb',()=>new THREE.CylinderGeometry(.12,.3,.75,16)),GILT,0,.38,0);add(g,geo('rtf',()=>new THREE.CylinderGeometry(.42,.48,.08,24)),GILT,0,.04,0);
  bouquet(g,0,.83,0,1.7,['#FFF4F0','#F4B6C2','#F7D0B8','#E46A80','#FFFFFF']);bookStack(g,.5,.83,.2,2,.7);candle(g,-.5,.83,.25,A,.2);candle(g,-.45,.83,-.35,A,.2);}
 rug(B,-10.4,.08,1.6,3.6,2.8,t.persian,{shape:'round'});
 for(const [x,z] of [[-6.7,-3.0],[-14.3,4.7]]){PL.pot(B,x,.08,z,.36,.5,'cream');PL.palm2(B,x,.58,z,2.4);}
 framed(B,-6.17,2.9,3.4,1.1,.85,-Math.PI/2,landscape(2),'#B8902E');framed(B,-6.17,2.6,-2.0,.7,.9,-Math.PI/2,landscape(3),'#B8902E');
 {const l=new THREE.PointLight('#FFE2B8',.9,9,1.6);l.position.set(-10.5,3.2,1.5);B.add(l);}

 /* ===== THE REVIEW SALON (pink, Art Nouveau) ===== */
 wall(B,9,F-.42,10.5,0,BACK+.31,0,t.salon,.85);wall(B,D,F-.42,W/2-.31,0,0,-Math.PI/2,t.salon,.85);
 for(const x of [7.8,13.3])cityWindow(B,x,.95,BACK+.32,1.35,2.6,0,{arch:true,cols:2,rows:4,seed:7,floorY:.08,frame:'#F7F1EA',view:gardenView(7)});
 cityWindow(B,W/2-.32,.95,-2.6,1.3,2.5,-Math.PI/2,{arch:true,cols:2,rows:4,seed:8,floorY:.08,frame:'#F7F1EA',view:gardenView(8)});
 cityWindow(B,W/2-.32,.08,2.5,1.9,3.2,-Math.PI/2,{arch:true,cols:3,rows:5,seed:9,floorY:.08,frame:'#F7F1EA',shaft:false,view:gardenView(9)});
 // the pin board of page proofs, and the long review table with every draft laid out
 {const g=new THREE.Group();g.position.set(10.55,1.15,BACK+.34);B.add(g);box(g,2.8,1.8,.05,mat('#F4D9D6',{rough:.95}),0,0,0,.01);for(const k of [-1,1]){box(g,2.9,.06,.07,GOLDM,0,k>0?1.77:-.03,.02,.01);box(g,.06,1.86,.07,GOLDM,k*1.45,-.03,.02,.01);}
  const kinds=[SCR.web,SCR.mail,SCR.slide,SCR.web,SCR.checkout,SCR.mail,SCR.slide,SCR.web];kinds.forEach((k,i)=>{const p=add(g,new THREE.PlaneGeometry(.52,.68),screenMat(k,160,210),-1.05+(i%4)*.7,1.32-Math.floor(i/4)*.82,.035,false);p.rotation.z=(rnd()-.5)*.08;add(g,geo('pin',()=>new THREE.SphereGeometry(.025,8,6)),mat(['#C9473E','#D9B45A','#2E6E8E'][i%3]),-1.05+(i%4)*.7,1.6-Math.floor(i/4)*.82,.05,false);});}
 {const g=new THREE.Group();g.position.set(10.45,.08,-.35);B.add(g);box(g,3.7,.06,1.15,marble,0,.74,0,.02);box(g,3.6,.1,1.05,GILT,0,.64,0,.01);for(const a of [-1,1])for(const b of [-1,1])add(g,geo('tbl',()=>new THREE.CylinderGeometry(.03,.045,.64,10)),GILT,a*1.6,.32,b*.42);
  const kinds=[SCR.slide,SCR.mail,SCR.web,SCR.slide,SCR.mail,SCR.web,SCR.slide,SCR.checkout];kinds.forEach((k,i)=>{const p=add(g,new THREE.PlaneGeometry(.36,.26),screenMat(k,200,140),-1.45+(i%4)*.48+(i>3?.18:0),.805,-.2+Math.floor(i/4)*.42,false);p.rotation.x=-Math.PI/2;p.rotation.z=(rnd()-.5)*.25;});
  bouquet(g,1.55,.8,.05,.75,['#F4B6C2','#FFF4F0','#E46A80']);macbook(g,-1.35,.8,.32,Math.PI,SCR.web);cup(g,.7,.8,.35);cup(g,-.6,.8,-.35);
  for(const x of [-1.1,0,1.1])chiavari(g,x,0,-.95,0,'#F4C6CE');for(const x of [-.7,.7])chiavari(g,x,0,.95,Math.PI,'#F4C6CE');}
 // a pink velvet settee with a tea table, tulip lamps, the winter garden palms by the glass door
 {const g=new THREE.Group();g.position.set(13.5,.08,3.2);g.rotation.y=-Math.PI/2;B.add(g);add(g,rbox(1.9,.32,.75,.12),velM('#E6A3AE'),0,.38,0);add(g,rbox(1.9,.65,.2,.1),velM('#E6A3AE'),0,.75,-.3);for(const s of [-1,1])add(g,rbox(.2,.4,.75,.08),velM('#DB93A0'),s*.95,.6,0);
  for(const a of [-1,1])for(const b of [-1,1])add(g,geo('stl2',()=>new THREE.CylinderGeometry(.025,.035,.24,8)),GILT,a*.85,.12,b*.3);for(let i=0;i<3;i++)add(g,rbox(.4,.34,.12,.05),velM(['#F7E3E6','#C9A24B','#F7E3E6'][i]),-.5+i*.5,.82,-.12).rotation.x=-.2;}
 {const g=sideTable(B,12.2,.08,3.2);cup(g,.06,.7,.05);cup(g,-.1,.7,-.08);bouquet(g,.0,.7,.12,.45,['#F4B6C2','#FFFFFF']);}
 for(const [x,z] of [[7.0,4.4],[14.3,-.9]]){const st=sideTable(B,x,.08,z);lamp(st,0,.7,0,'#F6C7CE','#C9A24B',.45);bookStack(st,.12,.7,.12,2,.6);}
 for(const [x,z] of [[14.2,1.2],[14.2,3.9]]){PL.pot(B,x,.08,z,.36,.5,'cream');PL.palm2(B,x,.58,z,2.6);}PL.monstera2(B,6.9,.08,-4.6,1.1);PL.fern(B,7.0,.08,1.3,.9);
 chandelier(B,10.5,3.4,-.35,.6,A,F-.42-3.4-.9);
 framed(B,6.17,2.9,3.4,1.0,.8,Math.PI/2,landscape(1),'#B8902E');framed(B,6.17,2.7,-2.3,.8,1.0,Math.PI/2,landscape(0),'#B8902E');
 {const l=new THREE.PointLight('#FFD9D0',.9,9,1.6);l.position.set(10.5,3.2,.6);B.add(l);}

 /* ===== THE BALCONY GALLERY (upstairs left) ===== */
 wall(B,D,TOP-F,-W/2+.31,F,0,Math.PI/2,t.sideG,.8);
 // the launch, week by week, as three tapestries over the stairwell
 {const tap=(k,title,sub,col,icon)=>canvas(256,320,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.strokeStyle='#E2B65C';c.lineWidth=8;c.strokeRect(10,10,w-20,h-20);c.lineWidth=2;c.strokeRect(24,24,w-48,h-48);
   for(let i=0;i<300;i++){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(rnd()*w,rnd()*h,2,6);}c.fillStyle='#E2B65C';c.textAlign='center';c.textBaseline='middle';c.font=`700 18px ${OLI}`;c.letterSpacing='4px';c.fillText(k,w/2+2,58);c.letterSpacing='0px';
   c.font=`700 40px ${LIT}`;c.fillStyle='#FBF4E6';c.fillText(title,w/2,104);icon(c,w/2,190);c.font=`italic 500 20px ${LIT}`;c.fillStyle='#F2E2C0';c.fillText(sub,w/2,272);
   for(let x=30;x<w-20;x+=20){c.fillStyle='#E2B65C';c.beginPath();c.moveTo(x,h-10);c.lineTo(x+10,h);c.lineTo(x+20,h-10);c.fill();}});
  const ic={build:(c,x,y)=>{c.strokeStyle='#E2B65C';c.lineWidth=5;c.strokeRect(x-36,y-26,72,50);c.beginPath();c.moveTo(x-36,y-6);c.lineTo(x+36,y-6);c.stroke();c.fillStyle='#E2B65C';c.fillRect(x-26,y+4,20,12);c.fillRect(x+2,y+4,24,4);c.fillRect(x+2,y+12,18,4);},
   promote:(c,x,y)=>{c.strokeStyle='#E2B65C';c.lineWidth=5;c.strokeRect(x-38,y-24,76,50);c.beginPath();c.moveTo(x-38,y-24);c.lineTo(x,y+6);c.lineTo(x+38,y-24);c.stroke();},
   live:(c,x,y)=>{c.fillStyle='#E2B65C';c.beginPath();c.arc(x,y-6,22,0,7);c.fill();c.fillRect(x-4,y+14,8,22);c.fillRect(x-18,y+34,36,6);c.fillStyle='#2A1E18';for(let k=0;k<3;k++)c.fillRect(x-12,y-16+k*9,24,3);}};
  [[-12.2,'WEEKS 1 TO 5','Build','We make it with you','#2F5A44',ic.build],[-9.9,'WEEKS 6 AND 7','Promote','You invite your people','#7A1E2A',ic.promote],[-7.6,'WEEK 8','Live','You teach, the cart opens','#1F2A44',ic.live]].forEach(([x,k,tt,sub,col,icn])=>{
   const tex=tap(k,tt,sub,col,icn);add(B,new THREE.PlaneGeometry(1.8,2.25),mat('#fff',{map:tex,rough:.95}),x,F+2.35,BACK+.34,false);add(B,geo('taprod',()=>{const q=new THREE.CylinderGeometry(.03,.03,2.1,8);q.rotateZ(Math.PI/2);return q;}),GOLDM,x,F+3.52,BACK+.4,false);
   for(const s of [-1,1])add(B,geo('taprf',()=>new THREE.SphereGeometry(.06,10,8)),GOLDM,x+s*1.06,F+3.52,BACK+.4,false);});}
 // the French door onto the balcony, a second window, and the corner where your invite videos get filmed
 cityWindow(B,-W/2+.32,F+.08,-1.5,1.6,3.0,Math.PI/2,{arch:true,cols:2,rows:5,seed:11,floorY:F+.08,frame:'#B8902E',view:gardenView(11)});
 cityWindow(B,-W/2+.32,F+.8,1.1,1.2,2.3,Math.PI/2,{arch:true,cols:2,rows:4,seed:12,floorY:F+.08,frame:'#B8902E',view:gardenView(12)});
 {const fw=add(B,new THREE.PlaneGeometry(1.9,2.6),mat('#fff',{map:t.blooms,rough:.9}),-W/2+.34,F+1.4,3.75,false);fw.rotation.y=Math.PI/2;
  for(let i=0;i<40;i++)add(B,geo('fwb',()=>new THREE.SphereGeometry(.07,8,6)),mat(['#F4B6C2','#FFF4F0','#E46A80','#F7D0B8'][i%4],{rough:.8}),-W/2+.38+rnd()*.06,F+.2+rnd()*2.6,2.85+rnd()*1.8,false);
  velChair(B,-14.1,F+.08,3.75,Math.PI/2,'#E6A3AE');
  // the camera on its tripod and a ring light, pointed at the chair
  const cg=new THREE.Group();cg.position.set(-11.9,F+.08,3.75);cg.rotation.y=-Math.PI/2;B.add(cg);for(let i=0;i<3;i++){const a=i/3*Math.PI*2;const l=add(cg,geo('tri',()=>new THREE.CylinderGeometry(.015,.015,1.35,6)),ink,Math.cos(a)*.18,.64,Math.sin(a)*.18,false);l.rotation.set(Math.sin(a)*.25,0,-Math.cos(a)*.25);}
  box(cg,.24,.16,.14,ink,0,1.32,0,.02);add(cg,geo('lens',()=>{const q=new THREE.CylinderGeometry(.05,.06,.14,16);q.rotateX(Math.PI/2);return q;}),ink,0,1.4,.12,false);
  const rl=new THREE.Group();rl.position.set(-12.3,F+.08,2.85);B.add(rl);add(rl,geo('rlp',()=>new THREE.CylinderGeometry(.015,.015,1.6,6)),ink,0,.8,0,false);const rr=add(rl,geo('rlr',()=>new THREE.TorusGeometry(.26,.03,8,32)),glowM('#FFF6E8',1.6),0,1.7,0,false);rr.rotation.y=-.9;}
 // Wren's writing table with the invite checklist, a shelf of books, a globe and a bust
 {const g=new THREE.Group();g.position.set(-8.4,F+.08,2.65);B.add(g);box(g,1.4,.05,.7,walnut,0,.74,0,.01);box(g,1.34,.1,.64,GILT,0,.64,0,.01);for(const a of [-1,1])for(const b of [-1,1])add(g,geo('wtl',()=>new THREE.CylinderGeometry(.022,.03,.64,8)),GILT,a*.6,.32,b*.28);
  add(g,new THREE.PlaneGeometry(.3,.4),screenMat(SCR.plan,200,260),-.15,.795,.0,false).rotation.x=-Math.PI/2;ipad(g,.3,.79,.05,0,SCR.mail,true);lamp(g,.55,.79,-.2,'#E8D7B0','#C9A24B',.4);candle(g,-.55,.79,-.22,A,.16);
  velChair(B,-8.4,F+.08,2.0,0,'#5E7A5A');}
 shelfBay(B,-6.2,F+.08,4.1,1.8,4,.48,-Math.PI/2,{lit:true,seed:4});
 {const g=new THREE.Group();g.position.set(-7.0,F+.08,-2.9);B.add(g);add(g,geo('glb',()=>new THREE.SphereGeometry(.28,24,16)),mat('#fff',{map:landscape(2),rough:.5}),0,1.05,0);const r=add(g,geo('glr',()=>new THREE.TorusGeometry(.32,.015,6,32,Math.PI)),GOLDM,0,1.05,0,false);r.rotation.z=.4;add(g,geo('glp',()=>new THREE.CylinderGeometry(.03,.05,.75,10)),GILT,0,.38,0);add(g,geo('glf',()=>new THREE.CylinderGeometry(.2,.24,.05,16)),GILT,0,.02,0);}
 {const g=new THREE.Group();g.position.set(-14.3,F+.08,-4.0);B.add(g);box(g,.5,1.05,.5,mat('#F3EEE6',{rough:.2}),0,0,0,.02);bust(g,0,1.05,0,1.3,Math.PI/2);}
 PL.pot(B,-6.8,F+.08,.5,.32,.45,'cream');PL.fern(B,-6.8,F+.53,.5,.8);
 {const l=new THREE.PointLight('#FFE6C8',.8,9,1.6);l.position.set(-10.5,F+3.2,1.4);B.add(l);}

 /* ===== THE CREW OFFICE (upstairs right) ===== */
 wall(B,9,TOP-F,10.5,F,BACK+.31,0,t.offW,.8);wall(B,D,TOP-F,W/2-.31,F,0,-Math.PI/2,t.sideO,.8);
 for(const x of [7.4,13.6])cityWindow(B,x,F+.85,BACK+.32,1.25,2.4,0,{arch:true,cols:2,rows:4,seed:13,floorY:F+.08,frame:'#6E4630',view:gardenView(13)});
 // the glass door out to the skybridge, and the big office clock
 cityWindow(B,W/2-.32,F+.08,-2.0,1.5,2.8,-Math.PI/2,{arch:false,cols:2,rows:4,seed:14,floorY:F+.08,frame:'#6E4630',shaft:false,view:gardenView(14)});
 {const g=new THREE.Group();g.position.set(W/2-.36,F+2.3,2.5);g.rotation.y=-Math.PI/2;B.add(g);clockFace(g,0,0,0,.6);}
 // the islands board: every island in the launch, a lamp lit beside the one the crew is talking to
 {const names=['Planning office','Offer workshop','Content studio','Post office','Live stage','The shop','Results bank'];const g=new THREE.Group();g.position.set(10.5,F+1.0,BACK+.36);B.add(g);
  box(g,3.5,2.1,.08,mat('#20352C',{rough:.6}),0,0,0,.02);for(const k of [-1,1]){box(g,3.62,.08,.1,GOLDM,0,k>0?2.08:-.04,.02,.01);box(g,.08,2.2,.1,GOLDM,k*1.78,-.04,.02,.01);}
  const head=canvas(512,64,(c,w,h)=>{c.fillStyle='#20352C';c.fillRect(0,0,w,h);c.fillStyle='#E2B65C';c.font=`700 30px ${OLI}`;c.letterSpacing='8px';c.textAlign='center';c.textBaseline='middle';c.fillText('THE ISLANDS',w/2+4,h/2+2);});
  add(g,new THREE.PlaneGeometry(3.2,.4),mat('#fff',{map:head,rough:.6}),0,1.8,.045,false);
  names.forEach((n,i)=>{const row=canvas(512,52,(c,w,h)=>{c.fillStyle='#20352C';c.fillRect(0,0,w,h);c.fillStyle='#F2EAD8';c.font=`600 30px ${LIT}`;c.textAlign='left';c.textBaseline='middle';c.fillText(n,14,h/2+2);c.fillStyle='rgba(226,182,92,.35)';c.fillRect(14,h-3,w-28,2);});
   add(g,new THREE.PlaneGeometry(2.7,.22),mat('#fff',{map:row,rough:.6}),-.2,1.48-i*.21,.045,false);const lm=new THREE.MeshBasicMaterial({color:'#5A4A2A'});add(g,geo('bdl',()=>new THREE.CircleGeometry(.06,16)),lm,1.45,1.48-i*.21,.05,false);A.lamps.push(lm);});}
 // brass message tubes across the top of the wall, with capsules flying out to the skybridge
 {add(B,new THREE.CylinderGeometry(.06,.06,7.6,12).rotateZ(Math.PI/2),mat('#C9A24B',{rough:.25,metalness:.85,transparent:true,opacity:.55}),10.9,F+3.75,BACK+.5,false);for(const x of [7.1,14.6])add(B,geo('tbe',()=>new THREE.SphereGeometry(.1,12,8)),GOLDM,x,F+3.75,BACK+.5,false);
  for(let i=0;i<3;i++){const c=add(B,geo('cap',()=>{const q=new THREE.CapsuleGeometry(.045,.14,4,10);q.rotateZ(Math.PI/2);return q;}),mat('#2F5A44',{rough:.3,metalness:.4}),8,F+3.75,BACK+.5,false);A.caps.push(c);}}
 // two desks facing the room, banker's lamps, a filing cabinet, a map of the islands, plants
 for(const [x,z] of [[8.6,.3],[12.2,.8]]){const g=new THREE.Group();g.position.set(x,F+.08,z);B.add(g);box(g,1.5,.06,.75,walnut,0,.72,0,.01);for(const s of [-1,1])box(g,.42,.72,.7,walnut,s*.52,0,0,.01);
  macbook(g,0,.78,-.08,Math.PI,SCR.sheet);lamp(g,.55,.78,.15,'#2F6A4A','#C9A24B',.38);cup(g,-.5,.78,.15);bookStack(g,-.55,.78,-.15,3,.6);officeChair(B,x,F+.08,z-.7,0,'#6E4630');}
 {const g=new THREE.Group();g.position.set(14.35,F+.08,-4.2);B.add(g);box(g,.8,1.3,.6,walnut,0,0,0,.02);for(let k=0;k<3;k++){box(g,.7,.36,.02,mat('#7A5038'),0,.08+k*.4,.31,.005);box(g,.14,.03,.03,GOLDM,0,.25+k*.4,.33,.005);}bouquet(g,0,1.3,0,.5,['#F4B6C2','#FFF4F0']);}
 framed(B,6.17,F+2.4,3.3,1.5,1.1,Math.PI/2,islandMap(),'#6E4630');shelfBay(B,6.2,F+.08,-3.6,1.6,4,.48,Math.PI/2,{lit:true,seed:9});
 PL.pot(B,7.0,F+.08,4.6,.34,.5,'cream');PL.monstera2(B,7.0,F+.58,4.6,.9);PL.pot(B,14.3,F+.08,4.5,.3,.45,'cream');PL.fern(B,14.3,F+.53,4.5,.8);
 {const g=new THREE.Group();g.position.set(14.3,F+.08,1.2);B.add(g);add(g,geo('cst',()=>new THREE.CylinderGeometry(.025,.03,1.8,8)),walnut,0,.9,0,false);for(let i=0;i<4;i++){const a=i/4*Math.PI*2;const h=add(g,geo('csh',()=>new THREE.CylinderGeometry(.015,.015,.25,6)),GOLDM,Math.cos(a)*.1,1.7,Math.sin(a)*.1,false);h.rotation.set(Math.sin(a)*.8,0,-Math.cos(a)*.8);}
  add(g,rbox(.4,.7,.12,.05),mat('#B04A3A',{rough:.9}),.12,1.2,.0);}
 {const l=new THREE.PointLight('#FFE6C8',.8,9,1.6);l.position.set(10.5,F+3.2,.6);B.add(l);}

 /* ===== OUTSIDE ===== */
 // side facades: rusticated cream below, smooth cream above, gilt pilasters, arched windows that match the rooms inside
 const rust=mat('#fff',{map:canvas(256,256,(c,w,h)=>{c.fillStyle='#F3EBDC';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=42){c.fillStyle='rgba(130,110,80,.32)';c.fillRect(0,y,w,4);for(let x=((y/42)%2)*80;x<w;x+=160)c.fillRect(x,y,3,42);}},{rep:[3,1.5]}),rough:.8,bump:.1}),smooth=mat('#F6EFE2',{map:plasterTex('#F6EFE2'),rough:.7});
 const extWin=(g,lx,y,w,h,arch=true)=>{const gl=add(g,arch?archGeo(w,h):new THREE.PlaneGeometry(w,h),winGlow,lx,arch?y:y+h/2,.04,false);const fm=mat('#FBF6EC',{rough:.5});
  for(const s of [-1,1])box(g,.16,h,.1,fm,lx+s*(w/2+.08),y,.06,.01);box(g,w+.5,.12,.3,fm,lx,y-.12,.12,.02);if(arch){add(g,new THREE.TorusGeometry(w/2+.08,.08,6,20,Math.PI),fm,lx,y+h-w/2,.08,false);box(g,.2,.3,.14,GOLDM,lx,y+h-.08,.1,.02);}else box(g,w+.4,.16,.16,fm,lx,y+h,.08,.02);
  for(let k=1;k<3;k++)box(g,.03,h-(arch?w/2:0),.04,GOLDM,lx-w/2+k*w/3,y,.06,.005);};
 for(const s of [-1,1]){const g=new THREE.Group();g.position.set(s*(W/2+.02),0,0);g.rotation.y=s*Math.PI/2;B.add(g);const Lz=D+.3;
  add(g,new THREE.PlaneGeometry(Lz,F),rust,0,F/2,.01,false);add(g,new THREE.PlaneGeometry(Lz,TOP-F),smooth,0,F+(TOP-F)/2,.01,false);box(g,Lz+.3,.3,.4,mat('#EFE5D2',{rough:.6}),0,F-.2,.15,.03);box(g,Lz+.32,.05,.42,GOLDM,0,F+.08,.15,.01);
  for(const lx of [-5.2,-3.2,3.2,5.2]){box(g,.5,TOP-F-.1,.18,smooth,lx,F,.1,.02);box(g,.6,.22,.24,GOLDM,lx,TOP-.32,.1,.02);box(g,.6,.15,.24,mat('#EFE5D2'),lx,F+.02,.1,.02);}
  const wins=s<0?[[1.6,.9,1.5,2.7],[-3.0,.9,1.5,2.7],[1.5,F+.08,1.6,3.0],[-1.1,F+.8,1.2,2.3]]:[[2.6,.95,1.3,2.5],[2.0,F+.08,1.5,2.8],[-2.5,F+.9,1.2,2.4]];
  for(const [lx,y,w,h] of wins)extWin(g,lx,y,w,h,true);}
 // the left loggia: four columns carrying the gallery's balcony, with urns of clipped box and a little table for two up top
 {const x0=-W/2-.02,xo=-17.2;box(B,2.3,.12,10,stoneM,(x0+xo)/2-.1,-.02,0,.02);
  for(const z of [-4.4,-1.47,1.47,4.4]){add(B,new THREE.CylinderGeometry(.22,.26,F-.75,20),mat('#F6EFE2',{rough:.5}),xo+.2,.1+(F-.75)/2,z);box(B,.6,.2,.6,GOLDM,xo+.2,F-.66,z,.02);box(B,.62,.18,.62,mat('#EFE5D2'),xo+.2,.1,z,.02);}
  box(B,2.4,.36,10,mat('#F3EBDC',{rough:.6}),(x0+xo)/2-.1,F-.36,0,.04);box(B,2.42,.05,10.02,GOLDM,(x0+xo)/2-.1,F-.38,0,.01);add(B,rbox(2.3,.06,9.9,.02),mat('#fff',{map:X.terrazzo||t.stone,rough:.6}),(x0+xo)/2-.1,F+.03,0,false);
  balustrade(B,[[xo-.1,-4.9,xo-.1,4.9],[xo-.1,-4.9,x0,-4.9],[xo-.1,4.9,x0,4.9]],F+.06,mat('#F6EFE2',{rough:.5}),{h:.95});
  for(const z of [-4.3,4.3]){PL.pot(B,xo+.3,F+.06,z,.3,.45,'#E4DDCF');add(B,geo('bxb',()=>new THREE.SphereGeometry(.38,14,10)),mat('#4E7A3A',{rough:.9}),xo+.3,F+.85,z);}
  {const g=new THREE.Group();g.position.set(-16.1,F+.06,-1.6);B.add(g);add(g,geo('btt',()=>new THREE.CylinderGeometry(.32,.32,.04,20)),mat('#F7F4EE'),0,.72,0);add(g,geo('btp',()=>new THREE.CylinderGeometry(.03,.05,.7,8)),ink,0,.35,0);for(const s of [-1,1])chiavari(g,0,0,s*.6,s>0?Math.PI:0,'#F4C6CE');cup(g,.08,.74,.05);bouquet(g,-.05,.74,-.05,.35);}
  PL.roseBush(B,-16.6,F+.06,2.4,.8);PL.roseBush(B,-16.6,F+.06,.6,.7,['#F2D4CF','#E46A80','#FFFFFF']);}
 // the right side: a glass winter garden off the salon, the skybridge to the clock tower above it
 {const g=new THREE.Group();g.position.set(W/2+1.17,0,2.5);B.add(g);const w=2.3,d=3.0,h=3.1;box(g,w+.2,.12,d+.2,stoneM,0,-.02,0,.02);add(g,rbox(w,.04,d,.02),mat('#fff',{map:t.check,rough:.25}),0,.1,0,false);
  const fr=mat('#F7F4EE',{rough:.4});for(const [x,z,ww,dd] of [[w/2,0,.06,d],[0,d/2,w,.06],[0,-d/2,w,.06]]){add(g,new THREE.PlaneGeometry(x?d:w,h),glass,x,h/2+.1,z,false).rotation.y=x?Math.PI/2:0;}
  for(let k=0;k<=5;k++){const z=-d/2+k*d/5;box(g,.06,h,.06,fr,w/2,.1,z,.01);}for(let k=0;k<=3;k++)box(g,.06,h,.06,fr,-w/2+k*w/3,.1,d/2,.01);box(g,w+.1,.08,d+.1,fr,0,h+.06,0,.01);
  const roof=add(g,new THREE.CylinderGeometry(w/2,w/2,d,24,1,true,-Math.PI/2,Math.PI),glass,0,h+.12,0,false);roof.rotation.x=Math.PI/2;roof.rotation.y=Math.PI/2;for(let k=0;k<=5;k++){const r=add(g,geo('cvr',()=>new THREE.TorusGeometry(1.15,.035,6,20,Math.PI)),fr,0,h+.12,-d/2+k*d/5,false);}
  PL.pot(g,-.4,.1,-.7,.36,.5,'terracotta');PL.palm2(g,-.4,.6,-.7,2.6);PL.pot(g,.5,.1,.8,.3,.45,'terracotta');PL.monstera2(g,.5,.55,.8,1.0);PL.fern(g,.6,.1,-.9,.8);
  const l=new THREE.PointLight('#FFE9C8',.5,5,1.8);l.position.set(0,2.2,0);g.add(l);}
 {const z=-2.0,x0=W/2+.02,x1=18.5,L=x1-x0,cx=(x0+x1)/2,y0=F-.32;box(B,L,.3,2.0,mat('#E9E2D6',{rough:.5}),cx,y0,z,.02);box(B,L,.04,1.2,velM('#2F5A44'),cx,F+.0,z,.01);
  const st=mat('#3A3E44',{rough:.35,metalness:.7});for(const s of [-1,1]){add(B,new THREE.PlaneGeometry(L,2.5),glass,cx,F+1.25,z+s*1.0,false);box(B,L,.08,.08,st,cx,F+2.5,z+s*1.0,.01);box(B,L,.08,.08,st,cx,F-.02,z+s*1.0,.01);}
  add(B,new THREE.PlaneGeometry(L,2.0),glass,cx,F+2.55,z,false).rotation.x=Math.PI/2;for(let k=0;k<=6;k++){const x=x0+k*L/6;for(const s of [-1,1])box(B,.07,2.55,.07,st,x,F,z+s*1.0,.01);box(B,.07,.07,2.0,st,x,F+2.52,z,.01);}
  // a trolley of envelopes on its way across
  const tr=new THREE.Group();tr.position.set(cx+.4,F+.02,z+.2);B.add(tr);box(tr,.7,.05,.45,GILT,0,.55,0,.01);box(tr,.7,.05,.45,GILT,0,.18,0,.01);for(const a of [-1,1])for(const b of [-1,1])add(tr,geo('trl',()=>new THREE.CylinderGeometry(.015,.015,.55,6)),GILT,a*.32,.3,b*.2,false);
  for(let i=0;i<8;i++)box(tr,.28,.03,.18,mat(['#FBF7EE','#F4D9D6','#E8F0F6'][i%3]),-.18+(i%2)*.36,.6+Math.floor(i/2)*.035,(rnd()-.5)*.1,.004);}
 // the clock tower: the crew's own building (ref 11), cream with gold, four clock faces and a green copper spire
 {const g=new THREE.Group();g.position.set(20.3,0,-2.0);B.add(g);A.tower=g;const tw=3.4,sm=smooth;box(g,tw+.6,.5,tw+.6,stoneM,0,-.3,0,.04);
  box(g,tw,F,tw,rust,0,.2,0,.03);box(g,tw,11.3-F-.2,tw,sm,0,F+.2,0,.03);for(const y of [F+.05,11.3])box(g,tw+.3,.3,tw+.3,mat('#EFE5D2',{rough:.6}),0,y,0,.03);box(g,tw+.32,.05,tw+.32,GOLDM,0,11.6,0,.01);
  for(let k=0;k<4;k++){const f=new THREE.Group();f.rotation.y=k*Math.PI/2;g.add(f);const z=tw/2+.01;
   if(k!==3){const gl=add(f,archGeo(.9,1.8),winGlow,0,F+1.2,z,false);add(f,archGeo(.9,1.8),winGlow,0,F+4.0,z,false);add(f,archGeo(.9,1.6),winGlow,0,1.0,z,false);}
   for(const s of [-1,1])box(f,.3,11.1,.12,mat('#F8F2E6',{rough:.5}),s*(tw/2-.15),.2,z,.01);clockFace(f,0,12.75,z+.1,.95);
   const cz=new THREE.Group();cz.position.set(0,11.9,z+.06);f.add(cz);box(cz,2.4,1.9,.12,sm,0,0,0,.02);box(cz,2.5,.18,.2,GOLDM,0,1.85,0,.02);for(const s of [-1,1])add(cz,new THREE.CylinderGeometry(.08,.1,1.8,10),GOLDM,s*1.25,.9,.08,false);}
  box(g,tw+.4,.35,tw+.4,mat('#EFE5D2',{rough:.6}),0,13.7,0,.03);box(g,tw+.42,.05,tw+.42,GOLDM,0,14.02,0,.01);
  balustrade(g,[[-tw/2-.1,-tw/2-.1,tw/2+.1,-tw/2-.1],[tw/2+.1,-tw/2-.1,tw/2+.1,tw/2+.1],[tw/2+.1,tw/2+.1,-tw/2-.1,tw/2+.1],[-tw/2-.1,tw/2+.1,-tw/2-.1,-tw/2-.1]],14.05,mat('#F6EFE2',{rough:.5}),{h:.7,gap:.24});
  const sp=add(g,new THREE.ConeGeometry(2.0,3.4,4,1),mat('#fff',{map:t.slate,rough:.55}),0,14.05+1.7,0);sp.rotation.y=Math.PI/4;
  add(g,new THREE.CylinderGeometry(.3,.3,.7,12),GOLDM,0,17.8,0);add(g,new THREE.SphereGeometry(.24,14,10),GOLDM,0,18.4,0);add(g,new THREE.ConeGeometry(.05,.9,8),GOLDM,0,19.0,0,false);
  // the door, and the AfterHarvest plate over it
  box(g,1.3,2.4,.1,mat('#2F5A44',{rough:.5}),0,.2,tw/2+.02,.02);box(g,1.5,.14,.2,GOLDM,0,2.6,tw/2+.06,.02);
  const pl=canvas(512,96,(c,w,h)=>{c.fillStyle='#2F5A44';c.fillRect(0,0,w,h);c.strokeStyle='#E2B65C';c.lineWidth=4;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#F2E2B6';c.font=`700 44px ${OLI}`;c.letterSpacing='10px';c.textAlign='center';c.textBaseline='middle';c.fillText('AFTERHARVEST',w/2+5,h/2+3);});
  add(g,new THREE.PlaneGeometry(2.6,.48),mat('#fff',{map:pl,rough:.5}),0,3.15,tw/2+.04,false);for(let k=0;k<3;k++)box(g,1.8-k*.2,.14,.4+k*.2,stoneM,0,-.06-k*.0,tw/2+.3+k*.18,.02);
  for(const s of [-1,1]){const lp=new THREE.Group();lp.position.set(s*1.0,2.0,tw/2+.2);g.add(lp);add(lp,new THREE.SphereGeometry(.16,14,10),glowM('#FFE3B0',1.6),0,0,0,false);add(lp,new THREE.CylinderGeometry(.1,.14,.12,8),GOLDM,0,.18,0,false);}}

 /* ===== the roof: a balustrade with statues and urns, a green slate mansard with oval dormers, the glass dome ===== */
 {const ex=W/2+.32,ez=D/2+.32,y=TOP+.5,stM=mat('#F6EFE2',{rough:.5});balustrade(B,[[-ex,ez,ex,ez],[ex,ez,ex,-ez],[ex,-ez,-ex,-ez],[-ex,-ez,-ex,ez]],y,stM,{h:.8,gap:.24});
  const pier=(x,z)=>{box(B,.42,.95,.42,stM,x,y,z,.02);box(B,.5,.08,.5,GOLDM,x,y+.95,z,.01);};
  const statue=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,y+1.03,z);g.rotation.y=ry;B.add(g);g.scale.setScalar(.75);const wm=mat('#F7F2EA',{rough:.45});add(g,new THREE.CylinderGeometry(.24,.36,1.2,14),wm,0,.6,0);add(g,new THREE.ConeGeometry(.45,.95,16,1,true),wm,0,.48,0);
   add(g,new THREE.SphereGeometry(.15,14,10),wm,0,1.42,0);add(g,new THREE.CylinderGeometry(.06,.07,.2,8),wm,0,1.26,0,false);for(const k of [-1,1]){const a=add(g,new THREE.CylinderGeometry(.05,.06,.6,8),wm,k*.26,1.0,.05,false);a.rotation.z=k*.35;}
   const wr=add(g,new THREE.TorusGeometry(.12,.03,6,14),GOLDM,0,1.58,0,false);wr.rotation.x=Math.PI/2;};
  const urn=(x,z)=>{add(B,geo('rurn',()=>new THREE.LatheGeometry([[0,0],[.16,0],[.12,.06],[.1,.14],[.24,.3],[.26,.46],[.18,.56],[.22,.6],[0,.6]].map(q=>new THREE.Vector2(q[0],q[1])),16)),stM,x,y+1.03,z);add(B,geo('rfl',()=>{const q=new THREE.SphereGeometry(.14,10,8);q.scale(1,1.5,1);return q;}),GOLDM,x,y+1.8,z,false);};
  for(const [x,z] of [[-ex,ez],[ex,ez],[-ex,-ez],[ex,-ez]]){pier(x,z);statue(x,z,Math.atan2(x,z));}
  for(const x of [-10.5,-5.4,5.4,10.5]){pier(x,ez);x===-5.4||x===5.4?statue(x,ez,0):urn(x,ez);}for(const z of [-2.2,2.2])for(const s of [-1,1]){pier(s*ex,z);urn(s*ex,z);}
  // the mansard
  const bx=W/2+.02,bz=D/2+.02,tx2=W/2-1.0,tz=D/2-1.0,h=2.2;const P=[],UV=[],I=[];const C=[[-1,-1],[1,-1],[1,1],[-1,1]];
  for(let s=0;s<4;s++){const a=C[s],b=C[(s+1)%4];const v=[[a[0]*bx,0,a[1]*bz],[b[0]*bx,0,b[1]*bz],[b[0]*tx2,h,b[1]*tz],[a[0]*tx2,h,a[1]*tz]];const n=P.length/3;v.forEach(q=>P.push(...q));const L=Math.hypot(v[1][0]-v[0][0],v[1][2]-v[0][2]);UV.push(0,0,L/1.6,0,L/1.6,1.6,0,1.6);I.push(n,n+2,n+1,n,n+3,n+2);}
  const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));mg.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));mg.setIndex(I);mg.computeVertexNormals();
  add(B,mg,mat('#fff',{map:t.slate,rough:.55,side:DS}),0,y,0,false);
  const ds=new THREE.Shape();ds.moveTo(-tx2,-tz);ds.lineTo(tx2,-tz);ds.lineTo(tx2,tz);ds.lineTo(-tx2,tz);ds.closePath();const dh=new THREE.Path();dh.absarc(0,-.6,3.5,0,Math.PI*2,true);ds.holes.push(dh);const dg=new THREE.ShapeGeometry(ds,40);dg.rotateX(Math.PI/2);
  add(B,dg,mat('#6B8A7C',{rough:.6,side:DS}),0,y+h,0,false);balustrade(B,[[-tx2,tz,tx2,tz],[tx2,tz,tx2,-tz],[tx2,-tz,-tx2,-tz],[-tx2,-tz,-tx2,tz]],y+h,GOLDM,{h:.32,gap:.3,base:false});
  // oval dormers on the front and both ends
  const dormer=(x,z,ry)=>{const g=new THREE.Group();g.position.set(x,y+.95,z);g.rotation.y=ry;B.add(g);box(g,1.1,1.25,1.1,mat('#F6EFE2',{rough:.55}),0,-.25,-.45,.03);const cap=add(g,new THREE.CylinderGeometry(.62,.62,1.15,16,1,false,0,Math.PI),mat('#fff',{map:t.slate,rough:.55}),0,1.0,-.45,false);cap.rotation.z=Math.PI/2;cap.rotation.y=Math.PI/2;
   const ov=add(g,new THREE.CircleGeometry(.3,24),winGlow,0,.38,.11,false);ov.scale.y=1.3;const rg=add(g,new THREE.TorusGeometry(.33,.06,8,24),GOLDM,0,.38,.12,false);rg.scale.y=1.3;add(g,geo('dkey',()=>new THREE.SphereGeometry(.08,10,8)),GOLDM,0,.86,.12,false);for(const s of [-1,1])add(g,geo('dscr',()=>new THREE.TorusGeometry(.12,.035,6,12)),GOLDM,s*.48,.0,.12,false);};
  for(const x of [-12.2,-8.4,8.4,12.2])dormer(x,D/2-.15,0);for(const s of [-1,1])dormer(s*(W/2-.15),-.3,s*Math.PI/2);
  // the dome: a drum with round windows, glass with gilt ribs, a lantern and a crown on top
  const dz=-.6,dy=TOP+.5;add(B,new THREE.CylinderGeometry(3.55,3.55,3.2,48,1,true),mat('#F6EFE2',{map:canvas(512,128,(c,w,hh)=>{c.fillStyle='#F6EFE2';c.fillRect(0,0,w,hh);for(let k=0;k<12;k++){const x=k*w/12+w/24;c.fillStyle='#C9A24B';c.fillRect(x-w/24,0,3,hh);c.fillStyle='#3E4E5E';c.beginPath();c.ellipse(x,hh*.28,12,16,0,0,7);c.fill();c.strokeStyle='#C9A24B';c.lineWidth=3;c.stroke();}c.fillStyle='#C9A24B';c.fillRect(0,0,w,6);c.fillRect(0,hh-6,w,6);}),rough:.6,side:DS}),0,dy+1.6,dz,false);
  add(B,new THREE.TorusGeometry(3.6,.12,8,48).rotateX(Math.PI/2),GOLDM,0,dy+3.2,dz,false);add(B,new THREE.TorusGeometry(3.6,.1,8,48).rotateX(Math.PI/2),GOLDM,0,dy+h+.05,dz,false);
  const domeY=dy+3.25;add(B,new THREE.SphereGeometry(3.5,40,16,0,Math.PI*2,0,Math.PI/2),glass,0,domeY,dz,false);
  for(let i=0;i<8;i++){const r=add(B,geo('drib',()=>new THREE.TorusGeometry(3.52,.06,6,32,Math.PI)),GOLDM,0,domeY,dz,false);r.rotation.y=i*Math.PI/8;}
  for(const [rr,hh] of [[3.26,1.3],[2.5,2.45]])add(B,new THREE.TorusGeometry(rr,.05,6,40).rotateX(Math.PI/2),GOLDM,0,domeY+hh,dz,false);
  const lt=new THREE.Group();lt.position.set(0,domeY+3.45,dz);B.add(lt);add(lt,new THREE.CylinderGeometry(.7,.7,.12,20),GOLDM,0,0,0,false);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;add(lt,geo('ltc',()=>new THREE.CylinderGeometry(.04,.04,.8,8)),GOLDM,Math.cos(a)*.55,.46,Math.sin(a)*.55,false);}
  add(lt,new THREE.CylinderGeometry(.5,.5,.8,16,1,true),glass,0,.46,0,false);add(lt,new THREE.SphereGeometry(.72,20,10,0,Math.PI*2,0,Math.PI/2),mat('#fff',{map:t.slate,rough:.55}),0,.86,0,false);crown(lt,0,1.52,0,.3);
  add(lt,new THREE.SphereGeometry(.26,12,10),glowM('#FFE7B8',1.4),0,.46,0,false);}
 // the open front: a gilt cornice line at each floor, so the cut reads like a dollhouse frame
 for(const s of [-1,1])box(B,9.04,.1,.08,GOLDM,s*10.5,F-.48,D/2+.02,.01);box(B,W+.04,.1,.08,GOLDM,0,TOP-.08,D/2+.02,.01);

 /* ===== where everyone stands ===== */
 A.spots={
  you:{x:0,y:.69,z:-4.15,ry:0,room:'throne',seat:.5,shot:'throne'},
  lotte:{x:2.0,y:.09,z:-1.85,ry:-1.15,room:'throne',shot:'front'},
  rocco:{x:-3.5,y:.09,z:1.2,ry:Math.PI/2,room:'throne',seat:.5,shot:'desk'},
  gus:{x:-9.1,y:.09,z:3.4,ry:.35,room:'stair',shot:'front'},
  pip:{x:-10.36,y:.08+12*(F/24)+.01,z:-4.5,ry:1.25,room:'stair',shot:'stairs'},
  noor:{x:10.45,y:.09,z:-1.3,ry:0,room:'salon',seat:.48,shot:'table'},
  ines:{x:10.55,y:.09,z:-4.3,ry:Math.PI,room:'salon',shot:'board'},
  suki:{x:-11.4,y:F+.09,z:2.2,ry:-.75,room:'gallery',shot:'front'},
  wren:{x:-8.4,y:F+.09,z:2.0,ry:0,room:'gallery',seat:.5,shot:'desk'},
  dash:{x:8.6,y:F+.09,z:-.4,ry:0,room:'office',seat:.55,shot:'desk'},
  clem:{x:12.2,y:F+.09,z:.1,ry:0,room:'office',seat:.55,shot:'desk'},
  bodhi:{x:13.7,y:F+.09,z:-1.1,ry:-.65,room:'office',shot:'front'}};
 // your iPad, in your hands on the throne
 {const ip=ipad(B,0,.69+.86,-3.78,0,SCR.slide,false);ip.rotation.x=.9;A.ipad=ip;}
 return A;}

function clockFace(p,x,y,z,r){const tex=canvas(256,256,(c,w,h)=>{c.fillStyle='#FBF8F0';c.beginPath();c.arc(128,128,124,0,7);c.fill();c.strokeStyle='#2A2420';c.lineWidth=6;c.stroke();c.fillStyle='#2A2420';c.textAlign='center';c.textBaseline='middle';c.font=`600 26px ${LIT}`;
 const R=['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'];for(let i=0;i<12;i++){const a=i/12*Math.PI*2-Math.PI/2;c.fillText(R[i],128+Math.cos(a)*94,128+Math.sin(a)*94);}
 c.lineCap='round';c.lineWidth=8;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-2.2)*55,128+Math.sin(-2.2)*55);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(128,128);c.lineTo(128+Math.cos(-1.05)*85,128+Math.sin(-1.05)*85);c.stroke();c.beginPath();c.arc(128,128,7,0,7);c.fill();});
 const g=new THREE.Group();g.position.set(x,y,z);p.add(g);add(g,geo('clr',()=>{const q=new THREE.CylinderGeometry(1,1,.14,40);q.rotateX(Math.PI/2);return q;}),GOLDM,0,0,0,false).scale.set(r,r,1);
 add(g,new THREE.CircleGeometry(r*.88,40),new THREE.MeshStandardMaterial({map:tex,roughness:.4,emissive:'#FFF6E0',emissiveMap:tex,emissiveIntensity:.25}),0,0,.075,false);return g;}
function islandMap(){return canvas(300,220,(c,w,h)=>{c.fillStyle='#F2E8D2';c.fillRect(0,0,w,h);c.strokeStyle='rgba(120,90,50,.25)';for(let i=0;i<8;i++){c.beginPath();c.moveTo(0,i*30);c.bezierCurveTo(w*.3,i*30+10,w*.6,i*30-10,w,i*30);c.stroke();}
 const P=[[40,60],[95,40],[150,70],[200,45],[250,80],[220,150],[140,170],[60,150]];c.strokeStyle='#B8902E';c.setLineDash([5,5]);c.lineWidth=2;c.beginPath();P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke();c.setLineDash([]);
 P.forEach(([x,y],i)=>{c.fillStyle=['#7C8FCF','#D99A3E','#D9765A','#4F84C4','#C0533F','#DE7F9A','#BF9A3E','#9E2430'][i];c.beginPath();c.ellipse(x,y,16,10,0,0,7);c.fill();c.fillStyle='#7FA05A';c.beginPath();c.ellipse(x,y-3,13,6,0,0,7);c.fill();});
 c.fillStyle='#5A4636';c.font=`italic 500 16px ${LIT}`;c.textAlign='center';c.fillText('the launch world',w/2,h-16);});}

export function stepThrone(A,t){const L=40,ph=(t%L)/L,f=ph*4,day=Math.min(3,Math.floor(f));
 if(A.day!==day){A.day=day;A.daySign.material.map=A.dayTex[day];}
 const grow=day===0?0:day===1?(f-1)*.42:day===2?.42+(f-2)*.48:Math.min(1,.9+(f-3)*.5);A.cash.count=Math.round(Math.max(0,Math.min(1,grow))*A.cashN);
 A.chands.forEach((c,i)=>{c.rotation.y=Math.sin(t*.25+i)*.08;});A.flames.forEach((m,i)=>{m.scale.y=1+Math.sin(t*13+i*1.7)*.14+Math.sin(t*7.3+i)*.08;m.scale.x=1+Math.sin(t*11+i)*.06;});
 (A.tass||[]).forEach((g,i)=>{g.rotation.z=Math.sin(t*1.1+i)*.05;});
 const on=Math.floor(t*.6)%A.lamps.length;A.lamps.forEach((m,i)=>m.color.set(i===on?'#FFD86A':'#5A4A2A'));
 A.caps.forEach((c,i)=>{c.position.x=7.2+((t*1.4+i*2.6)%7.4);});}
