# Casa Oliva

Casa Oliva é um projeto demonstrativo independente do portfólio de Natalia Thomazelli Ferreira. Apresenta um restaurante italiano fictício especializado em massas artesanais. Consulte BRIEFING.md e ROADMAP.md antes de implementar novas etapas e aguarde aprovação expressa antes de avançar de etapa.

## Stack e arquitetura

- Use React, Vite, TypeScript, Tailwind CSS com o plugin oficial do Vite, Motion via `motion/react`, Lucide React, ESLint e npm. Preserve o package-lock.json e evite dependências desnecessárias.
- Use `components/layout` para estrutura, `components/ui` para elementos reutilizáveis, `components/cinematic` para elementos da abertura, `sections` para compor a página e `features` para cardápio e reservas. Coloque dados, hooks, utilitários, tipos e estilos compartilhados nos diretórios correspondentes.
- Use PascalCase para componentes e tipos, camelCase para funções e variáveis, prefixo `use` para hooks e kebab-case para arquivos de mídia.
- Mantenha TypeScript estrito. Modele estados e dados explicitamente, trate valores ausentes e evite `any`, coerções e supressões de erros.

## Identidade visual

Use vermelho italiano #912E30, creme artesanal #F4E5CB, verde oliva #53603C, marrom madeira #79513A e café profundo #30231D. Preserve o caráter de cantina tradicional, familiar e sofisticada, com materiais naturais, luz quente e composição editorial. Cormorant Garamond e DM Sans compõem a proposta tipográfica implementada na Etapa 02. Consulte DESIGN_SYSTEM.md antes de alterar a identidade. Use tokens semânticos no CSS e no Tailwind, reutilize os componentes existentes e aplique xadrez, textura e ornamentos com parcimônia. Preserve proporções e contraste dos logotipos. A proposta visual exige aprovação da desenvolvedora.

## Qualidade

- Projete mobile-first e valide a leitura em telas estreitas e amplas.
- Use HTML semântico, hierarquia de títulos, foco visível, contraste adequado, navegação por teclado e textos alternativos quando pertinentes.
- Preserve a rolagem nativa. Na abertura, use valores Motion para opacidade e transformações, reserve espaço para a mídia e priorize a primeira foto. Respeite `prefers-reduced-motion` em CSS e Motion e mantenha a sequência estática, seus textos e destinos navegáveis. Consulte CINEMATIC.md e MOTION.md. Use as curvas e os tempos compartilhados e reserve progressão por rolagem à abertura cinematográfica.
- Otimize tamanho e dimensões das imagens, reserve espaço para evitar deslocamentos e carregue sob demanda recursos fora da primeira dobra. Meça o impacto de mídia e animações em dispositivos móveis.
- Consulte ASSETS.md para direção fotográfica, proveniência e inventário. Use AssetImage e caminhos relativos à base do Vite. Marque fotografias como disponíveis somente após confirmar o arquivo local e registrar a origem e a licença.
- Execute lint, verificação de tipos e build antes de entregar.

## Limites do projeto

Identifique a experiência como demonstrativa. São proibidos transações e reservas reais, uso de dados pessoais reais e invenção de depoimentos ou resultados comerciais. Commits, pushes e publicações exigem autorização expressa.
