import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type Props = { progress: number; reducedMotion: boolean };

const BLUE = 0x82b9ff;
const CYAN = 0x9fe5e7;
const GOLD = 0xffc58a;
const WHITE = 0xdceaff;

function material(color: number, opacity = 1, transparent = false) {
  return new THREE.MeshBasicMaterial({ color, transparent, opacity, depthWrite: !transparent });
}

function sphere(group: THREE.Group, x: number, y: number, z: number, radius: number, color: number, opacity = 1) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 18, 14), material(color, opacity, opacity < 1));
  mesh.position.set(x, y, z); group.add(mesh); return mesh;
}

function line(group: THREE.Group, points: THREE.Vector3[], color = BLUE, opacity = .35) {
  const geo = new THREE.BufferGeometry().setFromPoints(points);
  const obj = new THREE.Line(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  group.add(obj); return obj;
}

function makePoints(group: THREE.Group, count: number, spread: number, color: number, size = .045, seed = 1) {
  let state = seed >>> 0;
  const rand = () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = spread * Math.cbrt(rand()), a = rand() * Math.PI * 2, z = (rand() * 2 - 1) * spread;
    pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = Math.sin(a) * r; pos[i * 3 + 2] = z;
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color, size, transparent: true, opacity: .85, sizeAttenuation: true, depthWrite: false }));
  group.add(pts); return pts;
}

