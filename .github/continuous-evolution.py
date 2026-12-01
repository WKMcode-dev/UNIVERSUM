from pathlib import Path
import json
p=Path("src/App.tsx")
s=p.read_text()
s=s.replace("const [active,setActive] = useState(0);","const [active,setActive] = useState(0);\n  const [evolution,setEvolution] = useState(0);")
a=s.index("        let nearest=0")
b=s.index("        setActive(nearest);",a)+len("        setActive(nearest);")
s=s[:a]+"""        const anchors = chapters.map(chapter => {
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
        setActive(Math.round(position));"""+s[b:]
s=s.replace("chapterId={current.id}","progress={evolution/Math.max(1,chapters.length-1)}").replace("progress={progress} reducedMotion","progress={evolution/Math.max(1,chapters.length-1)} reducedMotion")
s=s.replace("v0.2.0","v0.3.0").replace("v0.2.1","v0.3.0")
p.write_text(s)
p=Path("src/components/UniverseScene.tsx")
s=p.read_text()
if "chapterRef" in s:
    s=s.replace("chapterId: string","progress: number").replace("{ chapterId, reducedMotion }","{ progress, reducedMotion }").replace("chapterRef","progressRef").replace("useRef(chapterId)","useRef(progress)").replace("= chapterId; }, [chapterId]","= progress; }, [progress]")
    a=s.index("const STAGE_BY_CHAPTER")
    b=s.index("const BLUE",a)
    s=s[:a]+s[b:]
    s=s.replace("STAGE_BY_CHAPTER[progressRef.current] ?? 0","Math.max(0,Math.min(9,progressRef.current*9))")
    s=s.replace("weights[i]+=(target[i]-weights[i])*.075;","weights[i]=target[i];")
    s=s.replace("stages[i].visible=weights[i]>.008;","stages[i].visible=weights[i]>0;\n        stages[i].scale.setScalar(1 + (s-i)*.12);\n        if (!stages[i].visible) continue;")
s=s.replace("motionRef.current?clock.getElapsedTime():0","motionRef.current?0:clock.getElapsedTime()").replace("motionRef.current ? clock.getElapsedTime() : 0","motionRef.current ? 0 : clock.getElapsedTime()").replace("motionRef.current ? Math.sin(t*0.7+seed*18)*0.025 : 0","motionRef.current ? 0 : Math.sin(t*0.7+seed*18)*0.025")
p.write_text(s)
p=Path("package.json")
data=json.loads(p.read_text()); data["version"]="0.3.0"; p.write_text(json.dumps(data,indent=2)+"\n")
