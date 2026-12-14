# Relatório de Testes — CINEMAR

## 1. Objetivo

Este relatório registra a verificação das funcionalidades principais do CINEMAR, aplicação acadêmica que simula a retirada gratuita de ingressos para filmes escolares. Os testes têm como objetivo verificar se a interface e as interações atendem aos requisitos definidos no DRI.

## 2. Escopo

Foram considerados os seguintes comportamentos:

- Exibição do mapa com 6 fileiras e 12 assentos por fileira (72 lugares).
- Identificação dos assentos de A1 a F12.
- Seleção e desmarcação de assentos disponíveis.
- Impedimento de seleção de assentos ocupados.
- Atualização do resumo e da quantidade de ingressos.
- Confirmação simulada e atualização do estado dos assentos.
- Atualização do mapa ao trocar filme ou sessão.

## 3. Ambiente

A aplicação é executada diretamente em um navegador, a partir dos arquivos HTML, CSS e JavaScript. Não depende de servidor próprio, autenticação ou banco de dados.

> O navegador, a versão, o sistema operacional e a resolução utilizados não foram registrados nesta versão do relatório.

## 4. Casos de teste e resultados

Os resultados abaixo foram registrados como aprovados conforme a confirmação do responsável pelo projeto de que os testes foram executados e funcionaram corretamente.

| ID | Funcionalidade | Procedimento verificado | Resultado |
|---|---|---|---|
| CT01 | Mapa de assentos | Conferir as seis fileiras, os doze lugares por fileira e a identificação individual. | Aprovado |
| CT02 | Seleção de assentos | Clicar em um assento disponível e verificar se ele passa ao estado selecionado. | Aprovado |
| CT03 | Desmarcação | Clicar novamente em um assento selecionado e verificar se ele volta a ficar disponível. | Aprovado |
| CT04 | Bloqueio de ocupados | Tentar interagir com um assento marcado como ocupado. | Aprovado |
| CT05 | Resumo da seleção | Selecionar lugares e conferir a lista e a quantidade exibidas no resumo. | Aprovado |
| CT06 | Confirmação | Confirmar uma seleção e verificar a mensagem e a atualização dos lugares para ocupado. | Aprovado |
| CT07 | Troca de filme ou sessão | Alterar o filme ou o horário e conferir a atualização do mapa e a limpeza da seleção anterior. | Aprovado |

## 5. Por que os resultados são satisfatórios?

- **Mapa de assentos:** a conferência da quantidade e da identificação permite verificar se a capacidade definida no DRI foi representada corretamente. São 6 × 12 = 72 lugares.
- **Seleção e desmarcação:** a mudança visual de estado deixa claro quais lugares o usuário escolheu e permite corrigir a escolha antes de confirmar.
- **Bloqueio de ocupados:** impedir a interação com lugares indisponíveis evita que o usuário selecione um assento que já não pode ser escolhido.
- **Resumo:** apresentar os assentos e a quantidade de ingressos antes da confirmação ajuda o usuário a revisar sua escolha.
- **Confirmação:** a atualização dos assentos para ocupado demonstra que a ação foi processada e impede uma nova seleção daquele lugar durante a execução atual.
- **Troca de filme ou sessão:** atualizar o mapa e limpar a seleção anterior evita misturar escolhas de sessões diferentes.

## 6. Conclusão

Conforme os resultados informados pelo responsável pelo projeto, todos os casos previstos nesta etapa foram aprovados. As funcionalidades verificadas atendem ao comportamento esperado para uma simulação de retirada gratuita de ingressos.

A aplicação não utiliza persistência: os assentos confirmados são mantidos apenas em memória durante a execução da página. Portanto, ao recarregar o navegador, os dados de demonstração voltam ao estado inicial. Esse comportamento é compatível com o escopo acadêmico definido para o projeto, que não prevê banco de dados.

## 7. Melhorias futuras

- Registrar os testes em diferentes navegadores e tamanhos de tela.
- Melhorar as mensagens de orientação e retorno ao usuário.
- Caso o projeto passe a exigir reservas persistentes, implementar armazenamento de dados em uma etapa futura.

---

**Projeto:** CINEMAR  
**Instituição:** IFCE — Campus Maranguape  
**Disciplina:** Desenvolvimento Web I  
**Responsável:** Mário Gabriel  
**Data da última revisão:** 14/12/2026
