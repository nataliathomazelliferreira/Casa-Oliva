# Sistema de design da Casa Oliva

A identidade proposta combina composição editorial, materiais de cantina e detalhes botânicos. A paleta está aprovada. A tipografia aplicada, as assinaturas vetoriais, os grafismos e a apresentação aguardam aprovação visual.

## Paleta e tokens

| Cor | HEX | Token base | Usos |
| --- | --- | --- | --- |
| Vermelho italiano | `#912E30` | `--color-italiano` | Marca, ação principal, foco em creme, erro |
| Creme artesanal | `#F4E5CB` | `--color-artesanal` | Fundo e texto em superfícies escuras |
| Verde oliva | `#53603C` | `--color-oliva` | Cor secundária, decoração e sucesso |
| Marrom madeira | `#79513A` | `--color-madeira` | Texto secundário e bordas |
| Café profundo | `#30231D` | `--color-cafe` | Texto principal e fundo escuro |

`src/styles/global.css` expõe as cores ao Tailwind v4. Use `primary`, `secondary`, `surface`, `surface-alt`, `surface-dark`, `ink`, `ink-muted`, `on-dark`, `border`, `decoration`, `focus`, `error` e `success` como papéis semânticos. `--interaction-hover` e `--interaction-active` governam interações. Use `.on-dark` para texto e foco em fundos escuros.

## Tipografia

Cormorant Garamond em romano e itálico para display, títulos, subtítulos e destaques. DM Sans para corpo, informação secundária, legendas, labels, navegação e botões. Os arquivos WOFF2 locais trazem o subconjunto latino, com `font-display: swap` e fallbacks Georgia e system-ui.

| Hierarquia | Classe | Tamanho |
| --- | --- | --- |
| Display | `.type-display` | 4,5–10 rem |
| Título principal | `.type-main` | 3–6,25 rem |
| Seção | `.type-section` | 2,5–4,75 rem |
| Subtítulo | `.type-subtitle` | 1,6–2,5 rem |
| Destaque | `.type-feature` | 1,5–2,2 rem, itálico |
| Corpo e secundário | `.type-body`, `.type-secondary` | 1 e 0,9375 rem |
| Legenda e label | `.type-caption`, `.field-label` | 0,8125 e 0,875 rem |
| Navegação e botão | `.type-navigation`, `.type-button` | 0,75 e 0,875 rem |

As famílias são distribuídas sob SIL Open Font License 1.1. Os avisos estão em `public/fonts/cormorant-garamond-OFL.txt` e `public/fonts/dm-sans-OFL.txt`. [Cormorant Garamond](https://github.com/google/fonts/tree/main/ofl/cormorantgaramond) · [DM Sans](https://github.com/google/fonts/tree/main/ofl/dmsans)

## Espaçamento, grade e movimento

A escala vai de `--space-xs` (0,5 rem) a `--space-xl` (2,5–5,5 rem). O gutter cresce de 1,25 a 4,5 rem. `Container` limita a composição a 76 rem, e textos longos usam a largura de leitura de 52 caracteres aproximados. A grade editorial tem uma coluna por padrão e duas a partir de 48 rem. Use borda de 1 px e raio de 2 px quando necessário. Há uma sombra discreta disponível como `--shadow-subtle`.

As microinterações usam 180 ms e `cubic-bezier(.2, .65, .3, 1)`. A preferência por movimento reduzido remove a duração das transições e o deslocamento de pressão. As entradas editoriais, as microinterações de fotografia e os tempos de feedback do Motion estão documentados em [MOTION.md](MOTION.md).

## Componentes

| Componente | Aplicação |
| --- | --- |
| `BrandLogo` | `vertical`, `horizontal`, `compact` e `symbol` em `dark` (vinho para fundos claros) ou `light` (creme para fundos escuros) |
| `Button` | `primary`, `secondary`, `light` e `editorial`, com estados nativos de foco, pressão e desabilitado |
| `TextLink` | Âncoras e navegação |
| `Container`, `SectionHeading`, `Eyebrow` | Composição editorial, hierarquia e rótulos de seção |
| `DecorativeDivider`, `Ornament` | Filetes, losango e ramo de oliveira |
| `Input`, `Select`, `Textarea` | Campos nativos com label, dica e mensagem de erro associadas |

```tsx
<BrandLogo variant="horizontal" tone="light" />
<Button variant="secondary">Validar exemplo</Button>
<TextLink href="#paleta">Ver a paleta</TextLink>
<Input id="ingrediente" label="Ingrediente" hint="Use um termo fictício." />
```

## Logotipos e grafismos

Os SVGs em `public/images/branding/` usam `viewBox` e letras agrupadas em contornos vetoriais. A marca principal combina ramo, nome e assinatura PASTA ARTIGIANALE. O monograma CO serve às aplicações reduzidas e o favicon usa o ramo. Preserve as proporções e uma margem visual ao redor da assinatura. Use creme sobre vinho ou café e vinho sobre creme.

Use xadrez vermelho e creme, grão de papel, ramo, moldura fina, filetes e losango pontualmente. Prefira espaços amplos, bordas finas e ritmo editorial. Evite neon, glassmorphism, sombras fortes, aspecto de fast-food e a repetição de cards ou ornamentos.

## Acessibilidade

Use texto alternativo informativo quando o logo transmitir a identidade e `alt=""` quando a identidade já estiver escrita no mesmo elemento. Preserve a ordem de títulos e de foco, links para navegação, botões para ações e rótulos explícitos. Em campos inválidos, associe a descrição do erro e indique seu estado com `aria-invalid`. Use texto e cor para erro e sucesso. As amostras são locais e demonstrativas.

Para textos comuns, mantenha pelo menos 4,5:1. Creme com vinho, oliva, madeira ou café e café com creme devem ser usados como pares de texto e fundo. Os exemplos de cores e a hierarquia tipográfica estão disponíveis na apresentação temporária.
