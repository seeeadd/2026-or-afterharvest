// The map's art kit, built from MAP_3D_STUDY.md: soft warm light, every surface textured (with a bump map),
// bevelled shapes, contact shadows, tilt-shift + bloom + a warm grade, trees made of many leaves that sway,
// crystals with facets and a travelling glint.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const P={egg:'#F9F9F7',sand:'#E8E0CF',ink:'#262119',yolk:'#C98F2E',wheat:'#C89B4B',sage:'#8A9068',dusk:'#B6AFC4',plum:'#6E6079',rose:'#C77E82',rust:'#B06A4A',poppy:'#B0503C',olive:'#5C5340',umber:'#58513F'};
export const U={time:{value:0}};
const ENV={tex:null};
const rnd=(()=>{let s=11;return ()=>(s=(s*16807)%2147483647)/2147483647;})();export {rnd};

/* ---------- renderer, light, post ---------- */
export function setup(el,{fov=24}={}){
 // antialias off: every frame goes through the composer, whose last pass is one full-screen triangle, so the canvas's own
 // multisampling had no edge to smooth and only held 4 extra copies of the screen (35 to 70 MB on an iPad). Same pixels.
 const R=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance'});const TOUCH=(navigator.maxTouchPoints||0)>1;R.setPixelRatio(Math.min(TOUCH?1.5:2,devicePixelRatio||1));R.setSize(innerWidth,innerHeight);
 R.debug.checkShaderErrors=false;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=true;R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.NoToneMapping;el.appendChild(R.domElement);
 const scene=new THREE.Scene();scene.background=skyTex();
 const pm=new THREE.PMREMGenerator(R);const env=pm.fromScene(new RoomEnvironment(),.04).texture;ENV.tex=env;
 const cam=new THREE.PerspectiveCamera(fov,innerWidth/innerHeight,1,800);
 const hemi=new THREE.HemisphereLight('#F4EEFF','#8C7FB4',1.55);scene.add(hemi);
 const sun=new THREE.DirectionalLight('#FFE2B8',2.6);sun.position.set(-30,34,-4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
 Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:120});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.0003;sun.shadow.normalBias=.035;sun.shadow.radius=4;scene.add(sun);scene.add(sun.target);
 const bounce=new THREE.DirectionalLight('#DCD2F5',.25);bounce.position.set(20,8,-14);scene.add(bounce);
 const comp=new EffectComposer(R);comp.addPass(new RenderPass(scene,cam));
 const ao=new GTAOPass(scene,cam,innerWidth,innerHeight);ao.updateGtaoMaterial({radius:.9,distanceExponent:1.4,thickness:2,scale:1.25,samples:TOUCH?8:16});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16});ao.blendIntensity=.9;comp.addPass(ao);
 const bloom=new UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.3,.35,1.08);comp.addPass(bloom);
 const tilt=new ShaderPass(TILT);comp.addPass(tilt);
 comp.addPass(new OutputPass());
 const grade=new ShaderPass(GRADE);comp.addPass(grade);
 addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight);comp.setSize(innerWidth,innerHeight);R.shadowMap.needsUpdate=true;});
 const Q={lvl:0,frames:0,acc:0,last:0,max:TOUCH?1.5:2},HOLD={on:false};
 const steps=[()=>{ao.enabled=false;},()=>{R.setPixelRatio(Math.min(1.25,devicePixelRatio||1));comp.setPixelRatio(R.getPixelRatio());},()=>{tilt.enabled=false;bloom.strength=.2;},()=>{R.setPixelRatio(1);comp.setPixelRatio(1);R.shadowMap.type=THREE.PCFShadowMap;sun.shadow.mapSize.set(1024,1024);sun.shadow.map?.dispose();sun.shadow.map=null;}];
 let sf=0;const render0=comp.render.bind(comp);comp.render=(d)=>{if(HOLD.on)return;const t=performance.now();if(sf<4){sf++;R.shadowMap.needsUpdate=true;}if(Q.last){const dt=t-Q.last;if(dt<250){Q.acc+=dt;Q.frames++;}}Q.last=t;
  if(Q.frames>=90){const avg=Q.acc/Q.frames;Q.acc=0;Q.frames=0;if(avg>24&&Q.lvl<steps.length){steps[Q.lvl++]();R.shadowMap.needsUpdate=true;}}render0(d);};
 // memory (Thea, 3 Dec: the iPad reloaded the page by itself when it ran out). Leaving the page hands its graphics memory
 // back at once instead of when the browser gets round to it; a page kept in the back-forward cache is reloaded fresh
 // when it comes back (its graphics are gone by then). The calculator hides an island it is not showing: {pause:true}
 // stops drawing it.
 addEventListener('pagehide',()=>{try{R.forceContextLoss();}catch(e){}});
 addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
 addEventListener('message',e=>{const d=e.data||{};if(d.pause!=null&&!d.plan)HOLD.on=!!d.pause;});
 window.__kit={R,scene,cam,sun,comp,ao,Q,shadowsNow:()=>{R.shadowMap.needsUpdate=true;}};return {R,scene,cam,sun,comp,env,tilt,ao,bloom};}
