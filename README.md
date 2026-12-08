# Casa Oliva

Casa Oliva é um site demonstrativo de um restaurante italiano artesanal fictício, especializado em massas artesanais. O projeto integra o portfólio profissional de **Natalia Thomazelli Ferreira**.

A abertura cinematográfica apresenta a transformação dos ingredientes até o prato final. O projeto prevê um cardápio interativo e uma simulação de reservas. O cardápio usará preços fictícios e a reserva exibirá uma confirmação visual simulada, sem coletar dados pessoais reais ou efetuar agendamentos e pagamentos.

## Estado do desenvolvimento

A Etapa 05 implementa a homepage e a navegação, que aguardam aprovação visual. A abertura **Dos ingredientes à mesa** acompanha a rolagem e oferece uma sequência estática para movimento reduzido. Consulte [CINEMATIC.md](CINEMATIC.md) para detalhes técnicos.

A homepage reúne cabeçalho, abertura cinematográfica, nossa história, processo artesanal, pratos em destaque, ambiente, convite de reservas e rodapé. A navegação aponta para `#inicio`, `#historia`, `#cardapio`, `#ambiente` e `#reservas`. O menu móvel fecha por seleção de destino ou Escape.

A Etapa 06 apresenta o cardápio completo em `#cardapio`, com seis pratos, três filtros e fichas de detalhes disponíveis também nos destaques. A etapa aguarda aprovação visual. Consulte [MENU.md](MENU.md) para arquitetura e manutenção. A Etapa 07 oferece uma simulação de reserva em três etapas em `#reservas`. O fluxo reúne data e convidados, horário e revisão com confirmação. Consulte [RESERVATIONS.md](RESERVATIONS.md) para regras e manutenção. A etapa aguarda aprovação visual.

Durante o desenvolvimento, acrescente `?guia=1` ao endereço local para acessar o manual de marca e a galeria técnica. Consulte [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) e [ASSETS.md](ASSETS.md) para os detalhes.

A Etapa 08 refina a montagem cinematográfica, a hierarquia editorial e as interações do cardápio e das reservas. A etapa aguarda aprovação visual. Consulte [MOTION.md](MOTION.md) para os padrões de movimento.

A auditoria da Etapa 09 está registrada em [QA_REPORT.md](QA_REPORT.md), com verificações realizadas, resultados de laboratório e pendências de publicação.

## Hospedagem

O projeto foi preparado para Cloudflare Workers Static Assets com Workers Builds conectado ao GitHub. A publicação aguarda autorização. Consulte [DEPLOYMENT.md](DEPLOYMENT.md) para os campos do painel, validação local e rollback.

## Tecnologias

React, Vite, TypeScript, Tailwind CSS com o plugin oficial do Vite, Motion, Lucide React, ESLint e npm. Motion e Lucide React estão disponíveis para as próximas etapas.

## Executar localmente

Pré-requisitos — Node.js 22 a partir da versão 22.13, ou Node.js 24 ou superior e npm 10 ou superior.

```sh
npm ci
npm run dev
```

Abra o endereço local exibido pelo Vite no terminal.

## Verificações e build

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

O build verifica os tipos e gera os arquivos estáticos em `dist/`. O comando `preview` serve esse resultado localmente.

## Organização

- `public/` guarda os arquivos estáticos de branding, cenas, cardápio, restaurante, fontes e ícones.
- `src/App.tsx` e `src/main.tsx` contêm a homepage e o ponto de entrada.
- `src/styles/` reúne os estilos globais e os tokens da paleta.
- `src/components/` e `src/sections/` reúnem os componentes reutilizáveis e as seções da apresentação.
- `src/features/` reserva módulos para cardápio e reservas.
- `src/assets/`, `src/data/`, `src/hooks/`, `src/lib/` e `src/types/` reservam espaço para recursos e código compartilhado.
- [BRIEFING.md](BRIEFING.md) registra a direção criativa, [ROADMAP.md](ROADMAP.md) acompanha as etapas e [AGENTS.md](AGENTS.md) reúne as diretrizes de desenvolvimento.
