# Relatório de auditoria — Etapa 09

**Data:** 8 de dezembro de 2026. **Parecer:** pronto para hospedagem estática com ressalvas documentadas. A etapa aguarda aprovação da desenvolvedora. A publicação e as validações no domínio definitivo pertencem à etapa seguinte.

## Ambiente e escopo

Checkout Casa-Oliva em Windows 10, Node.js 26.13.1, npm 11.20.0, Vite 8.4.0, Edge 158.0.4370.61 e Lighthouse CLI 13.7.0. O Git iniciou em `main`, com alterações locais da Etapa 08, que foram preservadas. Foram usados o build de produção e servidores de preview locais, em raiz e na base de teste `/Casa-Oliva/`. A CLI Lighthouse foi executada via cache do npm fora da árvore de dependências do projeto.

## Achados e correções

| Severidade | Achado reproduzido ou medido | Situação |
| --- | --- | --- |
| Médio | Abrir uma âncora diretamente, como `#reservas`, deixava o visitante no topo quando o conteúdo React ainda não existia | Corrigido no primeiro carregamento e retestado |
| Médio | Tab saía do menu móvel enquanto o painel aberto encobria o próximo controle | Corrigido: o painel fecha quando o foco sai do cabeçalho |
| Médio | Com ampliação de texto a 200% em 390 px, o logotipo, o indicador e textos do calendário pressionavam a largura | Corrigidos os limites de flex e grade e retestado |
| Médio | Lighthouse mediu contraste de 4,49:1 nas três legendas da galeria com a opacidade da animação herdada | Animação aplicada apenas à foto. A auditoria automatizada de contraste passou após a correção |
| Médio | Performance móvel abaixo da meta, com 66 pontos e LCP de 4,75 s na primeira rodada instrumentada | Fotos posteriores passam a carregar antes de suas transições. Ver medidas finais abaixo |
| Baixo | O preview respondia com HTML ao solicitar um `robots.txt` ausente e os metadados de compartilhamento estavam incompletos | Incluídos `robots.txt` e metadados Open Graph sem URLs inventadas |
| Baixo | O foco em controles com cabeçalho fixo podia ficar próximo à faixa encoberta | Aplicada margem de rolagem ao foco dos controles do conteúdo |

A severidade expressa o impacto observado no escopo local. Nenhum achado crítico ou alto foi reproduzido nas verificações executadas.

## Matriz de verificações

| Área | Resultado | Evidência |
| --- | --- | --- |
| Build, tipagem, lint e integridade do Git | Aprovado | `npm run build`, build com base alternativa, `npm run lint` e `git diff --check` |
| Responsividade | Aprovado no Edge emulado | 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px, alturas entre 568 e 1080 px, orientação horizontal emulada a 844 × 390 e ampliação de texto em 390 px |
| Navegação e abertura | Aprovado no Edge | Âncoras com clique e acesso direto, menu com teclado, abertura sticky, carregamento, progressão para frente e para trás, saltos, crossfades e sequência estática com movimento reduzido |
| Cardápio | Aprovado no Edge | 13 fotos totais decodificadas, ficha de cada prato conferida contra o preço e o título esperados, filtros 6/4/2, troca rápida de filtros, foco e rolagem após Escape, ficha dos destaques e botão de fechar |
| Reservas | Aprovado no Edge | Relógio de teste controlado, datas anteriores e posteriores ao intervalo, mudança do ano, edição da data, convidados de 1 a 6, horários passados e indisponíveis, revalidação, revisão, confirmação com clique repetido, reinício e navegação ao cardápio |
| Acessibilidade | Aprovado no escopo testado | Navegação com teclado, árvore de acessibilidade, landmarks, estados e foco, ampliação de texto, movimento reduzido e checagens automatizadas do Lighthouse. Referência de critérios: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Contraste da galeria e ampliação de texto iniciais | Reprovados antes das correções | Reexecutados após ajuste, com os resultados indicados acima |
| Rede e integridade | Aprovado no Edge e no disco | Requisições da sessão local foram GET e relativas à origem testada. Os 13 WebP pesam 2.886.998 bytes, decodificam no disco e têm os mesmos hashes em `public` e `dist` |
| Segurança | Aprovado no escopo estático | `npm audit` retornou zero vulnerabilidades conhecidas. Revisão dos caminhos rastreados, configuração do Git, arquivos ignorados e padrões de credenciais no código examinados. A reserva roda em memória e a sessão de teste não registrou submissão ou tráfego externo |
| Compatibilidade independente | Não executado | Chrome, Firefox, Safari, Chrome Android e Safari iOS, leitores de tela reais, toque em dispositivos físicos e desempenho em hardware móvel real |
| Hospedagem e métricas de campo | Pendente | Confirmar domínio/base, cabeçalhos, cache, metadados absolutos e coleta de métricas de usuários após publicação, se aplicável |

