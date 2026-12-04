import*as t from"three";import{latLonToVec3 as p}from"./globe.js";export class GreatArc extends t.Curve{constructor(r,i){super(),this.a=r.clone().normalize(),this.b=i.clone().normalize(),this.angle=this.a.angleTo(this.b),this.h=.018+.3*this.angle}getPoint(r,i=new t.Vector3){const s=Math.sin(this.angle);if(s<1e-5)return i.copy(this.a);const u=Math.sin((1-r)*this.angle)/s,h=Math.sin(r*this.angle)/s;return i.copy(this.a).multiplyScalar(u).addScaledVector(this.b,h),i.multiplyScalar(1.002+this.h*Math.sin(Math.PI*r))}}const T=`
attribute float aT;
attribute float aIdx;
attribute float aLen;
varying float vT;
varying float vIdx;
varying float vLen;
varying vec3 vN;
void main(){
  vT = aT; vIdx = aIdx; vLen = aLen;
  vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,A=`
uniform float uTime;
uniform float uProgress;
uniform float uHighlight;
uniform float uFade;
uniform vec3 uColor;
uniform vec3 uHiColor;
varying float vT;
varying float vIdx;
varying float vLen;
varying vec3 vN;
void main(){
  float delay = fract(vIdx * 0.137) * 0.35;
  float p = clamp((uProgress - delay) / 0.65, 0.0, 1.0);
  if (vT > p) discard;
  // l\xEDnea fina y lisa
  bool isHi = abs(vIdx - uHighlight) < 0.5;
  bool anyHi = uHighlight > -0.5;
  // un solo color, sin trazos ni brillos
  float alpha = 0.85;
  if (anyHi && !isHi) alpha = 0.15;
  gl_FragColor = vec4(uColor, alpha * uFade);
}`;export class ArcLayer{constructor(){this.material=new t.ShaderMaterial({vertexShader:T,fragmentShader:A,transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uProgress:{value:0},uHighlight:{value:-1},uFade:{value:1},uColor:{value:new t.Color("#4D4D4D")},uHiColor:{value:new t.Color("#1a1a1a")}}}),this.mesh=new t.Mesh(new t.BufferGeometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.curves=[]}set(r){this.curves=r.map(a=>new GreatArc(p(a.from[0],a.from[1]),p(a.to[0],a.to[1])));const i=[],s=[],u=[],h=[],g=[],v=[];let m=0;this.curves.forEach((a,c)=>{const y=Math.max(24,Math.round(a.angle*120)),x=5e-4*(r[c].thick||1),n=new t.TubeGeometry(a,y,x,4,!1),l=n.attributes.position,f=n.attributes.normal,w=n.attributes.uv;for(let e=0;e<l.count;e++)i.push(l.getX(e),l.getY(e),l.getZ(e)),s.push(f.getX(e),f.getY(e),f.getZ(e)),h.push(w.getX(e)),g.push(c),v.push(a.angle+a.h);const d=n.index.array;for(let e=0;e<d.length;e++)u.push(d[e]+m);m+=l.count,n.dispose()});const o=new t.BufferGeometry;o.setAttribute("position",new t.Float32BufferAttribute(i,3)),o.setAttribute("normal",new t.Float32BufferAttribute(s,3)),o.setAttribute("aT",new t.Float32BufferAttribute(h,1)),o.setAttribute("aIdx",new t.Float32BufferAttribute(g,1)),o.setAttribute("aLen",new t.Float32BufferAttribute(v,1)),o.setIndex(u),this.mesh.geometry.dispose(),this.mesh.geometry=o,this.material.uniforms.uProgress.value=0,this.material.uniforms.uHighlight.value=-1,this.mesh.visible=this.curves.length>0}clear(){this.set([])}}
