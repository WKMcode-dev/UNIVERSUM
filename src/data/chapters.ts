export type Metric = { label: string; value: string; detail: string };
export type Chapter = {
  id: string; index: string; title: string; subtitle: string; era: string; time: string;
  ageYears: number; temperature: string; temperatureK?: number; scale: string;
  lead: string; condition: string; process: string; consequence: string;
  equation: string; equationNote: string; metrics: Metric[]; chartTitle: string;
  chartLabels: string[]; chartValues: number[]; chartUnit: string;
  references: { label: string; url: string }[]; scene: number;
};

const refs = {
  planck: { label: 'Planck Collaboration — cosmological parameters (2018)', url: 'https://arxiv.org/abs/1807.06209' },
  nasa: { label: 'NASA — Big Bang and the early universe', url: 'https://science.nasa.gov/universe/' },
  cmb: { label: 'ESA — Planck and the cosmic microwave background', url: 'https://www.esa.int/Science_Exploration/Space_Science/Planck' },
  bbn: { label: 'Particle Data Group — Big-Bang cosmology', url: 'https://pdg.lbl.gov/2024/reviews/rpp2024-rev-bbang-cosmology.pdf' },
  recomb: { label: 'Planck 2018 results. VI. Cosmological parameters', url: 'https://arxiv.org/abs/1807.06209' },
  firststars: { label: 'NASA — Webb explores the early universe', url: 'https://science.nasa.gov/mission/webb/' },
  galaxies: { label: 'NASA — Galaxy formation and evolution', url: 'https://science.nasa.gov/universe/galaxies/' },
  solar: { label: 'NASA — Solar System facts', url: 'https://science.nasa.gov/solar-system/' },
  darkenergy: { label: 'DESI — Dark energy results and cosmology', url: 'https://www.desi.lbl.gov/' },
};

