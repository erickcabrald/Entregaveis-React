
# ShopStore - Carrinho de Compras

## Sobre o projeto

Aplicação desenvolvida como atividade prática da disciplina de Desenvolvimento em React, com o objetivo de trabalhar gerenciamento de estado, eventos e imutabilidade utilizando React e Tailwind CSS.

O projeto simula uma pequena loja virtual, permitindo adicionar produtos ao carrinho, alterar quantidades, remover itens e finalizar uma compra.

## Tecnologias utilizadas

- React
- JavaScript (JSX)
- Vite
- Tailwind CSS

## Funcionalidades

- Listagem de produtos.
- Adicionar produtos ao carrinho.
- Remover produtos do carrinho.
- Aumentar e diminuir quantidades.
- Cálculo automático do valor total.
- Feedback visual ao adicionar produtos.
- Checkout com validação do nome.
- Contador interativo utilizando useState.

## Conceitos aplicados

- useState para gerenciamento de estado.
- Eventos onClick e onSubmit.
- Spread operator.
- Método map() para renderização de listas.
- Método filter() para remoção de produtos.
- Método reduce() para cálculo dos valores.
- Validação de formulários.
- Renderização condicional.

## Reflexão

### Por que não devemos mutar o estado diretamente e qual a importância do spread operator no React?

Não devemos modificar o estado diretamente porque o React precisa identificar quando os dados são alterados para atualizar a interface. Quando modificamos um array ou objeto diretamente, sua referência permanece a mesma, podendo impedir que o React identifique corretamente a mudança.

O spread operator permite criar uma nova cópia do array ou objeto, preservando os dados anteriores e adicionando ou modificando apenas as informações necessárias.

Por exemplo, ao utilizar [...carrinho, item], criamos um novo array contendo os itens anteriores e o novo produto. Dessa forma, o React consegue identificar a alteração e atualizar a interface corretamente.

## Autor

Erick Cabral
