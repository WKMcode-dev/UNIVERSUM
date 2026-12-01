import { X, ExternalLink, Activity, Sigma, Database } from 'lucide-react';
import type { Chapter } from '../data/chapters';

type Props = { chapter: Chapter; onClose: () => void };

function ScientificChart({ chapter }: { chapter: Chapter }) {
  const max = Math.max(...chapter.chartValues, 1);
  const min = Math.min(...chapter.chartValues.filter(v=>v>0),0);
  const range = Math.max(max-min,1);
  const points = chapter.chartValues.map((v,i) => `${32 + i*(256/Math.max(1,chapter.chartValues.length-1))},${126-((v-min)/range)*92}`).join(' ');
  return <div className="chart-wrap">
    <div className="chart-heading"><span>{chapter.chartTitle}</span><small>{chapter.chartUnit}</small></div>
    <svg viewBox="0 0 320 160" role="img" aria-label={chapter.chartTitle}>
      {[34,80,126].map(y=><line key={y} x1="26" x2="300" y1={y} y2={y} className="chart-grid" />)}
      <polyline points={points} className="chart-line" />
      {chapter.chartValues.map((v,i)=>{
        const x=32+i*(256/Math.max(1,chapter.chartValues.length-1));
        const y=126-((v-min)/range)*92;
        return <g key={`${v}-${i}`}><circle cx={x} cy={y} r="4" className="chart-point"/><text x={x} y="148" textAnchor="middle" className="chart-label">{chapter.chartLabels[i]}</text></g>;
      })}
    </svg>
    <div className="chart-values">{chapter.chartValues.map((v,i)=><span key={i}><b>{chapter.chartLabels[i]}</b>{Number(v.toPrecision(3)).toString()}</span>)}</div>
  </div>;
}

export default function SciencePanel({ chapter, onClose }: Props) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget) onClose();}}>
    <section className="science-panel" role="dialog" aria-modal="true" aria-labelledby="science-title">
      <header className="panel-header"><div><span className="eyebrow">CADERNO CIENTÍFICO / {chapter.index}</span><h2 id="science-title">{chapter.title}</h2><p>{chapter.subtitle}</p></div><button className="icon-button" onClick={onClose} aria-label="Fechar painel"><X size={20}/></button></header>
      <div className="panel-content">
        <div className="equation-card"><div className="panel-label"><Sigma size={15}/> RELAÇÃO FÍSICA</div><div className="equation">{chapter.equation}</div><p>{chapter.equationNote}</p></div>
        <div className="metric-grid">{chapter.metrics.map(metric=><article className="metric-card" key={metric.label}><span>{metric.label}</span><strong>{metric.value}</strong><p>{metric.detail}</p></article>)}</div>
        <ScientificChart chapter={chapter}/>
        <div className="panel-explanation"><div className="panel-label"><Activity size={15}/> LEITURA DOS DADOS</div><p>{chapter.process}</p><p className="muted">Os gráficos são esquemáticos quando indicado; não substituem integração numérica completa nem dados observacionais ponto a ponto.</p></div>
        <div className="references"><div className="panel-label"><Database size={15}/> REFERÊNCIAS E LEITURAS</div>{chapter.references.map(ref=><a href={ref.url} target="_blank" rel="noreferrer" key={ref.url}>{ref.label}<ExternalLink size={13}/></a>)}</div>
      </div>
    </section>
  </div>;
}
