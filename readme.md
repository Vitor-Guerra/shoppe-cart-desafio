# 🛒 Shopee Cart Simulator

Este é um projeto simples em Node.js que simula a lógica de um carrinho de compras, inspirado na experiência da Shopee. O sistema permite adicionar, remover, excluir e visualizar itens no carrinho, utilizando dados gerados automaticamente com a biblioteca [faker](https://www.npmjs.com/package/@faker-js/faker).

## 🚀 Funcionalidades

- **Adicionar item ao carrinho:** insere um novo item no array `userCart`
- **Remover uma unidade de um item:** diminui a quantidade ou, se for a última unidade, deleta o item
- **Excluir item do carrinho:** remove completamente o item com base no nome
- **Exibir o carrinho:** mostra todos os itens adicionados, com nome, quantidade e subtotal
- **Calcular o total:** soma todos os subtotais e exibe o valor final do carrinho

## ▶️ Como Funciona

Ao executar o script principal:

- O carrinho (`cart`) é inicializado como um array vazio
- Itens aleatórios são gerados com `faker` e adicionados ao carrinho
- O carrinho é exibido no terminal com a lista de produtos e total
- Um item é removido (reduzido em quantidade ou excluído, se quantidade for 1)
- Outro item é deletado por nome
- O carrinho é exibido novamente com o estado atualizado

## 💡 Exemplo de Saída

```
Welcome to your Shopee Cart!

Shopee Cart List:
1 - BMW X5 | 2un. | R$59.98
2 - Fiat Uno | 1un. | R$17.45
3 - Toyota Corolla | 3un. | R$74.10

Your Shopee Cart Total is: R$151.53
===================================================

Removing item Fiat Uno from your cart

Deleting item BMW X5 from your cart

Shopee Cart List:
1 - Toyota Corolla | 3un. | R$74.10

Your Shopee Cart Total is: R$74.10
===================================================
```

## 📄 Licença

Este projeto está licenciado sob a MIT License.

---

Feito com `Node.js` por Vítor Guerra Bueno
