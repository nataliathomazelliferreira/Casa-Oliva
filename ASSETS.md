# Recursos fotográficos da Casa Oliva

## Direção fotográfica

A Casa Oliva é uma cantina italiana fictícia de massas artesanais. Use luz lateral quente e natural, madeira escura, xadrez vermelho e creme, cerâmica clássica e ingredientes frescos. Preserve a textura da farinha e da massa, profundidade e composição editorial. A paleta de referência combina vermelho italiano #912E30, creme artesanal #F4E5CB, oliva #53603C, madeira #79513A e café #30231D. Evite acabamento plástico, estética de fast-food, luz fria, saturação excessiva, marcas externas e texto dentro da foto.

## Inventário fotográfico

Os 13 arquivos previstos são WebP. A desenvolvedora adicionará os arquivos produzidos externamente. Origem, autoria e licença das fotografias ainda estão pendentes. Os textos alternativos abaixo são propostas e devem ser conferidos contra as imagens entregues.

| Caminho no repositório | Dimensões de referência | Proporção | Finalidade | Texto alternativo planejado | Status |
| --- | --- | --- | --- | --- | --- |
| `public/images/cinematic/01-ingredientes.webp` | Até 1920 × 1080 | 16:9 | Ingredientes | Farinha, ovos, tomates, manjericão e azeite sobre mesa de madeira escura. | Pendente |
| `public/images/cinematic/02-preparo.webp` | Até 1920 × 1080 | 16:9 | Preparo | Mãos trabalhando massa fresca sobre uma mesa de madeira enfarinhada. | Pendente |
| `public/images/cinematic/03-transformacao.webp` | Até 1920 × 1080 | 16:9 | Transformação | Massa fresca sendo cortada em tiras de tagliatelle sobre a madeira. | Pendente |
| `public/images/cinematic/04-prato-final.webp` | Até 1920 × 1080 | 16:9 | Prato final | Tagliatelle ao molho de tomate com manjericão e parmesão em prato de cerâmica. | Pendente |
| `public/images/menu/tagliatelle-pomodoro.webp` | Até 960 × 720 | 4:3 | Tagliatelle al Pomodoro | Tagliatelle com molho vermelho de tomate e folhas de manjericão. | Pendente |
| `public/images/menu/fettuccine-alfredo.webp` | Até 960 × 720 | 4:3 | Fettuccine Alfredo | Fettuccine em molho claro de manteiga e parmesão. | Pendente |
| `public/images/menu/pappardelle-ragu.webp` | Até 960 × 720 | 4:3 | Pappardelle al Ragù | Pappardelle com fitas largas cobertas de ragù de carne. | Pendente |
| `public/images/menu/ravioli-ricotta.webp` | Até 960 × 720 | 4:3 | Ravioli di Ricotta | Ravioli de ricota e espinafre com folhas de sálvia. | Pendente |
| `public/images/menu/spaghetti-carbonara.webp` | Até 960 × 720 | 4:3 | Spaghetti alla Carbonara | Spaghetti alla carbonara com guanciale e pecorino ralado. | Pendente |
| `public/images/menu/tortellini-funghi.webp` | Até 960 × 720 | 4:3 | Tortellini ai Funghi | Tortellini com cogumelos e molho cremoso. | Pendente |
| `public/images/restaurant/salao-principal.webp` | Até 1600 px de largura | 3:2 proposta | Salão principal | Salão fictício com mesas de madeira, luz quente e toalhas quadriculadas em vermelho e creme. | Pendente |
| `public/images/restaurant/mesa-posta.webp` | Até 1600 px de largura | 3:2 proposta | Mesa posta | Mesa de madeira com toalha quadriculada, louça de cerâmica e talheres. | Pendente |
| `public/images/restaurant/cozinha-artesanal.webp` | Até 1600 px de largura | 3:2 proposta | Cozinha artesanal | Bancada da cozinha fictícia com utensílios de preparo de massa e farinha. | Pendente |

## Recursos disponíveis

Os SVGs locais da Etapa 02 em `public/images/branding/` são grafismos do projeto. Estão disponíveis as assinaturas vertical, horizontal e reduzida, cada uma em versões claras e escuras, o símbolo em duas versões, o favicon, o ramo e a textura de papel. Os placeholders são CSS e reutilizam o ornamento existente.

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
- Atualize este inventário a cada integração. A Etapa 03 aguarda produção, integração e aprovação das fotografias definitivas.
