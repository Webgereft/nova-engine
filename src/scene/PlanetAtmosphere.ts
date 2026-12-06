import * as THREE from "three";
/** Fresnel rim glow atmosphere shell. */
export function createPlanetAtmosphere(radius:number,color:THREE.ColorRepresentation):THREE.Mesh{
 if(radius<=0)throw new RangeError("Radius must be positive.");
 const material=new THREE.ShaderMaterial({uniforms:{glowColor:{value:new THREE.Color(color)}},vertexShader:`varying vec3 n;varying vec3 v;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform vec3 glowColor;varying vec3 n;varying vec3 v;void main(){float f=pow(1.-max(dot(normalize(n),normalize(v)),0.),3.);gl_FragColor=vec4(glowColor,f*.42);}`,transparent:true,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false});
 return new THREE.Mesh(new THREE.SphereGeometry(radius*1.08,48,32),material);
}
