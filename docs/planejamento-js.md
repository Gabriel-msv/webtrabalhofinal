# Planejamento JavaScript — CINEMAR

## 1. Objetivo

O JavaScript controla a interatividade do CINEMAR: geração do mapa de assentos, seleção e desmarcação, bloqueio de lugares ocupados, atualização do resumo e confirmação simulada da retirada gratuita de ingressos.

## 2. Elementos da página manipulados pelo JavaScript

| Elemento | Identificador | Finalidade |
|---|---|---|
| Mapa de assentos | `#seat-grid` | Receber as seis fileiras e os 72 botões de assento |
| Seleção de filme | `#movie-select` | Definir o filme da sessão |
| Seleção de horário | `#session-select` | Definir a sessão |
| Resumo de lugares | `#selected-seats` | Mostrar os assentos escolhidos |
| Quantidade | `#ticket-count` | Mostrar o total de ingressos |
| Botão de confirmação | `#confirm-button` | Confirmar a retirada simulada |
| Mensagem | `#booking-message` | Informar o resultado da ação |

## 3. Dados e organização dos assentos

As fileiras são definidas pelas letras A até F e cada uma recebe doze assentos, totalizando 72 lugares. A função `renderSeats()` cria os elementos HTML de forma dinâmica: cada assento é um botão identificado pela combinação da letra da fileira com seu número (por exemplo, A1 ou F12).

Os assentos ocupados de demonstração ficam organizados no objeto `occupiedSeatsBySession`, separados por filme e horário. A seleção atual é armazenada em um `Set` chamado `selectedSeats`, evitando duplicidade de identificadores.

Os estados visuais são:
- **Disponível:** pode ser selecionado.
- **Selecionado:** foi escolhido pelo usuário.
- **Ocupado:** não pode ser selecionado.

A ocupação e a seleção são mantidas apenas em memória durante a execução da página. Não há banco de dados nem persistência após recarregar.

## 4. Funções implementadas

| Função | Responsabilidade |
|---|---|
| `getOccupiedSeats(movieId, sessionId)` | Retornar os assentos ocupados para a combinação de filme e sessão |
| `renderSeats()` | Criar as seis fileiras, os 72 botões e aplicar seus estados |
| `toggleSeat(seatId)` | Selecionar ou desmarcar um assento disponível |
| `updateSummary()` | Atualizar a lista de assentos, a quantidade e o estado do botão |
| `confirmBooking()` | Confirmar a retirada simulada, marcar os lugares como ocupados e limpar a seleção |
| `changeSession()` | Limpar a seleção e redesenhar o mapa após a troca de filme ou horário |

## 5. Eventos

- **Clique em um assento disponível:** alterna entre selecionado e disponível.
- **Alteração do filme ou da sessão:** limpa a seleção atual, apaga a mensagem anterior e monta novamente o mapa.
- **Clique em “Confirmar retirada”:** verifica se existe seleção, atualiza a lista de ocupados da sessão e mostra uma mensagem de confirmação.
- **Clique em “Ver sessões” em um cartão:** seleciona o filme correspondente e leva o usuário até a área de ingressos.

## 6. Regras de funcionamento

1. O usuário pode selecionar mais de um assento.
2. Um assento ocupado é renderizado como botão desabilitado.
3. Clicar novamente em um assento selecionado deverá desmarcá-lo.
4. A confirmação só poderá ocorrer quando houver pelo menos um assento selecionado.
5. Os ingressos são gratuitos; não há cálculo de pagamento.
6. Após a confirmação, os assentos escolhidos passam a ficar ocupados durante a sessão atual.
7. Ao trocar de filme ou horário, a seleção anterior é limpa.
8. Como o projeto é uma simulação executada no navegador, os estados não são salvos em banco de dados ou armazenamento permanente.

## 7. Testes previstos

- Verificar se o mapa apresenta 72 assentos, organizados em seis fileiras de doze.
- Selecionar um assento disponível e conferir sua mudança visual.
- Clicar novamente no assento e conferir a desmarcação.
- Verificar se um assento ocupado está desabilitado.
- Selecionar vários assentos e conferir o resumo e a quantidade.
- Confirmar a retirada e verificar se os lugares passam ao estado ocupado.
- Trocar filme ou sessão e conferir se a seleção anterior é limpa.
- Verificar a navegação dos botões “Ver sessões” dos cartões de filmes.

## 8. Arquivo responsável

A implementação está no arquivo `script.js`, carregado pelo `index.html` com o atributo `defer`.
