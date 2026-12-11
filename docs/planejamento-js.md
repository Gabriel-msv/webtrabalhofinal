# Planejamento JavaScript — CINEMAR

## 1. Objetivo

O JavaScript será responsável pela interatividade da aplicação CINEMAR, principalmente pela montagem do mapa de assentos, seleção e desmarcação de lugares, bloqueio de assentos ocupados e confirmação simulada da retirada de ingressos gratuitos.

## 2. Elementos da página manipulados pelo JavaScript

| Elemento | Identificador | Finalidade |
|---|---|---|
| Mapa de assentos | `#seat-grid` | Exibir as 72 cadeiras |
| Seleção de filme | `#movie-select` | Definir o filme da sessão |
| Seleção de horário | `#session-select` | Definir a sessão |
| Resumo de lugares | `#selected-seats` | Mostrar os assentos escolhidos |
| Quantidade | `#ticket-count` | Mostrar o total de ingressos |
| Botão de confirmação | `#confirm-button` | Confirmar a retirada simulada |
| Mensagem | `#booking-message` | Informar o resultado da ação |

## 3. Dados e organização dos assentos

A sala terá seis fileiras (A até F), com doze assentos em cada uma, totalizando 72 lugares. Cada assento será representado por um objeto com identificação e estado.

Os estados utilizados serão:
- **Disponível:** pode ser selecionado.
- **Selecionado:** foi escolhido pelo usuário.
- **Ocupado:** não pode ser selecionado.

Alguns assentos serão marcados inicialmente como ocupados apenas para demonstrar o funcionamento da interface. A ocupação é mantida em memória durante a execução da página; não há banco de dados nem persistência após recarregar.

## 4. Funções previstas

| Função | Responsabilidade |
|---|---|
| `renderSeats()` | Criar e exibir as seis fileiras e seus assentos |
| `toggleSeat(seatId)` | Selecionar ou desmarcar um assento disponível |
| `updateSummary()` | Atualizar assentos escolhidos, quantidade e botão |
| `confirmBooking()` | Confirmar a retirada simulada e marcar os lugares como ocupados |
| `getOccupiedSeats(movieId, sessionId)` | Retornar os assentos ocupados para a combinação de filme e sessão |

## 5. Eventos

- **Clique em um assento:** alterna entre selecionado e disponível; assentos ocupados permanecem bloqueados.
- **Alteração do filme ou da sessão:** limpa a seleção atual e monta novamente o mapa para a sessão escolhida.
- **Clique em “Confirmar retirada”:** verifica se há assentos selecionados, confirma a retirada simulada e atualiza o mapa e o resumo.
- **Clique em “Ver sessões” em um cartão:** seleciona o filme correspondente e leva o usuário até a área de ingressos.

## 6. Regras de funcionamento

1. O usuário pode selecionar mais de um assento.
2. Um assento ocupado nunca poderá ser selecionado.
3. Clicar novamente em um assento selecionado deverá desmarcá-lo.
4. A confirmação só poderá ocorrer quando houver pelo menos um assento selecionado.
5. Os ingressos são gratuitos; não haverá cálculo de pagamento.
6. Após a confirmação, os assentos escolhidos passam a ficar ocupados durante a sessão atual.
7. Como o projeto é uma simulação executada no navegador, os estados não serão salvos em banco de dados ou armazenamento permanente.

## 7. Testes previstos

- Verificar se o mapa apresenta 72 assentos, organizados em seis fileiras de doze.
- Selecionar um assento disponível e conferir sua mudança visual.
- Clicar novamente no assento e conferir a desmarcação.
- Tentar selecionar um assento ocupado e verificar que a ação é bloqueada.
- Selecionar vários assentos e conferir o resumo e a quantidade.
- Confirmar a retirada e verificar se os lugares passam ao estado ocupado.
- Trocar filme ou sessão e conferir se a seleção anterior é limpa.

## 8. Arquivo responsável

A implementação ficará no arquivo `script.js`, carregado pelo `index.html` com o atributo `defer`.
