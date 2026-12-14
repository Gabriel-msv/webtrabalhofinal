# Revisão final — CINEMAR

**Data:** 14/12/2026  
**Responsável:** Mário Gabriel  
**Situação:** revisão documental e estática concluída; validação final no navegador depende de conferência manual.

## 1. Estrutura conferida

- `index.html`: estrutura da página, catálogo demonstrativo, seleção de filme e horário, mapa, resumo e apresentação do projeto.
- `style.css`: identidade visual simples, layout responsivo e organização Flexbox do mapa.
- `script.js`: geração dos 72 assentos, seleção, desmarcação, bloqueio de ocupados, resumo e confirmação simulada.
- `docs/DRI.md`: requisitos funcionais e técnicos.
- `docs/wireframe.svg`: representação estrutural alinhada à interface atual.
- `docs/planejamento-js.md`: planejamento atualizado para corresponder às funções e aos elementos realmente implementados.
- `docs/relatorio-testes.md`: registro dos casos de teste informados como aprovados pelo responsável.

## 2. Conferências realizadas nesta revisão

- [x] A estrutura do repositório contém os arquivos principais e os documentos previstos.
- [x] O mapa é definido para seis fileiras, com doze assentos por fileira (72 no total).
- [x] Os identificadores gerados seguem o padrão A1 até F12.
- [x] O código diferencia assentos disponíveis, selecionados e ocupados.
- [x] A seleção atual é limpa ao trocar filme ou sessão.
- [x] A confirmação simulada atualiza os assentos ocupados durante a execução.
- [x] README, DRI, planejamento JavaScript, relatório e wireframe foram revisados para reduzir divergências entre documentação e implementação.
- [x] A execução mais recente do GitHub Pages, referente à versão anterior à revisão documental, terminou com sucesso.

## 3. Limitações conhecidas e decisões de escopo

- Os filmes, sinopses, horários e lugares inicialmente ocupados são dados demonstrativos. Devem ser substituídos caso a escola forneça informações oficiais.
- A confirmação não cria uma reserva real. Os lugares confirmados permanecem ocupados somente enquanto a página estiver aberta.
- Ao recarregar a página, os dados retornam ao estado inicial.
- Não há banco de dados, autenticação, pagamento ou integração com sistema escolar, conforme o escopo definido.
- Esta revisão de código e documentação não substitui um teste manual no navegador. Não foram criadas evidências fictícias nem registrados navegador, sistema operacional ou resolução que não tenham sido informados.

## 4. Conferência manual antes da entrega

1. Abrir a versão publicada e confirmar que ela carrega sem erros visíveis.
2. Conferir se as seis fileiras e os doze assentos aparecem corretamente.
3. Selecionar e desmarcar um lugar disponível.
4. Conferir que um lugar ocupado não pode ser selecionado.
5. Selecionar mais de um lugar e verificar o resumo.
6. Confirmar a retirada simulada e verificar a mudança para ocupado.
7. Trocar filme e horário e verificar se a seleção anterior é limpa.
8. Abrir a página em uma tela estreita para conferir a adaptação do layout.
9. Confirmar se os títulos, sinopses e horários demonstrativos são aceitáveis para a apresentação.

## 5. Resultado

A revisão documental e estática foi concluída. O projeto está organizado para a entrega acadêmica. A última etapa necessária é a conferência visual e funcional no navegador, especialmente da versão publicada e do comportamento em tela pequena.
