import { useEffect, useRef } from "react";
import * as THREE from "three";

const COUNT = 1800;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => { const t = clamp(x); return t*t*(3-2*t); };

export function UniverseScene({ progress }: { progress: number }) {
  const host = useRef<HTMLDivElement>(null);
  const timeline = useRef(progress);
  timeline.current = progress;
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    node.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, .1, 100);
    camera.position.z = 16;
    const positions = new Float32Array(COUNT*3);
    const colors = new Float32Array(COUNT*3);
    const origin = new Float32Array(COUNT*3);
    const centers = new Float32Array(COUNT*3);
    let seed = 87651;
    const random = () => { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
    for(let i=0;i<COUNT;i++){
      const k=i*3, z=random()*2-1, a=random()*Math.PI*2, r=Math.cbrt(random());
      origin[k]=r*Math.sqrt(1-z*z)*Math.cos(a);
      origin[k+1]=r*Math.sqrt(1-z*z)*Math.sin(a);
      origin[k+2]=r*z;
    }
    // Each triplet approaches a shared local center, not a global explosion origin.
    for(let i=0;i<COUNT;i+=3){
      for(let axis=0;axis<3;axis++){
        const mean=(origin[i*3+axis]+origin[(i+1)*3+axis]+origin[(i+2)*3+axis])/3;
        for(let j=0;j<3;j++)centers[(i+j)*3+axis]=mean;
      }
    }
    const geometry=new THREE.BufferGeometry();
    geometry.setAttribute("position",new THREE.BufferAttribute(positions,3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("color",new THREE.BufferAttribute(colors,3).setUsage(THREE.DynamicDrawUsage));
    const material=new THREE.PointsMaterial({size:.095,vertexColors:true,transparent:true,opacity:.9,depthWrite:false});
    const cloud=new THREE.Points(geometry,material);
    cloud.frustumCulled=false; scene.add(cloud);
    const warm=new THREE.Color(0xffb56d), cool=new THREE.Color(0x86bdff), neutral=new THREE.Color(0xe5edff), color=new THREE.Color();
    const resize=()=>{const w=Math.max(1,node.clientWidth),h=Math.max(1,node.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
    const observer=new ResizeObserver(resize);observer.observe(node);resize();
    let frame=0,last=-1;
    const render=()=>{
      frame=requestAnimationFrame(render);
      const p=clamp(timeline.current);
      if(p===last)return;
      last=p;
      const expansion=2.2+5.6*p;
      const binding=smooth((p-.65)/.35);
      const cooling=smooth(p);
      for(let i=0;i<COUNT;i++){
        const k=i*3, phase=(i%3)*Math.PI*2/3;
        const spread=expansion*(1-binding);
        positions[k]=origin[k]*spread+centers[k]*expansion*binding+Math.cos(phase)*.13*binding;
        positions[k+1]=origin[k+1]*spread+centers[k+1]*expansion*binding+Math.sin(phase)*.13*binding;
        positions[k+2]=origin[k+2]*spread+centers[k+2]*expansion*binding;
        color.copy(warm).lerp(cool,cooling).lerp(neutral,binding*.5);
        colors[k]=color.r;colors[k+1]=color.g;colors[k+2]=color.b;
      }
      geometry.attributes.position.needsUpdate=true;
      geometry.attributes.color.needsUpdate=true;
      material.size=.09+.035*binding;
      camera.position.z=12+expansion*.8;
      cloud.rotation.y=p*.35;
      renderer.render(scene,camera);
    };
    render();
    return()=>{cancelAnimationFrame(frame);observer.disconnect();geometry.dispose();material.dispose();renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div ref={host} style={{position:"absolute",inset:0}} role="img" aria-label="Representação didática contínua da expansão, resfriamento e agrupamento de partículas"/>;
}
