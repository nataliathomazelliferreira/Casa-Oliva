# Movimento e acabamento da Casa Oliva

O movimento acompanha a ordem de leitura. A montagem gastronômica concentra a animação ligada à rolagem. Nas outras seções, entradas curtas acompanham a leitura e dão retorno às ações.

## Padrões reutilizáveis

| Padrão | Aplicação | Duração |
| --- | --- | --- |
| Fade-up curto | Títulos e grupos editoriais via `Reveal` | 480 ms |
| Fade-in | Princípios e pratos em destaque via `Reveal` | 480 ms |
| Revelação de imagem | Fotografia da essência e galeria, com escala de 0,985 a 1 | 620 ms |
| Entrada escalonada | Galeria e pratos, com atraso de 60–70 ms por item | Conforme a entrada |
| Reorganização e feedback | Filtros do cardápio e mudança de etapa da reserva | 220 ms |
| Microinteração | Links, progresso, abertura da navegação móvel e diálogo | 180 ms |
| Aproximação de foto | `hover` e foco nos pratos em dispositivos com ponteiro compatível | 360 ms |

O módulo `src/lib/motion.ts` centraliza as durações do Motion e a curva editorial `[.2, .65, .3, 1]`. O CSS usa a mesma curva em `--ease-gentle`. Os filetes do divisor existente mudam de opacidade em interação.

## Montagem cinematográfica

A abertura continua sincronizada à rolagem nativa via valores do Motion. O palco sticky percorre 275 svh em celular e 375 svh em telas largas, incluindo a viewport ocupada pelo palco. O crossfade usa aceleração e desaceleração dentro do mesmo intervalo de 0,13 do progresso. A foto anterior permanece como fundo enquanto a seguinte entra. O deslocamento das legendas foi reduzido. Mantêm-se os quatro planos, o indicador e a navegação reversível.

O CSS adapta o recorte e a posição da legenda no celular. Em movimento reduzido ou telas baixas, as cenas viram uma sequência estática. A primeira fotografia continua prioritária. A segunda foto é solicitada depois da primeira pintura. As demais são antecipadas em prioridade baixa à medida que a rolagem se aproxima de suas transições. Uma camada posterior ocupa o palco depois de carregar sua foto.

## Performance e acessibilidade

- As entradas editoriais disparam uma vez ao entrar na viewport. Texto já começa legível e as imagens mantêm suas dimensões reservadas.
- As transformações e opacidades não dependem de estado React a cada pixel. O cabeçalho atualiza apenas ao cruzar seu limiar e a abertura atualiza o capítulo destacado.
- A preferência por movimento reduzido suprime a entrada editorial, o layout animado nos filtros, as transições CSS e a montagem sticky.
- O menu móvel usa animação curta de entrada e fechamento imediato ao navegar ou pressionar Escape. As ações preservam os destinos, o foco e o comportamento nativo.

## Manutenção e limites

Revise enquadramentos e legendas nas quatro cenas, com rolagem lenta, saltos, retorno e movimento reduzido. Alterações nas fotos devem seguir o inventário existente. A fluidez em hardware móvel de entrada e em diferentes navegadores deve ser confirmada em dispositivos reais na etapa de testes. A validação local com navegador automatizado verifica o comportamento e o layout, com cobertura limitada para taxa de quadros e gestos físicos.
