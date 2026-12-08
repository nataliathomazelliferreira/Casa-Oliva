# Simulação de reservas da Casa Oliva

A seção `#reservas` demonstra um fluxo de reserva de mesa. O cabeçalho, o rodapé e o cardápio levam à seção. A ação **Simular uma reserva** leva ao início do fluxo na mesma página.

## Arquitetura e estado

- `ReservationCTA` compõe a apresentação editorial e a foto de mesa posta junto ao fluxo.
- `ReservationFlow` mantém etapa, rascunho, relógio e validação em estado React local. O rascunho guarda uma data civil local, quantidade de convidados e horário selecionado.
- `ReservationCalendar` apresenta o mês e controla o foco entre os dias. `ReservationSummary` reaproveita a mesma apresentação na revisão e na confirmação.
- `reservationRules.ts` centraliza o limite de dias, a quantidade de convidados, os períodos e a lógica de disponibilidade demonstrativa.

## Regras e fluxo

1. Selecione uma data entre hoje e 60 dias à frente, inclusive, e de 1 a 6 pessoas. O valor inicial é 2.
2. Selecione um horário de almoço ou jantar. A disponibilidade fictícia usa uma regra determinística baseada na data, no horário e nos convidados. Horários que já passaram no dia corrente ficam bloqueados. O relógio é atualizado em foco, a cada 15 segundos e nas ações que validam dados.
3. Revise a data formatada em pt-BR, o horário e a quantidade de pessoas. A confirmação revalida todos os dados e troca a etapa por um resultado visual.
4. A confirmação permite retornar ao cardápio ou reiniciar o fluxo. Voltar para editar preserva os dados válidos. Alterar data ou convidados só limpa o horário se ele se tornar indisponível.

## Teclado, movimento e layout

Os botões de mês delimitam o intervalo permitido. No calendário, Tab entra ou sai do conjunto de dias. As setas avançam por dia ou semana, Home e End vão aos limites da semana e Espaço ou Enter selecionam. O dia de hoje e a seleção têm marcações semânticas próprias. Os títulos recebem foco nas mudanças de etapa. Erros usam uma região de alerta e a conclusão tem uma mensagem de status.

O fluxo usa transições breves de opacidade e posição. Movimento reduzido desativa o deslocamento e as transições. Em telas estreitas, fotografia e interface ficam empilhadas. A partir de 44 rem, a apresentação usa duas colunas.

## Manutenção e limites

Para alterar horários, edite os períodos em `src/features/reservations/reservationRules.ts` no formato HH:MM de 24 horas. A tipagem acompanha a lista. Revise os estados de disponibilidade e os cortes de horário no dia atual ao mudar a configuração. Datas são calculadas no horário local do navegador.

Nenhuma reserva real é efetuada. A simulação fica em memória até recarregar a página e não coleta dados pessoais, persiste registros ou envia solicitações a um servidor.
