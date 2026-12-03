// three's RoundedBoxGeometry (r160), the same vertices, normals, UVs and groups, built from a cached unit template.
// three's own version subdivides a box and measures every vertex's angle each time it makes one: 0.9 s of the planning
// island's first build. Every page maps 'three/addons/geometries/RoundedBoxGeometry.js' here in its import map, so every
// module that makes a rounded box gets this one. Checked against three's to the last float (scratchpad/vendor/rbtest.mjs).
import {BufferGeometry,BufferAttribute,BoxGeometry,Vector3} from 'three';

const T=new Map(),_n=new Vector3(),_t=new Vector3(),_f=new Vector3();
// per side: the face direction, then for u and v: [uvAxis, projectionAxis, side length (0 width, 1 height, 2 depth), 1 - value]
const SIDES=[
 [[1,0,0],['z','y',2,0],['y','z',1,1]],
 [[-1,0,0],['z','y',2,1],['y','z',1,1]],
 [[0,1,0],['x','z',0,1],['z','x',2,0]],
 [[0,-1,0],['x','z',0,1],['z','x',2,1]],
 [[0,0,1],['x','y',0,1],['y','x',1,1]],
 [[0,0,-1],['x','y',0,0],['y','x',1,1]]];

function template(seg){let t=T.get(seg);if(t)return t;
 const g=new BoxGeometry(1,1,1,seg,seg,seg),g2=g.toNonIndexed(),P=g2.attributes.position.array,n=P.length/3;
 const N=new Float64Array(n*3),S=new Float64Array(n*3),A=new Float64Array(n*2),POS=new Uint8Array(n*2),L=new Uint8Array(n*2),FL=new Uint8Array(n*2);
 const faceTris=P.length/6,h=.5/seg,halfArc=Math.PI/4;
 for(let i=0,j=0;i<P.length;i+=3,j+=2){
  _n.fromArray(P,i);S[i]=Math.sign(_n.x);S[i+1]=Math.sign(_n.y);S[i+2]=Math.sign(_n.z);
  _n.x-=Math.sign(_n.x)*h;_n.y-=Math.sign(_n.y)*h;_n.z-=Math.sign(_n.z)*h;_n.normalize();
  N[i]=_n.x;N[i+1]=_n.y;N[i+2]=_n.z;
  const sd=SIDES[Math.floor(i/faceTris)];_f.set(sd[0][0],sd[0][1],sd[0][2]);
  for(let c=0;c<2;c++){const [ua,pa,li,fl]=sd[c+1];_t.copy(_n);_t[pa]=0;_t.normalize();
   A[j+c]=1.0-(_t.angleTo(_f)/halfArc);POS[j+c]=Math.sign(_t[ua])===1?1:0;L[j+c]=li;FL[j+c]=fl;}}
 t={n,N,S,A,POS,L,FL,groups:g.groups.map(x=>({start:x.start,count:x.count,materialIndex:x.materialIndex}))};
 g.dispose();g2.dispose();T.set(seg,t);return t;}

class RoundedBoxGeometry extends BufferGeometry{
 constructor(width=1,height=1,depth=1,segments=2,radius=.1){super();
  segments=segments*2+1;radius=Math.min(width/2,height/2,depth/2,radius);
  this.type='BoxGeometry';
  this.parameters={width:1,height:1,depth:1,widthSegments:segments,heightSegments:segments,depthSegments:segments};
  // one segment: three's version is the plain unit box it starts from
  if(segments===1){const b=new BoxGeometry(1,1,1,1,1,1);this.setIndex(b.index);for(const k in b.attributes)this.setAttribute(k,b.attributes[k]);b.groups.forEach(x=>this.addGroup(x.start,x.count,x.materialIndex));return;}
  const t=template(segments),n=t.n,pos=new Float32Array(n*3),nor=new Float32Array(n*3),uv=new Float32Array(n*2);
  const bx=width*.5-radius,by=height*.5-radius,bz=depth*.5-radius,N=t.N,S=t.S;
  for(let i=0;i<n*3;i+=3){
   pos[i]=bx*S[i]+N[i]*radius;pos[i+1]=by*S[i+1]+N[i+1]*radius;pos[i+2]=bz*S[i+2]+N[i+2]*radius;
   nor[i]=N[i];nor[i+1]=N[i+1];nor[i+2]=N[i+2];}
  const totArcLength=2*Math.PI*radius/4,len=[width,height,depth],arc=[0,0,0],lenUv=[0,0,0];
  for(let k=0;k<3;k++){const centerLength=Math.max(len[k]-2*radius,0);arc[k]=.5*totArcLength/(totArcLength+centerLength);lenUv[k]=centerLength/(totArcLength+centerLength);}
  const A=t.A,POS=t.POS,L=t.L,FL=t.FL;
  for(let j=0;j<n*2;j++){const k=L[j],a=A[j],v=POS[j]?a*arc[k]:lenUv[k]+arc[k]+arc[k]*(1.0-a);uv[j]=FL[j]?1.0-v:v;}
  this.setAttribute('position',new BufferAttribute(pos,3));this.setAttribute('normal',new BufferAttribute(nor,3));this.setAttribute('uv',new BufferAttribute(uv,2));
  t.groups.forEach(x=>this.addGroup(x.start,x.count,x.materialIndex));}
 copy(s){super.copy(s);this.parameters=Object.assign({},s.parameters);return this;}
}

export {RoundedBoxGeometry};