function makeStage(stage: number) {
  const g = new THREE.Group();
  const addGrid = (extent: number, step: number, bend = 0) => {
    for (let i = -extent; i <= extent; i += step) {
      const a: THREE.Vector3[] = [], b: THREE.Vector3[] = [];
      for (let j = -extent; j <= extent; j += .35) {
        const warp = bend * Math.exp(-(i * i + j * j) / 18);
        a.push(new THREE.Vector3(i, j, warp)); b.push(new THREE.Vector3(j, i, warp));
      }
      line(g, a, BLUE, .18); line(g, b, BLUE, .18);
    }
  };
  if (stage === 0) {
    addGrid(5, 1, .75);
    sphere(g, 0, 0, 0, .14, GOLD);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(.55 + i * .38, .009, 4, 100), material(GOLD, .42, true));
      ring.rotation.set(i * .45, i * .7, 0); g.add(ring);
    }
  } else if (stage === 1) {
    addGrid(5, 1, 0);
    for (let i = 0; i < 5; i++) {
      const r = 1.1 + i * .7;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(r, .008, 4, 120), material(CYAN, .45, true));
      ring.rotation.x = Math.PI / 2; g.add(ring);
    }
    makePoints(g, 450, 4.5, WHITE, .025, 2);
  } else if (stage === 2) {
    makePoints(g, 1600, 5, 0x9acbff, .055, 3);
    makePoints(g, 700, 4.7, 0xffb978, .035, 4);
    for (let i = 0; i < 18; i++) {
      const p = new THREE.Vector3((i % 6 - 2.5) * .9, (Math.floor(i / 6) - 1) * 1.3, ((i * 7) % 9 - 4) * .35);
      sphere(g, p.x, p.y, p.z, .11, i % 2 ? BLUE : GOLD, .8);
    }
  } else if (stage === 3) {
    makePoints(g, 500, 4.5, 0x6688aa, .025, 5);
    for (let i = 0; i < 13; i++) {
      const x = (i % 5 - 2) * 1.2, y = (Math.floor(i / 5) - 1) * 1.15, z = (i % 3 - 1) * .45;
      sphere(g, x - .12, y, z, .17, 0x79b8ff);
      sphere(g, x + .12, y, z, .17, 0xffb77a);
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(.28, .008, 4, 40), material(WHITE, .38, true));
      orbit.position.set(x, y, z); g.add(orbit);
    }
  } else if (stage === 4) {
    for (let i = 0; i < 7; i++) {
      const x = (i % 4 - 1.5) * 1.45, y = (Math.floor(i / 4) - .5) * 1.65, z = (i % 3 - 1) * .5;
      const count = 2 + (i % 3);
      for (let j = 0; j < count; j++) sphere(g, x + Math.cos(j * 2.4) * .18, y + Math.sin(j * 2.4) * .18, z + (j % 2) * .12, .16, j % 2 ? GOLD : BLUE);
      const glow = new THREE.Mesh(new THREE.SphereGeometry(.48, 20, 16), material(CYAN, .08, true)); glow.position.set(x, y, z); g.add(glow);
    }
  } else if (stage === 5) {
    makePoints(g, 240, 5.3, 0x6f9ac5, .025, 6);
    for (let i = 0; i < 45; i++) {
      const x = (i % 9 - 4) * .65, y = (Math.floor(i / 9) - 2) * .65, z = ((i * 13) % 7 - 3) * .18;
      sphere(g, x, y, z, .12, 0xffd7a1, .9);
      sphere(g, x + .2, y + .16, z, .045, BLUE, .9);
    }
    for (let i = 0; i < 8; i++) {
      const ray = line(g, [new THREE.Vector3(-4.8, -2.8 + i * .8, -.3), new THREE.Vector3(4.8, -2.8 + i * .8, -.3)], GOLD, .23);
      ray.computeLineDistances();
    }
  } else if (stage === 6) {
    for (let i = 0; i < 9; i++) {
      const x = (i % 3 - 1) * 2.2, y = (Math.floor(i / 3) - 1) * 1.8;
      const halo = new THREE.Mesh(new THREE.IcosahedronGeometry(.75 + (i % 2) * .25, 1), material(BLUE, .12, true));
      halo.position.set(x, y, 0); g.add(halo);
      for (let j = 0; j < 9; j++) sphere(g, x + (Math.sin(j * 9 + i) * .45), y + Math.cos(j * 4 + i) * .4, Math.sin(j * 3) * .25, .045, j % 3 ? CYAN : GOLD, .8);
    }
    sphere(g, -1.1, .2, .2, .23, GOLD, .95);
    sphere(g, 1.7, -.8, .1, .17, GOLD, .9);
  } else if (stage === 7) {
    makePoints(g, 800, 5.5, 0x6487b3, .025, 7);
    // Filament network: nodes and connecting strands, with brighter concentrations at intersections.
    const nodes = [new THREE.Vector3(-4,-2,0),new THREE.Vector3(-2,1,.2),new THREE.Vector3(0,0,0),new THREE.Vector3(2,2,-.2),new THREE.Vector3(4,-1,0),new THREE.Vector3(1,-2,.4),new THREE.Vector3(-3,3,-.3)];
    [[0,1],[1,2],[2,3],[3,4],[2,5],[5,4],[1,6],[6,2]].forEach(([a,b]) => {
      const start = nodes[a], end = nodes[b], pts: THREE.Vector3[] = [];
      for (let j = 0; j <= 40; j++) { const t = j / 40; pts.push(start.clone().lerp(end,t).add(new THREE.Vector3(0,Math.sin(t*Math.PI)*.18,Math.cos(t*Math.PI)*.12))); }
      line(g, pts, CYAN, .35);
    });
    nodes.forEach((n,i) => { sphere(g,n.x,n.y,n.z,.24,i%2?BLUE:GOLD,.9); makePoints(g,65,.55,WHITE,.025,20+i).position.copy(n); });
  } else if (stage === 8) {
    const disk = new THREE.Mesh(new THREE.CircleGeometry(3.8, 96), material(0x6c9ed0, .12, true)); disk.rotation.x = -.22; g.add(disk);
    for (let i = 0; i < 5; i++) {
      const r = .45 + i * .72;
      const orbit = new THREE.Mesh(new THREE.TorusGeometry(r,.009,4,120), material(i % 2 ? BLUE : GOLD,.45,true));
      orbit.rotation.x = Math.PI / 2 - .22; g.add(orbit);
    }
    sphere(g,0,0,0,.52,GOLD);
    for (let i=0;i<4;i++) {
      const a=i*1.45+.5, r=1.1+i*.67;
      sphere(g,Math.cos(a)*r,Math.sin(a)*r*.8,.05,.12+i*.035,i%2?CYAN:BLUE);
    }
    makePoints(g,350,3.5,0xc6d8eb,.025,8);
  } else {
    // Present-day large-scale structure with many galaxy-like nodes and voids.
    const nodes: THREE.Vector3[] = [];
    for (let i=0;i<34;i++) {
      const a=i*2.399, r=1.1+Math.sqrt(i)*.58;
      nodes.push(new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*r*.66,Math.sin(i*1.7)*1.1));
    }
    nodes.forEach((n,i) => {
      sphere(g,n.x,n.y,n.z,.055+(i%4)*.025,i%5===0?GOLD:BLUE,.9);
      if (i>0 && i%2===0) line(g,[nodes[i-1],n],CYAN,.26);
    });
    makePoints(g,1100,6,0x7897bd,.022,10);
    const cmb = new THREE.Mesh(new THREE.SphereGeometry(6.3,32,24), new THREE.MeshBasicMaterial({color:0x6b8db7,wireframe:true,transparent:true,opacity:.055}));
    g.add(cmb);
  }
  g.visible = true;
  return g;
}