// tilt-shift: sharp band in the middle, soft above and below (a miniature on a table)
const TILT={uniforms:{tDiffuse:{value:null},focus:{value:.52},band:{value:.26},amt:{value:1.5},res:{value:new THREE.Vector2(1,1)}},
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform sampler2D tDiffuse;uniform float focus,band,amt;varying vec2 vUv;
 void main(){float d=max(0.,abs(vUv.y-focus)-band)/(1.-band);float r=d*d*amt/600.;vec4 c=vec4(0.);float t=0.;
  for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){vec2 o=vec2(float(i),float(j))*r*1.5;float w=1.-length(vec2(i,j))/3.6;c+=texture2D(tDiffuse,vUv+o)*w;t+=w;}
  gl_FragColor=c/t;}`};
// warm grade: lifted, slightly warm shadows, creamy highlights, a touch less saturation, soft vignette
const GRADE={uniforms:{tDiffuse:{value:null}},vertexShader:TILT.vertexShader,
 fragmentShader:`uniform sampler2D tDiffuse;varying vec2 vUv;void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;
  c=c*c*(3.-2.*c)*.35+c*.65;
  float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.12);
  c+=vec3(.018,.008,-.012)*smoothstep(.45,1.,l)+vec3(-.006,-.004,.014)*(1.-smoothstep(0.,.45,l));
  float v=smoothstep(1.1,.4,length((vUv-.5)*vec2(1.1,1.)));c*=mix(.88,1.,v);gl_FragColor=vec4(clamp(c,0.,1.),1.);}`};
function skyTex(){const c=document.createElement('canvas');c.width=4;c.height=512;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,512);
 g.addColorStop(0,'#F3EEF6');g.addColorStop(.45,'#FBF8F2');g.addColorStop(1,'#E6DFEE');x.fillStyle=g;x.fillRect(0,0,4,512);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;}

/* ---------- textures (each one doubles as its own bump map) ---------- */
// TEX.s below 1 draws every canvas texture at that scale (the world map sees each island from far away); the drawing is the same
export const TEX={s:1};
export function canvas(w,h,f,{rep=[1,1],srgb=true}={}){const c=document.createElement('canvas'),s=TEX.s;c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));const x=c.getContext('2d');if(s!==1)x.scale(c.width/w,c.height/h);f(x,w,h);const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);return t;}
const TC={};
export function woodTex(base='#C4966A',planks=8,key='w'){const k=key+base+planks;if(TC[k])return TC[k];
 const t=canvas(512,512,(c,W,H)=>{const ph=H/planks;for(let i=0;i<planks;i++){const off=(i*137)%W;const col=new THREE.Color(base).offsetHSL((rnd()-.5)*.015,(rnd()-.5)*.05,(rnd()-.5)*.07);
  c.fillStyle='#'+col.getHexString();c.fillRect(0,i*ph,W,ph);
  for(let g=0;g<14;g++){c.strokeStyle=`rgba(80,50,25,${.05+rnd()*.08})`;c.lineWidth=1+rnd()*1.5;c.beginPath();const y=i*ph+rnd()*ph;c.moveTo(0,y);for(let x=0;x<=W;x+=32)c.lineTo(x,y+Math.sin(x*.02+g)*2.2);c.stroke();}
  c.fillStyle='rgba(255,240,215,.18)';c.fillRect(0,i*ph+2,W,3);c.fillStyle='rgba(60,35,15,.45)';c.fillRect(0,i*ph,W,2);c.fillRect(off,i*ph,3,ph);
  c.fillStyle='rgba(60,35,15,.5)';[off+10,off-12].forEach(x=>{c.beginPath();c.arc((x+W)%W,i*ph+ph*.3,2.4,0,7);c.fill();c.beginPath();c.arc((x+W)%W,i*ph+ph*.7,2.4,0,7);c.fill();});}});
 return TC[k]=t;}
export function printTex(kind,a,b,s=32){const k='p'+kind+a+b+s;if(TC[k])return TC[k];const t=canvas(256,256,(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);
 if(kind==='gingham'){c.fillStyle=b;c.globalAlpha=.45;for(let x=0;x<W;x+=s*2)c.fillRect(x,0,s,H);for(let y=0;y<H;y+=s*2)c.fillRect(0,y,W,s);c.globalAlpha=.35;for(let x=0;x<W;x+=s*2)for(let y=0;y<H;y+=s*2)c.fillRect(x,y,s,s);}
 if(kind==='dots'){c.fillStyle=b;for(let y=0;y<H;y+=s)for(let x=(y/s%2)*s/2;x<W;x+=s){c.beginPath();c.arc(x+s/4,y+s/4,s*.13,0,7);c.fill();}}
 if(kind==='stripes'){c.fillStyle=b;for(let x=0;x<W;x+=s)c.fillRect(x,0,s/2,H);}
 if(kind==='weave'){for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){c.fillStyle=`rgba(${(x+y)%8?'0,0,0':'255,255,255'},.05)`;c.fillRect(x,y,2,4);}}
 if(kind==='floral'){for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H;c.fillStyle=b;for(let p=0;p<5;p++){const an=p/5*6.28;c.beginPath();c.ellipse(x+Math.cos(an)*6,y+Math.sin(an)*6,5,3.4,an,0,7);c.fill();}c.fillStyle='#F2D27A';c.beginPath();c.arc(x,y,3,0,7);c.fill();}}
 for(let i=0;i<4000;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'40,30,20'},.035)`;c.fillRect(rnd()*W,rnd()*H,1.5,1.5);}});return TC[k]=t;}
