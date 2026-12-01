from pathlib import Path
import re,json
p=Path("src/App.tsx")
s=p.read_text()
# Match the active chapter calculation independently of whitespace.
s,n=re.subn(r'let\s+nearest\s*=\s*0\s*,\s*distance\s*=\s*Infinity\s*;.*?setActive\s*\(\s*nearest\s*\)\s*;', '''const anchors = chapters.map(chapter => {
          const rect = document.getElementById(`chapter-${chapter.id}`)!.getBoundingClientRect();
          return rect.top + Math.min(rect.height * .22, 160);
        });
        let position = 0;
        for (let i = 0; i < anchors.length - 1; i++) {
          if (marker >= anchors[i+1]) position = i+1;
          else if (marker >= anchors[i]) {
            position = i + (marker-anchors[i])/Math.max(1,anchors[i+1]-anchors[i]);
            break;
          } else break;
        }
        setEvolution(position);
        setActive(Math.round(position));''',s,flags=re.S)
if n!=1: raise RuntimeError("Unexpected chapter calculation:\n"+s)
s,n=re.subn(r'(const\s*\[\s*active\s*,\s*setActive\s*\]\s*=\s*useState\(0\)\s*;)',r'\1\n  const [evolution,setEvolution] = useState(0);',s)
assert n==1
s,n=re.subn(r'<UniverseScene\s+(?:chapterId|progress)=\{[^}]+\}', '<UniverseScene progress={evolution/Math.max(1,chapters.length-1)}',s)
assert n==1
p.write_text(re.sub(r'v0\.2\.[01]','v0.3.0',s))
p=Path("src/components/UniverseScene.tsx")
s=p.read_text()
if "chapterRef" in s:
    s=s.replace("chapterId: string","progress: number").replace("{ chapterId, reducedMotion }","{ progress, reducedMotion }").replace("chapterRef","progressRef").replace("useRef(chapterId)","useRef(progress)").replace("= chapterId; }, [chapterId]","= progress; }, [progress]")
    s=re.sub(r'const STAGE_BY_CHAPTER\s*(?::[^=]+)?=\s*\{.*?\};','',s,flags=re.S)
    s=s.replace("STAGE_BY_CHAPTER[progressRef.current] ?? 0","Math.max(0,Math.min(9,progressRef.current*9))")
    s=s.replace("weights[i]+=(target[i]-weights[i])*.075;","weights[i]=target[i];")
    s=s.replace("stages[i].visible=weights[i]>.008;","stages[i].visible=weights[i]>0;")
else:
    s=s.replace("core.visible = p < 0.83;","core.material.opacity *= 1-THREE.MathUtils.smoothstep(p,.7,.83);")
    s=s.replace("disk.visible = p > 0.48;","disk.material.opacity = .22*THREE.MathUtils.smoothstep(p,.42,.58);")
    s=s.replace("orbit.visible = p > 0.84;","orbit.children.forEach(o=>{if(o instanceof THREE.Mesh) o.material.opacity=.38*THREE.MathUtils.smoothstep(p,.78,.95);});")
    s=s.replace("if (p > 0.55 && p < 0.86) {","{").replace("tx = Math.cos(angle)*radius; ty = Math.sin(angle)*radius*flatten; tz = z*0.16;","const blend=THREE.MathUtils.smoothstep(p,.48,.68);\n          tx=THREE.MathUtils.lerp(tx,Math.cos(angle)*radius,blend); ty=THREE.MathUtils.lerp(ty,Math.sin(angle)*radius*flatten,blend); tz=THREE.MathUtils.lerp(tz,z*.16,blend);").replace("} else if (p >= 0.86) {","}\n        {").replace("tx = Math.cos(angle)*radius; ty = Math.sin(angle)*radius*0.55; tz = (seed-0.5)*1.5;","const blend=THREE.MathUtils.smoothstep(p,.78,.96);\n          tx=THREE.MathUtils.lerp(tx,Math.cos(angle)*radius,blend); ty=THREE.MathUtils.lerp(ty,Math.sin(angle)*radius*.55,blend); tz=THREE.MathUtils.lerp(tz,(seed-.5)*1.5,blend);")
s=s.replace("motionRef.current?clock.getElapsedTime():0","motionRef.current?0:clock.getElapsedTime()").replace("motionRef.current ? clock.getElapsedTime() : 0","motionRef.current ? 0 : clock.getElapsedTime()").replace("motionRef.current ? Math.sin(t*0.7+seed*18)*0.025 : 0","motionRef.current ? 0 : Math.sin(t*0.7+seed*18)*0.025")
p.write_text(s)
p=Path("package.json")
data=json.loads(p.read_text()); data["version"]="0.3.0"; p.write_text(json.dumps(data,indent=2)+"\n")
