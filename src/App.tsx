import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Atom, ChevronLeft, ChevronRight, Menu, Pause, Play, Sparkles, X } from 'lucide-react';
import UniverseScene from './components/UniverseScene';
import SciencePanel from './components/SciencePanel';
import { chapters } from './data/chapters';
import { ageLabel } from './physics/cosmology';

export default function App() {
  const [progress,setProgress] = useState(0);
  const [active,setActive] = useState(0);
  const [evolution,setEvolution] = useState(0);
  const [science,setScience] = useState<number|null>(null);
  const [menuOpen,setMenuOpen] = useState(false);
  const [reducedMotion,setReducedMotion] = useState(false);
  const [paused,setPaused] = useState(false);
  const current = chapters[active];
  const percent = Math.round(progress*100);

  useEffect(()=>{
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const listener=(e:MediaQueryListEvent)=>setReducedMotion(e.matches);
    media.addEventListener('change',listener);
    return ()=>media.removeEventListener('change',listener);
  },[]);

  useEffect(()=>{
    let raf=0;
    const update=()=>{
      cancelAnimationFrame(raf);
      raf=requestAnimationFrame(()=>{
        const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
        const p=Math.max(0,Math.min(1,window.scrollY/max));
        setProgress(p);
        const marker=window.innerHeight*0.52;
        const anchors = chapters.map(chapter => {
          const rect = document.getElementById(`chapter-${chapter.id}`)?.getBoundingClientRect();
          return rect ? rect.top + Math.min(rect.height * .22,160) : Infinity;
        });
        let position = 0;
        for (let i=0;i<anchors.length-1;i++) {
          if (marker >= anchors[i+1]) position=i+1;
          else if (marker >= anchors[i]) {
            position=i+(marker-anchors[i])/Math.max(1,anchors[i+1]-anchors[i]);
            break;
          } else break;
        }
        setEvolution(position);
        setActive(Math.round(position));
      });
    };
    window.addEventListener('scroll',update,{passive:true});
    window.addEventListener('resize',update);
    update();
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('scroll',update);window.removeEventListener('resize',update);};
  },[]);

  useEffect(()=>{
    if(science!==null){document.body.style.overflow='hidden';}
    else document.body.style.overflow='';
    return ()=>{document.body.style.overflow='';};
  },[science]);

  const goTo=(index:number)=>{
    const safe=Math.max(0,Math.min(chapters.length-1,index));
    document.getElementById(`chapter-${chapters[safe].id}`)?.scrollIntoView({behavior:reducedMotion?'auto':'smooth',block:'center'});
    setMenuOpen(false);
  };

  return <main className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:reducedMotion?'auto':'smooth'});}}><span className="brand-mark"><Atom size={21}/></span><span>UNIVERSUM<small>DOCUMENTÁRIO CIENTÍFICO</small></span></a>
      <div className="topbar-center"><span className="live-dot"/> UMA HISTÓRIA EM 13,8 BILHÕES DE ANOS</div>
      <button className="menu-toggle" onClick={()=>setMenuOpen(v=>!v)} aria-label="Abrir navegação">{menuOpen?<X/>:<Menu/>}</button>
      <div className={`chapter-menu ${menuOpen?'open':''}`}><span className="eyebrow">LINHA DO TEMPO</span>{chapters.map((c,i)=><button key={c.id} className={active===i?'selected':''} onClick={()=>goTo(i)}><span>{c.index}</span>{c.title}</button>)}</div>
    </header>

    <section className="intro" id="top">
      <div className="intro-copy"><span className="eyebrow"><Sparkles size={13}/> UMA CRONOLOGIA FÍSICA DO COSMOS</span><h1>Do primeiro<br/><em>instante</em> ao agora.</h1><p>Uma jornada pela expansão do espaço, pelo surgimento da matéria, pela formação das estrelas e pela estrutura do Universo observável.</p><button className="primary-button" onClick={()=>goTo(0)}>INICIAR EXPLORAÇÃO <ArrowDown size={16}/></button></div>
      <div className="intro-meta"><div><span>IDADE CÓSMICA</span><strong>13,8 <small> bilhões de anos</small></strong></div><div><span>ETAPAS</span><strong>10</strong></div><div><span>MODELO DE REFERÊNCIA</span><strong>ΛCDM</strong></div></div>
    </section>

    <div className="experience">
      <aside className="visual-column">
        <div className="visual-sticky">
          <UniverseScene progress={evolution} reducedMotion={reducedMotion||paused}/>
          <div className="visual-topline"><span>CAMPO DE EVOLUÇÃO</span><span>{current.index} / 10</span></div>
          <div className="visual-readout"><span className="eyebrow">ÉPOCA ATUAL</span><strong>{current.era}</strong><p>{current.time}</p><div className="readout-rule"><i style={{width:`${percent}%`}}/></div><small>{percent}% DA NARRATIVA PERCORRIDA</small></div>
          <div className="visual-controls"><button onClick={()=>setPaused(v=>!v)} aria-label={paused?'Retomar movimento':'Pausar movimento'}>{paused?<Play size={15}/>:<Pause size={15}/>}</button><span>{paused?'MOVIMENTO PAUSADO':'MOVIMENTO CONTÍNUO'}</span><span className="visual-control-spacer"/><button onClick={()=>goTo(Math.max(0,active-1))} aria-label="Etapa anterior"><ChevronLeft size={16}/></button><button onClick={()=>goTo(Math.min(9,active+1))} aria-label="Próxima etapa"><ChevronRight size={16}/></button></div>
        </div>
      </aside>

      <section className="story-column" aria-label="Linha do tempo da evolução cósmica">
        <div className="story-intro"><span className="eyebrow">A NARRATIVA</span><h2>O Universo não surgiu pronto.</h2><p>Cada transformação alterou as condições físicas e tornou possíveis os processos seguintes. A rolagem percorre essa sequência; a cena tridimensional acompanha a mudança de escala e de estrutura.</p></div>
        {chapters.map((chapter,index)=><article className={`story-section ${active===index?'active':''}`} id={`chapter-${chapter.id}`} key={chapter.id}>
          <div className="story-marker"><span>{chapter.index}</span><i/></div>
          <div className="story-content">
            <div className="story-meta"><span>{chapter.era}</span><span>{chapter.time}</span></div>
            <h2>{chapter.title}</h2><h3>{chapter.subtitle}</h3>
            <p className="story-lead">{chapter.lead}</p>
            <div className="story-block"><span>CONDIÇÕES</span><p>{chapter.condition}</p></div>
            <div className="story-block"><span>PROCESSO FÍSICO</span><p>{chapter.process}</p></div>
            <div className="story-block consequence"><span>CONSEQUÊNCIA</span><p>{chapter.consequence}</p></div>
            <div className="story-facts"><div><span>MARCO TEMPORAL</span><strong>{chapter.ageYears===0?chapter.time:ageLabel(chapter.ageYears)}</strong></div><div><span>ESCALA</span><strong>{chapter.scale}</strong></div></div>
            <button className="science-button" onClick={()=>setScience(index)}><Atom size={16}/> EXPLORAR DADOS CIENTÍFICOS <ArrowUpRight size={15}/></button>
          </div>
        </article>)}
        <div className="story-ending"><span className="eyebrow">FIM DA LINHA DO TEMPO · NÃO DAS PERGUNTAS</span><h2>As condições mudam.<br/><em>Os processos também.</em></h2><p>A história observável do Universo é reconstruída a partir de evidências: a expansão, a radiação cósmica de fundo, a abundância dos elementos leves e a distribuição das galáxias. O modelo explica muito — mas não responde tudo.</p><button className="text-button" onClick={()=>goTo(0)}><ChevronLeft size={16}/> VOLTAR AO INÍCIO</button></div>
      </section>
    </div>

    <footer className="footer"><div className="brand"><span className="brand-mark"><Atom size={18}/></span><span>UNIVERSUM<small>EXPERIÊNCIA CIENTÍFICA INTERATIVA</small></span></div><p>Modelos físicos, dados de referência e visualizações conceituais. A cena 3D não representa uma simulação numérica completa do Universo.</p><span className="footer-version">v0.3.0 · 2026</span></footer>
    {science!==null&&<SciencePanel chapter={chapters[science]} onClose={()=>setScience(null)}/>}
    <div className="global-progress"><i style={{transform:`scaleX(${progress})`}}/></div>
  </main>;
}