export function wallpaperTex(a,b,kind='stripe'){const k='wp'+a+b+kind;if(TC[k])return TC[k];const t=canvas(512,512,(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);
 if(kind==='stripe'){for(let x=0;x<W;x+=32){c.fillStyle=b;c.globalAlpha=.55;c.fillRect(x,0,14,H);c.globalAlpha=1;c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x+15,0,2,H);}}
 if(kind==='sprig'){c.strokeStyle=b;c.fillStyle=b;c.lineWidth=2;for(let y=0;y<H;y+=64)for(let x=(y/64%2)*32;x<W;x+=64){c.beginPath();c.moveTo(x+16,y+30);c.quadraticCurveTo(x+18,y+16,x+24,y+8);c.stroke();[[x+20,y+18],[x+25,y+12],[x+15,y+22]].forEach(([u,v],i)=>{c.beginPath();c.ellipse(u,v,4,2.2,i?.6:-.6,0,7);c.fill();});}}
 // soft shading toward the floor and the ceiling (the contact darkness the study asks for)
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(70,50,40,.12)');g.addColorStop(.12,'rgba(0,0,0,0)');g.addColorStop(.85,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(70,50,40,.18)');c.fillStyle=g;c.fillRect(0,0,W,H);
 for(let i=0;i<5000;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'60,45,30'},.03)`;c.fillRect(rnd()*W,rnd()*H,2,2);}});return TC[k]=t;}
export function rugTex(a,b,cc){const k='rug'+a+b+cc;if(TC[k])return TC[k];const t=canvas(512,512,(c,W,H)=>{c.fillStyle=a;c.fillRect(0,0,W,H);c.strokeStyle=b;c.lineWidth=18;c.strokeRect(26,26,W-52,H-52);c.lineWidth=5;c.strokeStyle=cc;c.strokeRect(52,52,W-104,H-104);
 c.fillStyle=cc;for(let i=0;i<8;i++){const an=i/8*6.28;c.beginPath();c.ellipse(W/2+Math.cos(an)*70,H/2+Math.sin(an)*70,26,14,an,0,7);c.fill();}c.fillStyle=b;c.beginPath();c.arc(W/2,H/2,30,0,7);c.fill();
 for(let y=0;y<H;y+=3){c.fillStyle='rgba(0,0,0,.035)';c.fillRect(0,y,W,1);}},{rep:[1,1]});return TC[k]=t;}
export function grassTex(){if(TC.grass)return TC.grass;const t=canvas(1024,1024,(c,W,H)=>{c.fillStyle='#9FB570';c.fillRect(0,0,W,H);
 for(let i=0;i<40;i++){const g=c.createRadialGradient(rnd()*W,rnd()*H,0,0,0,0);c.fillStyle=`rgba(${rnd()<.5?'118,145,82':'190,205,140'},.3)`;c.beginPath();c.arc(rnd()*W,rnd()*H,40+rnd()*90,0,7);c.fill();}
 const cols=['#93AB66','#ABC07E','#87A05C','#B6C88A','#9BB26D'];for(let i=0;i<9000;i++){c.fillStyle=cols[i%5];const x=rnd()*W,y=rnd()*H,a=rnd()*6.28;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9-4);c.lineTo(x+Math.cos(a+.5)*6,y+Math.sin(a+.5)*6);c.closePath();c.fill();}
 for(let i=0;i<220;i++){c.fillStyle=['#F4EFE6','#E8B9BC','#F2D27A','#D9CFE8'][i%4];c.beginPath();c.arc(rnd()*W,rnd()*H,2.2,0,7);c.fill();}},{rep:[1,1]});return TC.grass=t;}
export function plasterTex(col){const k='pl'+col;if(TC[k])return TC[k];const t=canvas(256,256,(c,W,H)=>{c.fillStyle=col;c.fillRect(0,0,W,H);for(let i=0;i<5000;i++){c.fillStyle=`rgba(${rnd()<.5?'255,255,255':'70,50,30'},${.03+rnd()*.04})`;c.fillRect(rnd()*W,rnd()*H,2+rnd()*2,2);}});return TC[k]=t;}

/* ---------- materials ---------- */
const MC={};
// the cache key names a texture by its id: JSON.stringify would call the texture's toJSON first, which encodes the whole image
const okey=o=>Object.keys(o).map(k=>{const v=o[k];return k+':'+(v&&v.isTexture?v.uuid:v&&v.isColor?v.getHexString():typeof v==='object'&&v?JSON.stringify(v):v);}).join('|');
export function mat(col,o={}){const k=col+'#'+okey(o);if(MC[k])return MC[k];
 const m=new THREE.MeshStandardMaterial({color:col,roughness:o.rough??.86,metalness:0,map:o.map||null,bumpMap:o.bump?(o.map||null):null,bumpScale:o.bump||0,transparent:!!o.opacity,opacity:o.opacity??1,side:o.side||THREE.FrontSide,emissive:o.glow||'#000',emissiveIntensity:o.glow?1:0});return MC[k]=m;}
export function crystalMat(col){const k='cr'+col;if(MC[k])return MC[k];const c=new THREE.Color(col);
 // quartz in the island's own colour (Thea, 3 Dec: "should all the crystals underneath be pink?" They were: every crystal
 // was blended 95% toward one rose blush). Bright facet edges and a sheen in the same hue; a near-white colour stays clear quartz
 const W=new THREE.Color('#FFFFFF'),tint=W.clone().lerp(c,.78),glow=c.clone().lerp(W,.15);
 const m=new THREE.MeshPhysicalMaterial({color:tint,roughness:.04,metalness:0,clearcoat:1,clearcoatRoughness:.02,flatShading:true,transparent:true,opacity:.86,emissive:glow,emissiveIntensity:.26,iridescence:0,sheen:.8,sheenColor:c.clone().lerp(W,.35),sheenRoughness:.25,attenuationColor:c.clone(),specularIntensity:1,specularColor:W.clone().lerp(c,.25),envMap:ENV.tex,envMapIntensity:.55,depthWrite:true});
 return MC[k]=m;}

/* ---------- shapes ---------- */
const GC={};export const geo=(k,f)=>GC[k]||(GC[k]=f());
// the shared shapes, for a page that lets go of its own copies once it is built (the world: geoSet, then geoClear)
export const geoSet=()=>new Set(Object.values(GC));export function geoClear(){for(const k in GC)delete GC[k];}
export const rbox=(w,h,d,r)=>geo(`rb${w}_${h}_${d}_${r}`,()=>new RoundedBoxGeometry(w,h,d,3,Math.min(r??Math.min(w,h,d)*.12,w/2-.001,h/2-.001,d/2-.001)));
export function add(p,g,m,x=0,y=0,z=0,sh=true){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=sh;o.receiveShadow=true;p.add(o);return o;}
// a box sitting on y (bottom at y)
export const box=(p,w,h,d,m,x=0,y=0,z=0,r)=>add(p,rbox(w,h,d,r),typeof m==='string'?mat(m):m,x,y+h/2,z);
// a soft contact shadow under an object
const blobT=canvas(128,128,(c,W,H)=>{const g=c.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'rgba(40,28,48,.55)');g.addColorStop(.55,'rgba(40,28,48,.22)');g.addColorStop(1,'rgba(40,28,48,0)');c.fillStyle=g;c.fillRect(0,0,W,H);},{srgb:false});
const blobM=new THREE.MeshBasicMaterial({map:blobT,transparent:true,depthWrite:false,opacity:.75});
export function blob(p,w,d,x=0,y=.01,z=0){const m=new THREE.Mesh(geo('blob',()=>new THREE.PlaneGeometry(1,1)),blobM);m.rotation.x=-Math.PI/2;m.scale.set(w,d,1);m.position.set(x,y,z);m.renderOrder=1;p.add(m);return m;}
// puffy cushion with piping along its edge
export function cushion(p,w,h,d,m,pipe,x,y,z){const g=new THREE.Group();g.position.set(x,y,z);p.add(g);const c=add(g,rbox(w,h,d,Math.min(h*.48,w*.3)),m,0,h/2,0);
 if(pipe){const r=Math.min(h*.48,w*.3);const sh=new THREE.Shape();const W=w/2-.02,D=d/2-.02,rr=Math.min(r,W,D);sh.moveTo(-W+rr,-D);sh.lineTo(W-rr,-D);sh.quadraticCurveTo(W,-D,W,-D+rr);sh.lineTo(W,D-rr);sh.quadraticCurveTo(W,D,W-rr,D);sh.lineTo(-W+rr,D);sh.quadraticCurveTo(-W,D,-W,D-rr);sh.lineTo(-W,-D+rr);sh.quadraticCurveTo(-W,-D,-W+rr,-D);
  const pts=sh.getSpacedPoints(80).map(v=>new THREE.Vector3(v.x,0,v.y));const tube=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),120,.025,6,true);add(g,tube,pipe,0,h*.52,0,false);}
 return g;}

/* ---------- plants ---------- */
const leafG=geo('leaf',()=>{const s=new THREE.Shape();s.moveTo(0,0);s.quadraticCurveTo(.14,.12,0,.36);s.quadraticCurveTo(-.14,.12,0,0);const g=new THREE.ShapeGeometry(s,6);g.translate(0,-.05,0);
 const pos=g.attributes.position;for(let i=0;i<pos.count;i++){const y=pos.getY(i),x=pos.getX(i);pos.setZ(i,Math.abs(x)*.4-y*y*.3);}g.computeVertexNormals();return g;});
// make any material sway with the wind (stronger further from the ground)
export function sway(m,amp=.12,speed=1){const s=m.clone();s.onBeforeCompile=sh=>{sh.uniforms.uT=U.time;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 #ifdef USE_INSTANCING
  vec4 wp0=modelMatrix*instanceMatrix*vec4(transformed,1.);
 #else
  vec4 wp0=modelMatrix*vec4(transformed,1.);
 #endif
 float hgt=clamp(wp0.y*.18,0.,1.6);float ph=wp0.x*.35+wp0.z*.27;
 transformed.x+=sin(uT*${speed.toFixed(2)}+ph)*${amp.toFixed(3)}*hgt+sin(uT*${(speed*4.3).toFixed(2)}+ph*3.)*${(amp*.25).toFixed(3)};
 transformed.z+=cos(uT*${(speed*.8).toFixed(2)}+ph*1.3)*${(amp*.6).toFixed(3)}*hgt;`);};s.customProgramCacheKey=()=>'sway'+amp+speed;return s;}
