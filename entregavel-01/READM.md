
# Introdução ao React

## Sobre o projeto

Projeto desenvolvido como atividade prática da disciplina de Desenvolvimento em React, com o objetivo de compreender os conceitos iniciais da biblioteca React, JSX e componentização.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- CSS

## Componentes desenvolvidos

- **Header:** apresenta o título da aplicação.
- **Footer:** apresenta as informações do rodapé.
- **Card:** recebe título e descrição por meio de props.
- **Lista:** recebe um array de strings e utiliza o método map() para renderizar os itens.

## Reflexão

### Diferença entre abordagem imperativa e declarativa

Na abordagem imperativa, utilizando JavaScript puro, o desenvolvedor precisa informar passo a passo como os elementos devem ser criados, modificados e adicionados ao DOM.

Já na abordagem declarativa, utilizada pelo React, o desenvolvedor descreve como a interface deve aparecer de acordo com os dados disponíveis. O React fica responsável por atualizar os elementos quando esses dados mudam.

### Por que o Virtual DOM otimiza a performance?

O Virtual DOM é uma representação virtual da estrutura da página. Quando ocorre uma alteração nos dados, o React compara a nova representação com a anterior e identifica quais partes precisam ser atualizadas.

Assim, evita alterações desnecessárias no DOM real, tornando as atualizações da interface mais eficientes.

## Autor

Erick Cabral
