# CINEMAR

### Sistema Web de Seleção e Retirada Simulada de Ingressos

## Sobre o projeto

O **CINEMAR** é uma aplicação web acadêmica que simula a retirada gratuita de ingressos para sessões de filmes produzidos por estudantes do IFCE — Campus Maranguape.

A aplicação apresenta filmes demonstrativos, horários de sessão e um mapa interativo de uma sala com 72 lugares. O usuário pode selecionar assentos disponíveis, consultar um resumo e confirmar a retirada simulada. Não há pagamento, autenticação, banco de dados ou reserva real.

O projeto é desenvolvido como trabalho final da disciplina **Desenvolvimento Web I**.

## Desenvolvedor

| Integrante | GitHub | Responsabilidades |
|---|---|---|
| Mário Gabriel | [Gabriel-msv](https://github.com/Gabriel-msv) | Planejamento, HTML, CSS, JavaScript, documentação, testes e integração do projeto. |

## Tecnologias utilizadas

- **HTML5** — Estrutura semântica da aplicação.
- **CSS3** — Estilização responsiva e organização visual com Flexbox.
- **JavaScript** — Catálogo demonstrativo, mapa de assentos, seleção e confirmação simulada.

## Funcionalidades

- Exibição de filmes demonstrativos produzidos por estudantes.
- Seleção de filme e sessão.
- Mapa de assentos com 6 fileiras e 12 lugares por fileira.
- Identificação individual dos assentos (A1 a F12).
- Seleção e desmarcação de assentos disponíveis.
- Bloqueio de assentos ocupados.
- Resumo da seleção e quantidade de ingressos gratuitos.
- Confirmação simulada da retirada dos ingressos.

> Os títulos, sinopses e assentos ocupados são dados demonstrativos. A ocupação é mantida apenas em memória enquanto a página está aberta.

## Estrutura do projeto

```text
CINEMAR/
├── README.md
├── index.html
├── style.css
├── script.js
└── docs/
    ├── DRI.md
    ├── wireframe.svg
    ├── planejamento-js.md
    ├── relatorio-testes.md
    └── revisao-final.md
```

## Executar localmente

1. Baixe ou clone este repositório.
2. Abra o arquivo `index.html` em um navegador.
3. Selecione um filme e uma sessão.
4. Escolha os assentos disponíveis e teste a confirmação simulada.

## Publicação

**GitHub Pages:** publicação automática pelo GitHub Actions após alterações na branch `main`.

## Informações acadêmicas

- **Instituição:** IFCE — Campus Maranguape
- **Disciplina:** Desenvolvimento Web I
- **Professor:** Thomaz Maia
- **Ano:** 2026
- **Prazo de entrega:** 15/12/2026