// a leafy tree: trunk with roots, a canopy of many leaves in clumps (dark inside, light outside)
export function leafTree(parent,x,z,h=4,cols=['#8FA36A','#9FB277','#7E9660','#AEBF86'],trunk='#8A6448'){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 const tg=new THREE.CylinderGeometry(h*.05,h*.085,h*.62,10,4);const pos=tg.attributes.position;for(let i=0;i<pos.count;i++){const y=pos.getY(i);pos.setX(i,pos.getX(i)+Math.sin(y*1.7)*.06*h);}tg.computeVertexNormals();
 add(g,tg,mat(trunk,{map:barkTex(),bump:.04}),0,h*.31,0);for(let i=0;i<4;i++){const r=add(g,geo('root',()=>new THREE.ConeGeometry(.16,.7,6)),mat(trunk),Math.cos(i*1.6)*.18*h/4,.12,Math.sin(i*1.6)*.18*h/4);r.rotation.set(Math.sin(i*1.6)*1.1,0,-Math.cos(i*1.6)*1.1);}
 // inner volume so the canopy never looks empty
 const inner=add(g,new THREE.SphereGeometry(h*.27,16,12),sway(mat(new THREE.Color(cols[2]).offsetHSL(0,0,-.12).getStyle(),{rough:1}),.05),0,h*.78,0);inner.scale.set(1.15,.9,1.15);
 const N=Math.round(260*h/4);const im=new THREE.InstancedMesh(leafG,sway(mat('#ffffff',{rough:.75,side:THREE.DoubleSide}),.08,1.1),N);im.castShadow=true;im.receiveShadow=true;
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();const clumps=[[0,.9,0,.33],[.22,.74,.1,.25],[-.2,.76,-.08,.25],[.05,.7,.22,.22],[-.06,1.05,-.05,.2]];
 for(let i=0;i<N;i++){const cl=clumps[i%clumps.length];const dir=new THREE.Vector3(rnd()-.5,rnd()-.4,rnd()-.5).normalize();v.set(cl[0]*h,cl[1]*h,cl[2]*h).addScaledVector(dir,cl[3]*h*(.8+rnd()*.25));
  e.set(rnd()*6.28,rnd()*6.28,rnd()*6.28);q.setFromEuler(e);sc.setScalar(h*.3*(.8+rnd()*.5));m.compose(v,q,sc);im.setMatrixAt(i,m);
  const light=THREE.MathUtils.clamp((dir.y+1)/2+.2,0,1);const col=new THREE.Color(cols[i%cols.length]).offsetHSL(0,0,(light-.5)*.14);im.setColorAt(i,col);}
 g.add(im);blob(parent,h*.9,h*.9,x+h*.12,.06,z+h*.08);return g;}
