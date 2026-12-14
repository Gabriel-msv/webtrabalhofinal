# DRI — Documento de Requisitos e Informações

## 1. Identificação do projeto

| Campo | Informação |
|---|---|
| Nome do projeto | CINEMAR |
| Instituição | Instituto Federal do Ceará (IFCE) |
| Tipo de aplicação | Aplicação web |
| Data de criação | 06/12/2026 |
| Última atualização | 14/12/2026 |
| Desenvolvedor | Mário Gabriel |
| Responsável | Desenvolvimento completo do projeto |
| Tecnologias | HTML5, CSS3 e JavaScript |

## 2. Descrição do projeto

O CINEMAR é uma aplicação web desenvolvida para simular a retirada gratuita de ingressos para exibições de filmes produzidos pelos próprios alunos do Instituto Federal do Ceará (IFCE). A plataforma tem como proposta reunir essas produções audiovisuais em um ambiente digital, permitindo que o público conheça os filmes disponíveis e consulte suas informações.

A aplicação conta com um sistema interativo de seleção de assentos, identificação de lugares ocupados e disponíveis e confirmação simulada da retirada de ingressos gratuitos. O sistema será destinado a uma única instituição e utilizará uma sala com capacidade para 72 pessoas.

## 3. Requisitos funcionais

### RF01 — Mapa de assentos
O sistema deverá apresentar um mapa visual dos assentos da sala de cinema, com cada lugar identificado individualmente.

### RF02 — Seleção de assentos
O usuário deverá conseguir selecionar e desmarcar assentos disponíveis por meio de cliques.

### RF03 — Bloqueio de assentos ocupados
O sistema deverá impedir que o usuário selecione assentos que já estejam ocupados.

### RF04 — Catálogo de filmes
O sistema deverá apresentar os filmes produzidos pelos alunos da instituição.

### RF05 — Informações dos filmes
O sistema deverá permitir que o usuário consulte as informações dos filmes disponíveis.

### RF06 — Consulta de sessões
O sistema deverá apresentar as sessões disponíveis para os filmes cadastrados.

### RF07 — Resumo da seleção
O sistema deverá apresentar um resumo dos assentos selecionados pelo usuário antes da confirmação.

### RF08 — Confirmação de ingresso
O sistema deverá permitir a confirmação simulada da retirada dos ingressos selecionados, atualizando o estado dos assentos.

## 4. Requisitos técnicos

### RT01 — Estrutura HTML
A aplicação deverá utilizar HTML5 semântico para organizar os elementos e estruturar o conteúdo da página.

### RT02 — Estilização CSS
A interface deverá utilizar CSS3 para estilização e Flexbox para a organização visual do mapa de assentos.

### RT03 — Interatividade JavaScript
O JavaScript deverá controlar a seleção de assentos, a identificação de lugares ocupados, a atualização das informações e a confirmação simulada dos ingressos.

## 5. Decisões iniciais do projeto

### 5.1. Organização da sala

O CINEMAR contará com uma única sala de cinema, organizada da seguinte maneira:

- 6 fileiras;
- 12 assentos por fileira;
- 72 assentos no total.

### 5.2. Identificação dos assentos

Cada assento será identificado por uma letra correspondente à fileira e um número correspondente à posição.

Exemplos:
- A1, A2, A3 até A12;
- B1, B2, B3 até B12;
- C1 até C12;
- D1 até D12;
- E1 até E12;
- F1 até F12.

### 5.3. Estados dos assentos

Os assentos poderão apresentar três estados:

- **Disponível:** lugar livre para seleção.
- **Selecionado:** lugar escolhido pelo usuário.
- **Ocupado:** lugar já reservado, sem possibilidade de nova seleção.

### 5.4. Ingressos

Todos os ingressos serão gratuitos. O sistema não realizará cobranças ou pagamentos, limitando-se à simulação da retirada e confirmação dos ingressos.

### 5.5. Ambiente de execução

A aplicação será executada diretamente no navegador, sem necessidade de servidor próprio, banco de dados ou sistema de autenticação.

## 6. Histórico de alterações

| Data | Alteração |
|---|---|
| 06/12/2026 | Criação inicial do documento. |
| 06/12/2026 | Definição do nome CINEMAR e da instituição IFCE. |
| 06/12/2026 | Definição de uma sala com 6 fileiras e 12 assentos por fileira. |
| 06/12/2026 | Definição de ingressos gratuitos. |
| 14/12/2026 | Atualização do documento para refletir a implementação e o escopo de simulação. |