export const chapters: Chapter[] = [
  {
    id:'planck', index:'01', title:'O limite do conhecimento', subtitle:'O regime de Planck', era:'FÍSICA FUNDAMENTAL', time:'t < 5,39 × 10⁻⁴⁴ s', ageYears:0, temperature:'Até ~10³² K', temperatureK:1.416784e32, scale:'Escala de Planck',
    lead:'Quando extrapolamos a expansão cósmica para trás, chegamos a um regime em que nossas teorias deixam de funcionar juntas.',
    condition:'A relatividade geral descreve a gravidade como geometria do espaço-tempo. A mecânica quântica descreve campos e partículas. Em densidades extremas, ambas precisam ser usadas ao mesmo tempo — mas ainda não possuímos uma teoria experimentalmente confirmada de gravidade quântica.',
    process:'A escala de Planck combina constantes fundamentais: velocidade da luz (c), constante reduzida de Planck (ℏ) e constante gravitacional (G). Ela indica onde efeitos quânticos da gravidade provavelmente deixam de ser desprezíveis.',
    consequence:'Não sabemos descrever com segurança um “instante zero”, nem afirmar que o tempo começou exatamente ali. O limite marca a fronteira das teorias atuais, não uma observação direta do nascimento do Universo.',
    equation:'tₚ = √(ℏG / c⁵)', equationNote:'Definição da escala de tempo de Planck. O valor é aproximadamente 5,39 × 10⁻⁴⁴ segundo; não é uma duração medida de uma fase observada.',
    metrics:[{label:'Tempo de Planck',value:'5,39 × 10⁻⁴⁴ s',detail:'Escala natural construída com c, ℏ e G.'},{label:'Temperatura de Planck',value:'1,42 × 10³² K',detail:'Escala energética, não temperatura observada.'},{label:'Status observacional',value:'Não observado',detail:'Exige uma teoria de gravidade quântica.'}],
    chartTitle:'Escalas fundamentais', chartLabels:['Tempo','Comprimento','Temperatura'], chartValues:[5.39,1.62,1.42], chartUnit:'ordem de grandeza × 10⁻⁴⁴ s / 10⁻³⁵ m / 10³² K', references:[refs.planck,refs.nasa], scene:0,
  },
  {
    id:'inflation', index:'02', title:'Expansão inflacionária', subtitle:'Uma hipótese para a uniformidade cósmica', era:'UNIVERSO PRIMORDIAL', time:'Possivelmente ~10⁻³⁶ a 10⁻³² s', ageYears:0, temperature:'Energia extremamente alta', scale:'Expansão acelerada',
    lead:'Modelos inflacionários propõem uma fase muito breve em que o próprio espaço se expandiu de forma acelerada.',
    condition:'O Universo observável apresenta grande homogeneidade em escalas enormes, enquanto a geometria espacial parece muito próxima da plana. Sem um mecanismo adicional, explicar essas propriedades a partir de condições iniciais genéricas é difícil.',
    process:'Na inflação, um campo hipotético teria dominado a densidade de energia e produzido pressão efetivamente negativa. Isso faria o fator de escala crescer quase exponencialmente. Pequenas flutuações quânticas poderiam ser esticadas até escalas cosmológicas.',
    consequence:'A inflação oferece uma explicação para a uniformidade, a quase-planura e a origem das sementes de estrutura. Entretanto, o campo responsável, a energia exata e a confirmação direta do mecanismo ainda estão em aberto.',
    equation:'a(t) ∝ eᴴᵗ', equationNote:'Forma idealizada de expansão quase exponencial, com H aproximadamente constante durante a fase inflacionária.',
    metrics:[{label:'Duração típica em modelos',value:'~10⁻³⁶–10⁻³² s',detail:'Intervalo ilustrativo; depende do modelo.'},{label:'Expansão',value:'Quase exponencial',detail:'O espaço aumenta por muitos fatores.'},{label:'Evidência',value:'Indireta',detail:'Compatibilidade com o espectro primordial; mecanismo não confirmado.'}],
    chartTitle:'Fator de escala (esquema)', chartLabels:['antes','durante','depois'], chartValues:[4,35,48], chartUnit:'crescimento relativo ilustrativo', references:[refs.planck,refs.nasa], scene:1,
  },
  {
    id:'plasma', index:'03', title:'O plasma primordial', subtitle:'Energia convertida em matéria e radiação', era:'UNIVERSO QUENTE', time:'Frações de segundo até microssegundos', ageYears:0, temperature:'Bilhões a trilhões de kelvin', scale:'Campos e partículas',
    lead:'Após a fase de alta energia, o Universo era quente, denso e preenchido por partículas e radiação em interação.',
    condition:'A temperatura era tão alta que partículas eram continuamente criadas e destruídas em colisões. Não existiam átomos, estrelas ou estruturas como as conhecemos. O conteúdo cósmico comportava-se como um plasma relativístico.',
    process:'À medida que o espaço se expande, a energia média das partículas diminui. A taxa de interação de algumas espécies deixa de acompanhar a expansão, e diferentes componentes passam por desacoplamentos e mudanças de abundância.',
    consequence:'O resfriamento não é um objeto viajando para um espaço vazio: é a expansão do próprio espaço que reduz a energia dos fótons e altera as condições de equilíbrio do plasma.',
    equation:'T ∝ a⁻¹  ·  ρᵣ ∝ a⁻⁴', equationNote:'Para radiação livre em expansão adiabática: a energia dos fótons cai como a⁻¹ e a densidade de energia como a⁻⁴.',
    metrics:[{label:'Composição',value:'Plasma relativístico',detail:'Partículas, antipartículas e fótons.'},{label:'Equilíbrio',value:'Interações frequentes',detail:'Colisões mantêm muitas espécies próximas do equilíbrio térmico.'},{label:'Dinâmica',value:'Radiação dominante',detail:'A densidade de radiação cai mais rapidamente que a de matéria não relativística.'}],
    chartTitle:'Densidade durante a expansão', chartLabels:['a','2a','4a','8a'], chartValues:[100,25,6.25,1.56], chartUnit:'radiação relativa (ρᵣ ∝ a⁻⁴)', references:[refs.bbn,refs.planck], scene:2,
  },
  {
    id:'qcd', index:'04', title:'Quarks tornam-se hádrons', subtitle:'A transição da matéria primordial', era:'TRANSIÇÃO DA QCD', time:'~10⁻⁶ a 10⁻⁴ s', ageYears:0, temperature:'~10¹²–10¹³ K (ordem de grandeza)', temperatureK:1e12, scale:'Prótons e nêutrons',
    lead:'O plasma de quarks e glúons atravessa o crossover da cromodinâmica quântica e passa a formar estados ligados chamados hádrons.',
    condition:'Em temperaturas acima da escala da QCD, quarks e glúons participam de um meio desconfinado. Conforme o Universo esfria, a interação forte favorece estados compostos eletricamente neutros em cor.',
    process:'Quarks up e down passam a compor prótons e nêutrons, enquanto pares quark–antiquark formam mésons. Para as massas físicas dos quarks, a transição esperada é um crossover, não uma mudança abrupta de primeira ordem.',
    consequence:'A matéria bariônica passa a estar majoritariamente em hádrons. A proporção entre nêutrons e prótons continua evoluindo por reações fracas até que a expansão e o resfriamento reduzam sua eficiência.',
    equation:'p = uud  ·  n = udd', equationNote:'Composição de valência dos prótons e nêutrons. A estrutura interna real inclui glúons e pares quark–antiquark virtuais.',
    metrics:[{label:'Escala térmica',value:'~150–200 MeV',detail:'Faixa característica do crossover da QCD.'},{label:'Tempo cósmico',value:'Microssegundos',detail:'Ordem de grandeza após o início da expansão quente.'},{label:'Resultado',value:'Hádrons',detail:'Prótons, nêutrons e mésons.'}],
    chartTitle:'Resfriamento na era de radiação', chartLabels:['1 μs','10 μs','100 μs','1 ms'], chartValues:[100,31.6,10,3.16], chartUnit:'temperatura relativa esquemática ∝ t⁻¹ᐟ²', references:[refs.bbn,refs.planck], scene:3,
  },
  {
    id:'nucleosynthesis', index:'05', title:'Os primeiros núcleos', subtitle:'Nucleossíntese primordial', era:'PRIMEIROS MINUTOS', time:'~3 a 20 minutos', ageYears:0, temperature:'~10⁹ K', temperatureK:1e9, scale:'Hidrogênio e hélio',
    lead:'Com o Universo já frio o bastante, prótons e nêutrons conseguem formar núcleos leves sem que a radiação os destrua imediatamente.',
    condition:'Antes dessa janela, fótons energéticos quebravam os núcleos recém-formados. Quando a temperatura caiu, o deutério pôde sobreviver por tempo suficiente para iniciar cadeias de reações nucleares.',
    process:'A nucleossíntese primordial produziu principalmente deutério, hélio-3, hélio-4 e pequenas quantidades de lítio-7. A expansão rápida limitou o tempo disponível para construir elementos mais pesados.',
    consequence:'A composição química inicial ficou dominada por hidrogênio e hélio. As abundâncias previstas podem ser comparadas com observações de gás primordial e funcionam como teste da cosmologia quente.',
    equation:'p + n → ²H + γ', equationNote:'Primeiro passo da cadeia: formação de deutério com emissão de um fóton. Depois ocorrem reações que produzem hélio.',
    metrics:[{label:'Hélio-4 por massa',value:'~25%',detail:'Previsão aproximada da abundância primordial.'},{label:'Hidrogênio por massa',value:'~75%',detail:'Composição dominante do gás primordial.'},{label:'Elementos pesados',value:'Traços',detail:'A produção significativa ocorre mais tarde, dentro das estrelas.'}],
    chartTitle:'Abundância primordial por massa', chartLabels:['H','He-4','Outros'], chartValues:[75,25,0.01], chartUnit:'percentual aproximado', references:[refs.bbn,refs.planck], scene:4,
  },
  {
    id:'recombination', index:'06', title:'O Universo fica transparente', subtitle:'Recombinação e radiação cósmica de fundo', era:'380 MIL ANOS', time:'~380.000 anos', ageYears:380000, temperature:'~3.000 K', temperatureK:3000, scale:'Primeira luz livre',
    lead:'Elétrons e núcleos passam a formar átomos neutros em grande quantidade. A luz deixa de sofrer espalhamento constante e viaja livremente.',
    condition:'Durante centenas de milhares de anos, fótons e elétrons estavam fortemente acoplados por espalhamento Thomson. O plasma era opaco: um fóton não percorria grandes distâncias sem interagir.',
    process:'Com a queda da temperatura, elétrons foram capturados por núcleos, sobretudo prótons, formando hidrogênio neutro. O desacoplamento dos fótons deixou registrada a superfície de última dispersão que observamos hoje como radiação cósmica de fundo.',
    consequence:'A radiação foi resfriada pela expansão até micro-ondas, com espectro quase perfeito de corpo negro a 2,725 K. Pequenas anisotropias revelam as sementes das estruturas futuras.',
    equation:'1 + z ≈ 1090  ·  T₀ ≈ 2,725 K', equationNote:'A temperatura da radiação cresce com (1+z) quando reconstruída para o passado; z é o desvio para o vermelho.',
    metrics:[{label:'Idade',value:'~380 mil anos',detail:'Estimativa no modelo cosmológico padrão.'},{label:'Redshift',value:'z ≈ 1090',detail:'Superfície de última dispersão.'},{label:'Temperatura hoje',value:'2,72548 K',detail:'Temperatura média da radiação cósmica de fundo.'}],
    chartTitle:'Temperatura da CMB com a expansão', chartLabels:['emissão','z=500','z=100','hoje'], chartValues:[3000,1368,275,2.725], chartUnit:'kelvin (escala não linear no gráfico)', references:[refs.cmb,refs.recomb], scene:5,
  },
  {
    id:'dark-ages', index:'07', title:'As eras escuras e as primeiras estrelas', subtitle:'A gravidade amplifica pequenas diferenças', era:'100–200 MILHÕES DE ANOS', time:'~100 a 200 milhões de anos', ageYears:150e6, temperature:'Gás neutro em resfriamento', scale:'Primeiras fontes de luz',
    lead:'Sem estrelas, o Universo não estava vazio: havia gás, matéria escura e pequenas irregularidades de densidade crescendo sob a gravidade.',
    condition:'Após a recombinação, a matéria bariônica era principalmente hidrogênio e hélio neutros. A radiação já não mantinha o gás preso à mesma temperatura, e regiões ligeiramente mais densas atraíam mais matéria.',
    process:'Halos de matéria escura forneciam poços gravitacionais. O gás caiu nesses halos, aqueceu durante a contração e, em condições adequadas, resfriou o suficiente para fragmentar e formar as primeiras estrelas — provavelmente muito massivas e de vida curta.',
    consequence:'A luz ultravioleta das primeiras estrelas e galáxias iniciou a reionização do hidrogênio intergaláctico. O Universo começou a ser novamente preenchido por regiões de gás ionizado.',
    equation:'δ = (ρ − ρ̄) / ρ̄', equationNote:'Contraste de densidade: pequenas flutuações iniciais crescem por instabilidade gravitacional; δ é a diferença relativa em relação à densidade média.',
    metrics:[{label:'Primeiras estrelas',value:'~100–200 milhões de anos',detail:'Janela aproximada; há incertezas observacionais.'},{label:'Combustível',value:'Hidrogênio e hélio',detail:'Sem metais em quantidade relevante nas primeiras gerações.'},{label:'Processo-chave',value:'Colapso gravitacional',detail:'Gás resfria e fragmenta dentro de halos.'}],
    chartTitle:'Crescimento esquemático das perturbações', chartLabels:['recombinação','50 Ma','100 Ma','200 Ma'], chartValues:[1,1.5,2.5,4.5], chartUnit:'contraste relativo ilustrativo; depende da escala', references:[refs.firststars,refs.cmb], scene:6,
  },
  {
    id:'galaxies', index:'08', title:'Galáxias e estrutura cósmica', subtitle:'Da primeira geração à teia cósmica', era:'CENTENAS DE MILHÕES A BILHÕES DE ANOS', time:'~0,5 a 5 bilhões de anos', ageYears:2e9, temperature:'Gás, estrelas e poeira', scale:'Estrutura em larga escala',
    lead:'Pequenas flutuações de densidade cresceram até formar halos, galáxias, grupos e aglomerados conectados por filamentos.',
    condition:'A matéria escura domina a formação gravitacional das estruturas. O gás bariônico cai nos halos, perde energia por radiação e pode formar estrelas. Supernovas e buracos negros centrais devolvem energia e elementos ao meio.',
    process:'Galáxias crescem por acreção de gás, formação estelar e fusões. A radiação ultravioleta das fontes jovens contribui para a reionização; elementos mais pesados, sintetizados em estrelas, enriquecem gerações seguintes.',
    consequence:'Surge a teia cósmica: filamentos, vazios e aglomerados. A morfologia e a história de cada galáxia dependem de seu ambiente, massa, fusões e feedback astrofísico.',
    equation:'t₍dyn₎ ~ 1 / √(Gρ)', equationNote:'Escala de tempo dinâmica gravitacional: regiões mais densas tendem a evoluir gravitacionalmente em tempos menores.',
    metrics:[{label:'Componentes',value:'Estrelas + gás + matéria escura',detail:'A proporção varia de galáxia para galáxia.'},{label:'Enriquecimento',value:'Elementos pesados',detail:'Produzidos por nucleossíntese estelar e eventos explosivos.'},{label:'Escala',value:'Filamentos e vazios',detail:'A distribuição forma a teia cósmica.'}],
    chartTitle:'História de formação estelar', chartLabels:['início','pico','declínio','hoje'], chartValues:[8,100,42,5], chartUnit:'taxa relativa esquemática; pico ~3–4 bilhões de anos após o Big Bang', references:[refs.galaxies,refs.firststars], scene:7,
  },
  {
    id:'solar-system', index:'09', title:'Uma estrela entre bilhões', subtitle:'Nascimento do Sol e dos planetas', era:'9,2 BILHÕES DE ANOS APÓS O BIG BANG', time:'Há ~4,6 bilhões de anos', ageYears:9.2e9, temperature:'Disco protoplanetário quente', scale:'Sistema Solar',
    lead:'Uma nuvem molecular enriquecida por gerações anteriores de estrelas colapsou e formou o Sol, cercado por um disco de gás e poeira.',
    condition:'O meio interestelar já continha carbono, oxigênio, silício, ferro e outros elementos fabricados por estrelas anteriores. Uma região da nuvem perdeu suporte e começou a colapsar sob a própria gravidade.',
    process:'A maior parte da massa concentrou-se no proto-Sol. No disco, grãos sólidos colidiram e agregaram-se em planetesimais; colisões e acreção construíram planetas. Voláteis e gelo foram mais abundantes nas regiões frias externas.',
    consequence:'A Terra formou-se há cerca de 4,54 bilhões de anos. Sua história posterior incluiu diferenciação interna, formação da Lua, resfriamento da superfície e condições para a química prebiótica — sem que isso implique vida imediata.',
    equation:'F = G M m / r²', equationNote:'Lei da gravitação universal de Newton, útil para descrever a atração entre massas no regime clássico do Sistema Solar.',
    metrics:[{label:'Idade do Sol',value:'~4,6 bilhões de anos',detail:'Estimativa baseada em modelos estelares e meteoritos.'},{label:'Idade da Terra',value:'~4,54 bilhões de anos',detail:'Datação radiométrica de materiais terrestres e meteoríticos.'},{label:'Composição',value:'Elementos reciclados',detail:'O Sistema Solar nasceu de material enriquecido por estrelas anteriores.'}],
    chartTitle:'Idade relativa dos marcos', chartLabels:['Universo','Sol','Terra'], chartValues:[13.8,4.6,4.54], chartUnit:'bilhões de anos antes do presente', references:[refs.solar,refs.planck], scene:8,
  },
  {
    id:'today', index:'10', title:'O Universo atual', subtitle:'Expansão acelerada e perguntas em aberto', era:'13,8 BILHÕES DE ANOS', time:'Hoje', ageYears:13.8e9, temperature:'2,72548 K (CMB)', temperatureK:2.72548, scale:'Escalas cosmológicas',
    lead:'O Universo continua se expandindo. A expansão recente é acelerada no modelo padrão, e a natureza física dessa aceleração permanece uma das grandes questões da cosmologia.',
    condition:'A matéria forma galáxias, estrelas e planetas; a radiação cósmica de fundo segue preenchendo o espaço. Em escalas cosmológicas, observações de supernovas, BAO e CMB são compatíveis com um modelo ΛCDM espacialmente quase plano.',
    process:'No modelo ΛCDM, a constante cosmológica Λ representa uma densidade de energia do vácuo aproximadamente constante. À medida que a matéria se dilui com a expansão, essa componente passa a dominar a dinâmica e acelera o crescimento do fator de escala.',
    consequence:'A expansão não significa que galáxias ligadas gravitacionalmente se diluam como o espaço intergaláctico. O destino em tempos muito longos depende da natureza da energia escura e de possíveis desvios em relação à constante cosmológica.',
    equation:'H²(a) = H₀² [Ωᵣa⁻⁴ + Ωₘa⁻³ + Ωₖa⁻² + ΩΛ]', equationNote:'Equação de Friedmann para componentes radiação, matéria, curvatura e constante cosmológica; a normalização usa a=1 hoje.',
    metrics:[{label:'Idade cósmica',value:'~13,8 bilhões de anos',detail:'Valor de referência no modelo ΛCDM.'},{label:'CMB hoje',value:'2,72548 K',detail:'Radiação remanescente do Universo jovem.'},{label:'Expansão',value:'Acelerada',detail:'Inferida de múltiplas linhas de evidência cosmológica.'}],
    chartTitle:'Componentes da densidade cósmica hoje', chartLabels:['Matéria','Energia escura','Radiação'], chartValues:[31,69,0.01], chartUnit:'frações aproximadas do orçamento de energia', references:[refs.planck,refs.darkenergy,refs.cmb], scene:9,
  },
];