let _bark;function barkTex(){if(_bark)return _bark;return _bark=canvas(128,256,(c,W,H)=>{c.fillStyle='#8A6448';c.fillRect(0,0,W,H);for(let i=0;i<60;i++){c.strokeStyle=`rgba(${rnd()<.5?'60,40,25':'170,130,95'},.35)`;c.lineWidth=2+rnd()*3;const x=rnd()*W;c.beginPath();c.moveTo(x,0);c.bezierCurveTo(x+8,H*.3,x-8,H*.7,x+4,H);c.stroke();}},{rep:[2,1]});}
// a crystal tree: a real trunk, and a canopy of many small shards in clumps that sway and catch the light
export function crystalTree(parent,x,z,h=4,cols=[P.dusk,'#CDBFD9','#E3D3EC']){const g=new THREE.Group();g.position.set(x,0,z);parent.add(g);
 const tg=new THREE.CylinderGeometry(h*.045,h*.08,h*.6,8,3);add(g,tg,mat('#8A6A54',{map:barkTex(),bump:.04}),0,h*.3,0);
 const shard=geo('shard',()=>{const s=new THREE.OctahedronGeometry(.5,0);s.scale(.55,1.25,.55);return s;});
 const N=Math.round(70*h/4);cols.forEach((col,ci)=>{const n=Math.ceil(N/cols.length);const im=new THREE.InstancedMesh(shard,sway(crystalMat(col),.06,.9),n);im.castShadow=true;
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();
  for(let i=0;i<n;i++){const dir=new THREE.Vector3(rnd()-.5,rnd()*.9-.25,rnd()-.5).normalize();v.set(0,h*.8,0).addScaledVector(dir,h*.3*(.4+rnd()*.7));
   e.set(dir.z*.9+(rnd()-.5)*.4,rnd()*6.28,-dir.x*.9+(rnd()-.5)*.4);q.setFromEuler(e);sc.setScalar(h*.22*(.55+rnd()*.7));m.compose(v,q,sc);im.setMatrixAt(i,m);}
  g.add(im);});
 blob(parent,h*.8,h*.8,x+h*.1,.06,z+h*.06);return g;}
