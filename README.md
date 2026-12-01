# Casa Oliva

Casa Oliva é um site demonstrativo de um restaurante italiano artesanal fictício, especializado em massas artesanais. O projeto integra o portfólio profissional de **Natalia Thomazelli Ferreira**.

A experiência prevista apresenta a transformação dos ingredientes até o prato final com uma abertura cinematográfica controlada pela rolagem, um cardápio interativo e uma simulação de reservas. O cardápio usará preços fictícios e a reserva exibirá uma confirmação visual simulada, sem coletar dados pessoais reais ou efetuar agendamentos e pagamentos.

## Estado do desenvolvimento

A Etapa 01 entrega a fundação técnica e uma tela temporária que apresenta a paleta do projeto. A etapa aguarda validação da desenvolvedora.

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
- `src/App.tsx` e `src/main.tsx` contêm a tela temporária e o ponto de entrada.
- `src/styles/` reúne os estilos globais e os tokens da paleta.
- `src/components/` e `src/sections/` reservam espaço para componentes e seções.
- `src/features/` reserva módulos para cardápio e reservas.
- `src/assets/`, `src/data/`, `src/hooks/`, `src/lib/` e `src/types/` reservam espaço para recursos e código compartilhado.
- [BRIEFING.md](BRIEFING.md) registra a direção criativa, [ROADMAP.md](ROADMAP.md) acompanha as etapas e [AGENTS.md](AGENTS.md) reúne as diretrizes de desenvolvimento.