Os resultados de acessibilidade descrevem o que foi verificado. A navegação por leitor de tela e a compatibilidade entre motores ainda são verificações pendentes.

## Lighthouse e recursos

| Métrica ou categoria | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 87/100 | 100/100 |
| Acessibilidade | 100/100 | 100/100 |
| Boas práticas | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| LCP | 3,41 s | 0,22 s |
| CLS | 0,000 | 0,001 |
| TBT | 210 ms | 53 ms |
| FCP | 1,72 s | 0,22 s |
| Speed Index | 2,46 s | 0,67 s |
| Transferência total durante a rodada | 1.062.928 B | 1.062.928 B |

O bundle de produção contém aproximadamente 385,07 kB de JavaScript (121,62 kB gzip) e 41,21 kB de CSS (8,99 kB gzip). O JavaScript mantém cerca de 57 KiB estimados como não utilizados na pintura inicial segundo o Lighthouse, incluindo código usado para as interações posteriores. As três fontes WOFF2 são locais. A primeira foto é descoberta no HTML e tem prioridade alta. As demais camadas têm prioridade baixa e entram antes de sua transição, sem entrar na composição até sua carga.

Na primeira rodada instrumentada, antes da revisão de contraste e carregamento, o mobile marcou 66 de performance, LCP de 4,75 s e transferência de 1.663.972 bytes. A rodada final transferiu cerca de 36% menos bytes. As amostras de laboratório variaram entre rodadas. A medição final ainda ficou abaixo de 90 pontos no mobile e acima de 2,5 s de LCP, enquanto o CLS ficou abaixo de 0,1 nos dois perfis.

As medidas são de laboratório no Edge local. A rodada móvel usa emulação e limitação simulada de CPU e rede. INP de campo não foi aferido. O Lighthouse também exibiu a categoria experimental de navegação por agentes com itens próprios ausentes. Esses itens não alteraram a pontuação SEO e não são requisitos do projeto.

## Preparação para publicação

- Definir endereço definitivo e confirmar se a base do Vite será a raiz ou um subdiretório. Publicar `dist/` em hospedagem estática e servir `robots.txt` na raiz do domínio.
- Definir canonical, `og:url`, imagem social absoluta e sitemap apenas quando as URLs definitivas estiverem disponíveis. Validar favicon, fontes, imagens e âncoras no endereço real.
- Validar HTTPS, cabeçalhos de segurança compatíveis com o site e políticas de cache no provedor. Preservar a identificação demonstrativa e o crédito NTF Studio.
- Repetir as auditorias em dispositivos físicos e outros motores, incluindo Safari móvel e leitor de tela. Medir a experiência de carregamento no ambiente publicado antes de tratar a meta móvel como atingida.

Para repetir localmente, use `npm run build` e `npm run preview`. Abra o endereço informado pelo Vite. No Lighthouse, execute os perfis móvel e desktop sobre o mesmo build, com navegador limpo. Para testar subdiretório, use `npm run build -- --base=/Casa-Oliva/` e `npm run preview -- --base=/Casa-Oliva/`.