// grass tufts and little flowers across a ground area
export function meadow(parent,n,area,avoid=()=>false){const tuft=geo('tuft',()=>{const g=new THREE.ConeGeometry(.08,.42,3,1);g.translate(0,.21,0);return g;});
 const im=new THREE.InstancedMesh(tuft,sway(mat('#ffffff',{rough:.9}),.05,1.4),n*3);const m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),sc=new THREE.Vector3();let k=0;
 for(let i=0;i<n;i++){const [x,z]=area();if(avoid(x,z))continue;for(let j=0;j<3;j++){v.set(x+(rnd()-.5)*.25,0,z+(rnd()-.5)*.25);e.set((rnd()-.5)*.5,rnd()*3,(rnd()-.5)*.5);q.setFromEuler(e);sc.set(1,.7+rnd()*.7,1);m.compose(v,q,sc);im.setMatrixAt(k,m);im.setColorAt(k,new THREE.Color(['#9DAE70','#B4C285','#8FA266'][k%3]));k++;}}
 im.count=k;im.receiveShadow=true;parent.add(im);
 const fl=new THREE.InstancedMesh(geo('fl',()=>new THREE.SphereGeometry(.09,8,6)),sway(mat('#ffffff',{rough:.6}),.05,1.4),Math.round(n/3));let f=0;
 for(let i=0;i<n/3;i++){const [x,z]=area();if(avoid(x,z))continue;v.set(x,.32,z);sc.setScalar(1);m.compose(v,q.identity(),sc);fl.setMatrixAt(f,m);fl.setColorAt(f,new THREE.Color(['#F9F4EC','#E7AFB3','#F0CF78','#CFC2E6'][f%4]));f++;}
 fl.count=f;parent.add(fl);}

