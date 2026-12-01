# UNIVERSUM — v0.3.0

Experiência científica interativa sobre a evolução cósmica, do regime de Planck ao Universo atual.

## Executar

Requisitos: Node.js 20.19+ ou 22.12+ e npm.

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Estrutura

```text
src/
├── components/       # cena 3D e painéis científicos
├── data/             # cronologia, explicações, métricas e referências
├── physics/          # constantes e relações cosmológicas
├── styles/           # layout e responsividade
├── App.tsx
└── main.tsx
```

## Conteúdo científico da v0.3.0

- Dez etapas conectadas: regime de Planck, inflação (como hipótese), plasma primordial, crossover da QCD, nucleossíntese, recombinação/CMB, eras escuras e primeiras estrelas, galáxias, Sistema Solar/Terra e Universo atual.
- Cena 3D persistente em Three.js: distribuição de partículas, expansão visual, formação de disco e organização orbital são interpoladas com a rolagem. A visualização é procedural e conceitual, não uma integração hidrodinâmica ou N-body.
- Painel científico específico por etapa: equação, métricas, gráfico, explicação e referências.
- Layout responsivo, navegação por capítulos, controle de movimento e respeito à preferência de movimento reduzido.

## Limites científicos

- O tempo de Planck marca uma escala em que esperamos que efeitos quânticos da gravidade sejam relevantes; não é uma observação do instante inicial.
- A inflação é apresentada como classe de modelos, não como fato diretamente observado nem como uma cronologia de parâmetros definitivamente estabelecida.
- A fase de plasma e o crossover QCD são descritos qualitativamente. A cena não resolve QCD.
- Os gráficos explicitamente marcados como esquemáticos são recursos didáticos, não séries observacionais.
- O modelo de expansão recente usa a forma de Friedmann para ΛCDM. O destino cosmológico depende da natureza da energia escura.

## Referências centrais

- Planck Collaboration (2018), cosmological parameters: https://arxiv.org/abs/1807.06209
- Particle Data Group, Big-Bang cosmology: https://pdg.lbl.gov/2024/reviews/rpp2024-rev-bbang-cosmology.pdf
- ESA Planck mission: https://www.esa.int/Science_Exploration/Space_Science/Planck
- NASA Webb mission: https://science.nasa.gov/mission/webb/
- NASA Solar System: https://science.nasa.gov/solar-system/
- DESI: https://www.desi.lbl.gov/


## Lógica do campo de evolução

A cena interpola continuamente a evolução entre âncoras de leitura, preservando a intenção física das etapas representadas:

- **Regime de Planck:** geometria conceitual e limite de descrição das teorias atuais; não representa um instante zero observado.
- **Inflação:** expansão do fator de escala e estiramento de estruturas; hipótese cosmológica.
- **Plasma primordial:** distribuição de partículas e radiação em interação.
- **Crossover da QCD:** composição de quarks em hádrons, representada esquematicamente por prótons e nêutrons.
- **Nucleossíntese:** agrupamento de núcleons em núcleos leves.
- **Recombinação:** átomos neutros e propagação livre dos fótons após o desacoplamento.
- **Eras escuras e primeiras estrelas:** halos gravitacionais, gás em colapso e primeiras fontes luminosas.
- **Galáxias:** nós e filamentos da teia cósmica.
- **Sistema Solar:** disco protoplanetário, estrela central e órbitas planetárias.
- **Universo atual:** distribuição em larga escala de estruturas e vazios.

As imagens são diagramas tridimensionais conceituais, não integrações hidrodinâmicas ou cosmológicas. A geometria e as proporções não estão em escala. O texto científico continua sendo a fonte explicativa; a cena é uma representação auxiliar do processo descrito.

## v0.3.0

Preserva os dez capítulos da v0.2.1. Interpolação contínua entre âncoras de leitura, opacidade e escala das cenas vinculadas ao scroll, correção do movimento reduzido.