export default function UniverseScene({ progress, reducedMotion }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const progressRef = useRef(progress);
  const motionRef = useRef(reducedMotion);
  useEffect(() => { progressRef.current = progress; }, [progress]);
  useEffect(() => { motionRef.current = reducedMotion; }, [reducedMotion]);

  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'high-performance' }); }
    catch { node.dataset.webgl = 'unavailable'; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(node.clientWidth, node.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080b12, .018);
    const camera = new THREE.PerspectiveCamera(43, node.clientWidth / Math.max(1,node.clientHeight), .1, 100);
    camera.position.set(0,0,14);
    scene.add(new THREE.AmbientLight(0x9bb5db,1.1));
    const key = new THREE.PointLight(0x83b9ff,35,70); key.position.set(3,4,8); scene.add(key);
    const root = new THREE.Group(); scene.add(root);
    const stages = Array.from({length:10},(_,i)=>{const g=makeStage(i);root.add(g);return g;});
    const weights = new Array(10).fill(0);
    const clock = new THREE.Clock();
    let frame = 0;
    const resize = () => {
      const w=Math.max(1,node.clientWidth),h=Math.max(1,node.clientHeight);
      renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize); observer.observe(node);
    const animate = () => {
      frame=requestAnimationFrame(animate);
      const t=motionRef.current?0:clock.getElapsedTime();
      const s=Math.max(0,Math.min(9,progressRef.current));
      const base=Math.floor(s),fraction=s-base;
      const target=stages.map((_,i)=> i===base?1-fraction : i===Math.min(9,base+1)?fraction:0);
      for(let i=0;i<10;i++){
        weights[i]=target[i];
        stages[i].visible=weights[i]>0;
        if (!stages[i].visible) continue;
        stages[i].scale.setScalar(1 + (s-i)*.12);
        stages[i].traverse(o=>{
          const m=(o as THREE.Mesh|THREE.Line|THREE.Points).material;
          if(!m)return;
          const mats=Array.isArray(m)?m:[m];
          mats.forEach(x=>{if('opacity' in x){const baseOpacity=(x.userData.baseOpacity??x.opacity) as number;if(x.userData.baseOpacity===undefined)x.userData.baseOpacity=baseOpacity;x.transparent=true;x.depthWrite=false;x.opacity=baseOpacity*weights[i];}});
        });
        stages[i].rotation.y=(i-4.5)*.018+Math.sin(t*.12+i)*.025;
      }
      root.rotation.y=Math.sin(t*.08)*.06;
      camera.position.x=Math.sin((s/9)*Math.PI)*.55;
      camera.position.y=Math.cos((s/9)*Math.PI)*.22;
      camera.position.z=14-.35*Math.sin((s/9)*Math.PI);
      camera.lookAt(0,0,0);
      renderer.render(scene,camera);
    };
    animate();
    return ()=>{
      cancelAnimationFrame(frame);observer.disconnect();
      stages.forEach(g=>g.traverse(o=>{
        const obj=o as THREE.Mesh|THREE.Line|THREE.Points;
        if(obj.geometry)obj.geometry.dispose();
        const m=obj.material;if(m){if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose();}
      }));
      renderer.dispose();if(node.contains(renderer.domElement))node.removeChild(renderer.domElement);
    };
  },[]);
  return <div className="scene-host" ref={host} aria-label="Visualização conceitual dos processos físicos de cada etapa cosmológica">
    <div className="scene-vignette"/>
    <div className="scene-caption"><span className="live-dot"/> PROCESSO FÍSICO EM FOCO <span>·</span> ESQUEMÁTICO</div>
    <div className="scene-axis"><span>ESTRUTURA</span><i/><span>ESCALA</span></div>
  </div>;
}
