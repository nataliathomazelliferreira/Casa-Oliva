# Cardápio digital da Casa Oliva

A seção `#cardapio` reúne seis massas, com fotografia, descrição, preço e ficha de ingredientes. O cabeçalho, o rodapé, a abertura cinematográfica e o botão dos destaques apontam para essa seção. O encerramento conduz a `#reservas`.

## Arquitetura e dados

- `MenuExperience` conecta `FeaturedMenu`, `MenuSection` e um único `DishDetails`.
- `DishCard` atende aos destaques e à grade completa, com variação de categoria.
- `src/data/menu.ts` reúne identificador, nome, categoria, preço numérico, descrição, ingredientes e metadados da foto. `formatMenuPrice` usa Intl.NumberFormat com pt-BR e BRL.
- As imagens usam AssetImage, dimensões intrínsecas, URLs relativas à base Vite e carregamento sob demanda na grade.

## Filtros e detalhes

Os botões filtram a lista local por Todas as massas (6), Massas longas (4) e Massas recheadas (2). O estado visual e `aria-pressed` identificam a opção selecionada, e a região de status anuncia a contagem. O foco fica no controle acionado.

A ficha usa `dialog.showModal()` para isolar o conteúdo de fundo. O botão Fechar detalhes recebe o foco inicial. Escape ou o botão fecham a ficha e devolvem o foco ao acionador. O documento mantém a posição de rolagem, enquanto a ficha tem rolagem interna em telas baixas.

A grade passa de uma para duas e três colunas de acordo com a largura disponível. Motion interpola posição e opacidade dos pratos. CSS controla a aproximação de fotos e a transição do diálogo. Movimento reduzido remove os deslocamentos e as transições.

## Manutenção

Edite `src/data/menu.ts` para adicionar, remover ou atualizar pratos. Use um identificador único, uma categoria suportada e um preço numérico. Para novas imagens, confira o arquivo local, a proporção, as dimensões, o texto alternativo e registre proveniência no inventário. Ajuste a seleção de destaques em `FeaturedMenu` se necessário e revise categorias, contagens, detalhes e preços.

Pratos, preços e ingredientes são ilustrativos. O link de reserva abre a seção da simulação demonstrativa, documentada em [RESERVATIONS.md](RESERVATIONS.md).
