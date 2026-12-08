# Abertura cinematográfica

**Dos ingredientes à mesa** reúne quatro fotografias WebP em uma montagem editorial controlada pela rolagem nativa. Os textos são HTML e acompanham imagens independentes.

## Arquitetura

- `CinematicIntro` define a faixa de rolagem, o palco sticky, o link para pular e o indicador.
- `CinematicScene` compõe cada plano com `AssetImage`, texto e, no final, o link para a prévia do cardápio.
- `src/data/photography.ts` mantém os arquivos, dimensões intrínsecas, descrições, pontos focais e parâmetros de movimento. A galeria compartilha a mesma fonte de dados.

## Montagem

| Plano | Entrada da foto | Fotografia e movimento |
| --- | --- | --- |
| Ingredientes | 0 | Mesa com ingredientes, aproximação leve |
| Preparo | 0,16 | Mãos sovando a massa, afastamento e subida |
| Transformação | 0,405 | Corte da massa, aproximação e descida discreta |
| À mesa | 0,66 | Prato final, afastamento leve e assinatura |

O `useScroll` mede do início da faixa até seu fim coincidir com o fim da viewport. Cada fotografia entra por opacidade durante 0,13 do progresso, sobre a fotografia anterior opaca. O `useTransform` interpola escala, deslocamento e opacidade do texto nos dois sentidos. Só a mudança do capítulo destacado atualiza estado React.

A faixa começa com 315 svh em celular e 410 svh em tela larga. O palco ocupa 100 svh e se libera ao final da faixa. Em celular, as fotos usam enquadramentos individuais e reservam espaço inferior para as legendas. Com movimento reduzido ou altura inferior a 35 rem, a narrativa fica estática e as imagens preservam o enquadramento original. O link de salto e o botão do cardápio são âncoras nativas com destinos focáveis.

## Carregamento e manutenção

A primeira foto tem preload e prioridade alta. As três seguintes são solicitadas com prioridade baixa no modo animado, permitindo saltos rápidos entre capítulos. Em movimento reduzido, as fotos posteriores usam lazy loading. Os arquivos seguem a base do Vite e são reutilizados pela galeria.

Os enquadramentos são recortes de fotos horizontais que já existiam. Ao trocar uma imagem, ajuste o ponto focal, confira as dimensões e teste a legenda em telas estreitas. Revise as janelas de opacidade em ambas as direções sempre que alterar os pontos de entrada. Os quatro arquivos da abertura somam 1.150.116 bytes. A transição parte de fotografias distintas e depende do carregamento desses arquivos locais. A ação final leva aos pratos em destaque da homepage. O TypeScript mantém o modo estrito no código do projeto. O skipLibCheck contorna o conflito de declaração de pathLength entre Motion e os tipos de CSS instalados.
