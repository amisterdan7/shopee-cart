# Shopee Cart (exercício)

## Objetivo

- Projeto didático que implementa um carrinho de compras simples inspirado na Shopee. O carrinho armazena itens e calcula subtotais e total automaticamente.

## Estrutura do projeto

- `src/index.js` — exemplo de uso / runner
- `src/services/item.js` — fábrica de itens (`createItem`)
- `src/services/cart.js` — funções do carrinho (`addItem`, `deleteItem`, `removeItem`, `calculateTotal`, `displayCart`)

## Pré-requisitos

- Node.js (versão 14+ recomendada)

## Instalação

Este projeto não tem dependências externas. Para executar, basta ter o Node.js instalado.

## Como executar

No terminal, a partir da raiz do projeto, rode:

```bash
node src/index.js
```

Isto vai executar o exemplo em `src/index.js`, que cria itens, adiciona ao carrinho, reduz quantidades e calcula o total.

## Exemplo de uso (o que `src/index.js` faz)

- Cria dois itens com `createItem(name, price, quantity)`
- Adiciona os itens ao carrinho com `addItem`
- Chama `removeItem` para diminuir a quantidade ou remover um item
- Exibe o carrinho com `displayCart`
- Calcula o total com `calculateTotal`

## API rápida (`src/services/cart.js`)

- `addItem(userCart, item)` — adiciona um item ao array `userCart`.
- `deleteItem(userCart, name)` — remove a entrada cujo `item.name === name` (remove apenas a primeira ocorrência).
- `removeItem(userCart, item)` — diminui `quantity` do item; se chegar a 0, remove do carrinho.
- `displayCart(userCart)` — imprime os itens e subtotais.
- `calculateTotal(userCart)` — imprime o total formatado.
