# Recursos fotográficos da Casa Oliva

## Direção fotográfica

A Casa Oliva é uma cantina italiana fictícia de massas artesanais. Use luz lateral quente e natural, madeira escura, xadrez vermelho e creme, cerâmica clássica e ingredientes frescos. Preserve a textura da farinha e da massa, profundidade e composição editorial. A paleta de referência combina vermelho italiano #912E30, creme artesanal #F4E5CB, oliva #53603C, madeira #79513A e café #30231D. Evite acabamento plástico, estética de fast-food, luz fria, saturação excessiva, marcas externas e texto dentro da foto.

## Inventário fotográfico

As 13 imagens WebP foram geradas por inteligência artificial especificamente para o projeto demonstrativo Casa Oliva, conforme informado pela desenvolvedora. A licença específica não foi informada. Os arquivos originais foram preservados. Peso total de **2.886.998 bytes**.

| Nome | Caminho no repositório | Dimensões reais | Tamanho | Texto alternativo | Status |
| --- | --- | --- | --- | --- | --- |
| `01-ingredientes.webp` | `public/images/cinematic/01-ingredientes.webp` | 1672 × 941 px | 265.680 B | Farinha, ovos, tomates, manjericão e azeite sobre uma mesa de madeira escura. | Integrada |
| `02-preparo.webp` | `public/images/cinematic/02-preparo.webp` | 1672 × 941 px | 283.564 B | Duas mãos sovam a massa numa mesa de madeira enfarinhada. | Integrada |
| `03-transformacao.webp` | `public/images/cinematic/03-transformacao.webp` | 1672 × 941 px | 312.364 B | Uma mão recolhe tiras de massa fresca ao lado de um cilindro de corte. | Integrada |
| `04-prato-final.webp` | `public/images/cinematic/04-prato-final.webp` | 1672 × 941 px | 288.508 B | Tagliatelle com molho vermelho, manjericão e queijo ralado em prato de cerâmica. | Integrada |
| `tagliatelle-pomodoro.webp` | `public/images/menu/tagliatelle-pomodoro.webp` | 960 × 720 px | 169.264 B | Tagliatelle com molho de tomate, queijo ralado e folhas de manjericão em um prato de cerâmica. | Integrada |
| `fettuccine-alfredo.webp` | `public/images/menu/fettuccine-alfredo.webp` | 960 × 720 px | 158.608 B | Fettuccine em molho cremoso claro com queijo ralado e folhas verdes no centro. | Integrada |
| `pappardelle-ragu.webp` | `public/images/menu/pappardelle-ragu.webp` | 960 × 720 px | 175.470 B | Fitas largas de pappardelle cobertas com ragù de carne e queijo ralado. | Integrada |
| `ravioli-ricotta.webp` | `public/images/menu/ravioli-ricotta.webp` | 960 × 720 px | 169.892 B | Ravioli com bordas onduladas, queijo ralado e folhas de sálvia. | Integrada |
| `spaghetti-carbonara.webp` | `public/images/menu/spaghetti-carbonara.webp` | 960 × 720 px | 166.864 B | Spaghetti em molho cremoso com pedaços de guanciale e queijo ralado. | Integrada |
| `tortellini-funghi.webp` | `public/images/menu/tortellini-funghi.webp` | 960 × 720 px | 182.564 B | Tortellini com cogumelos fatiados em molho cremoso. | Integrada |
| `salao-principal.webp` | `public/images/restaurant/salao-principal.webp` | 1122 × 1402 px | 222.610 B | Salão com arco de tijolos, mesas quadriculadas e luz quente. | Integrada |
| `mesa-posta.webp` | `public/images/restaurant/mesa-posta.webp` | 1122 × 1402 px | 232.312 B | Prato de cerâmica, talheres, taças e vela sobre toalha quadriculada. | Integrada |
| `cozinha-artesanal.webp` | `public/images/restaurant/cozinha-artesanal.webp` | 1122 × 1402 px | 259.298 B | Massa fresca e rolo sobre a bancada, com panelas de cobre penduradas ao fundo. | Integrada |


## Recursos disponíveis

Os SVGs locais da Etapa 02 em `public/images/branding/` são grafismos do projeto. Estão disponíveis as assinaturas vertical, horizontal e reduzida, cada uma em versões claras e escuras, o símbolo em duas versões, o favicon, o ramo e a textura de papel. O fallback em CSS reutiliza o ornamento existente em caso de falha de carregamento.

## Continuidade das quatro cenas

Mantenha a mesma mesa, direção e temperatura da luz, materiais e tratamento de cor. Preserve áreas de respiro para a sobreposição de texto em HTML e revise o ponto focal em recortes para dispositivos móveis.

1. **Ingredientes** — Farinha, ovos, tomates, manjericão e azeite sobre madeira escura, com luz lateral quente. “Tudo começa com o essencial.”
2. **Preparo** — Mãos preparando massa fresca na mesma mesa, com farinha espalhada e luz lateral quente. “A tradição começa pelas mãos.”
3. **Transformação** — A massa é cortada em tiras de tagliatelle sobre a mesma superfície de madeira. “O tempo transforma o simples.”
4. **Prato final** — Tagliatelle al pomodoro com manjericão e parmesão em cerâmica clássica, sobre a mesma mesa. “Da nossa cozinha para a sua mesa.”

Na Etapa 04, avalie uma seção sticky com o progresso da rolagem mapeado a quatro intervalos via Motion. Prototipe transições discretas e valide recorte, legibilidade, carregamento e comportamento em telas estreitas. Para `prefers-reduced-motion`, apresente as cenas em sequência estática, com imagens e textos na ordem de leitura.

## Exportação e integração

- Priorize WebP. Considere AVIF quando houver ganho visualmente aceitável e uma estratégia de compatibilidade. Gere variantes responsivas somente quando necessárias, com descritores reais de largura e `sizes` condizente com o layout.
- Escolha a menor resolução e compressão compatíveis com a textura da foto. Valide o resultado comparando com a arte de origem em dispositivos móveis e desktop.
- Adicione cada arquivo no caminho indicado e confirme autoria, permissão de uso e descrição alternativa. Atualize o registro correspondente em `src/data/photography.ts` ou `src/data/menu.ts` de `pending` para `available` após confirmar a presença do arquivo.
- Use dimensões explícitas e proporção reservada, ajustando `object-fit` e `object-position` ao enquadramento. Use lazy loading fora da área inicial e prioridade somente para os recursos essenciais. O componente `AssetImage` monta os caminhos com a base do Vite, inclusive em hospedagem sob subdiretório.
- Atualize este inventário a cada integração. A Etapa 03 está implementada e aguarda aprovação visual.