/* ---------- crystal glint: a small star that travels over crystals ---------- */
export function glints(parent,targets,n=6){const t=canvas(64,64,(c)=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,250,240,.6)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64);c.fillStyle='#fff';c.fillRect(30,4,4,56);c.fillRect(4,30,56,4);},{srgb:false});
 const sm=new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});const out=[];
 for(let i=0;i<n;i++){const s=new THREE.Sprite(sm.clone());s.scale.setScalar(.9);parent.add(s);out.push({s,i,tg:targets[i%targets.length],ph:rnd()*10});}
 return t2=>out.forEach(o=>{const k=((t2*.35+o.ph)%3)/3;const p=o.tg();o.s.position.set(p.x,p.y,p.z);o.s.material.opacity=Math.max(0,Math.sin(k*Math.PI*2))**3;o.s.material.rotation=t2;});}

/* ============ performance: bake static meshes, a light budget, adaptive quality ============
   bake(root,{keep}) turns every static mesh under root into a handful of meshes, one per material (and shadow flag),
   in root's own space. Anything animated must be listed in keep (its whole subtree is left alone); InstancedMeshes,
   invisible meshes and materials with their own shader hooks (swaying leaves) are left alone too. */
export function collectRefs(...objs){const out=new Set(),seen=new Set();const walk=(v,d)=>{if(!v||typeof v!=='object'||seen.has(v)||d>4)return;seen.add(v);if(v.isObject3D){out.add(v);return;}if(v.isTexture||v.isMaterial||v.isBufferGeometry)return;for(const k in v)walk(v[k],d+1);};objs.forEach(o=>walk(o,0));return out;}
const VCM={};
// a shared shape is expanded once (bake used to rebuild a rounded box from scratch every time it copied one)
const NI=new WeakMap();
export function bake(root,{keep=new Set(),minCaster=.12,freezeKept=false}={}){root.updateMatrixWorld(true);if(freezeKept)keep.forEach(k=>k.traverse&&k.traverse(o=>{if(o.isMesh&&o!==root)o.castShadow=false;}));const inv=new THREE.Matrix4().copy(root.matrixWorld).invert();
 const skip=new Set();keep.forEach(k=>k.traverse&&k.traverse(o=>skip.add(o)));
 const buckets=new Map(),done=[];const m4=new THREE.Matrix4(),sph=new THREE.Sphere();
 const visible=o=>{for(let p=o;p&&p!==root;p=p.parent)if(!p.visible)return false;return true;};
 const prep=(g,mx)=>{let b=NI.get(g);if(!b){b=g.index?g.toNonIndexed():g;NI.set(g,b);}let n=new THREE.BufferGeometry().copy(b);for(const k of Object.keys(n.attributes))if(!['position','normal','uv'].includes(k))n.deleteAttribute(k);n.morphAttributes={};
  if(!n.attributes.normal)n.computeVertexNormals();if(!n.attributes.uv)n.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count*2),2));
  n.applyMatrix4(mx);if(mx.determinant()<0){const p=n.attributes.position.array,no=n.attributes.normal.array,uv=n.attributes.uv.array;for(let i=0;i<p.length;i+=9){for(let k=0;k<3;k++){[p[i+3+k],p[i+6+k]]=[p[i+6+k],p[i+3+k]];[no[i+3+k],no[i+6+k]]=[no[i+6+k],no[i+3+k]];}const j=i/9*6;[uv[j+2],uv[j+4]]=[uv[j+4],uv[j+2]];[uv[j+3],uv[j+5]]=[uv[j+5],uv[j+3]];}}return n;};
 const slice=(g,start,count)=>{const s=new THREE.BufferGeometry();for(const k of ['position','normal','uv']){const a=g.attributes[k];s.setAttribute(k,new THREE.BufferAttribute(a.array.slice(start*a.itemSize,(start+count)*a.itemSize),a.itemSize));}return s;};
 // plain-colour materials (no textures, opaque) share one material per finish, with the colour baked into the vertices
 const plain=m=>!m.transparent&&!m.map&&!m.bumpMap&&!m.alphaMap&&!m.emissiveMap&&!m.normalMap&&!m.envMap&&m.visible&&(m.type==='MeshStandardMaterial'||m.type==='MeshBasicMaterial')&&(m.type==='MeshBasicMaterial'||!m.emissive||m.emissiveIntensity===0||m.emissive.getHex()===0);
 const push=(m,g,cast)=>{let key,mm=m;
  if(plain(m)){key=(m.type==='MeshBasicMaterial'?'B':'S')+'|'+(m.roughness??0).toFixed(2)+'|'+(m.metalness??0).toFixed(2)+'|'+m.side+'|'+(m.flatShading?1:0)+'|'+(m.toneMapped?1:0);mm=VCM[key]||(VCM[key]=m.type==='MeshBasicMaterial'?new THREE.MeshBasicMaterial({vertexColors:true,side:m.side,toneMapped:m.toneMapped}):new THREE.MeshStandardMaterial({vertexColors:true,roughness:m.roughness,metalness:m.metalness,side:m.side,flatShading:m.flatShading}));
   const n=g.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){c[i*3]=m.color.r;c[i*3+1]=m.color.g;c[i*3+2]=m.color.b;}g.setAttribute('color',new THREE.BufferAttribute(c,3));}
  key=(key||m.uuid)+(cast?'c':'');let b=buckets.get(key);if(!b)buckets.set(key,b={m:mm,cast,list:[]});b.list.push(g);};
 root.traverse(o=>{if(o===root||!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||skip.has(o)||!o.geometry?.attributes?.position||!visible(o))return;
  const ms=Array.isArray(o.material)?o.material:[o.material];if(ms.some(m=>Object.prototype.hasOwnProperty.call(m,'onBeforeCompile')||m.isShaderMaterial))return;
  m4.multiplyMatrices(inv,o.matrixWorld);if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();sph.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld);
  const cast=o.castShadow&&sph.radius>=minCaster;const g=prep(o.geometry,m4);
  if(Array.isArray(o.material)){const groups=g.groups.length?g.groups:[{start:0,count:g.attributes.position.count,materialIndex:0}];for(const gr of groups){const cnt=Math.min(gr.count,g.attributes.position.count-gr.start);if(cnt>0)push(o.material[gr.materialIndex],slice(g,gr.start,cnt),cast);}}
  else push(o.material,g,cast);done.push(o);});
 const doneS=new Set(done);for(const o of done){for(const c of [...o.children])if(!doneS.has(c))o.parent.attach(c);o.parent.remove(o);}
 for(const {m,cast,list} of buckets.values()){list.forEach(g=>{g.groups=[];});const g=mergeGeometries(list,false);if(!g)continue;g.computeBoundingSphere();const mesh=new THREE.Mesh(g,m);mesh.castShadow=cast;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;mesh.userData.baked=true;root.add(mesh);}
 return {merged:done.length,meshes:buckets.size};}
// keep only the strongest point and spot lights (each extra light costs every pixel of every surface)
export function lightBudget(scene,n){const ls=[];scene.traverse(o=>{if(o.isPointLight||o.isSpotLight)ls.push(o);});ls.sort((a,b)=>b.intensity*(b.distance||40)-a.intensity*(a.distance||40));ls.slice(n).forEach(l=>{l.parent.remove(l);});return ls.length;}
