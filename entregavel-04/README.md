
# Entregável 04 - Gerenciador de Tarefas

Projeto desenvolvido para a disciplina de Desenvolvimento em React.

## Sobre o projeto

O projeto consiste em um gerenciador de tarefas desenvolvido com React. É possível adicionar, concluir e remover tarefas, além de acompanhar a quantidade de atividades pendentes e concluídas.

## Tecnologias utilizadas

- React
- JavaScript
- CSS
- Vite

## Funcionalidades

- Adicionar tarefas.
- Concluir e desfazer tarefas.
- Remover tarefas.
- Contabilizar tarefas pendentes e concluídas.
- Atualizar o título da aba do navegador.
- Contar o tempo de permanência na página.

## Conceitos praticados

- useState
- useEffect
- Props
- Lifting State Up
- Renderização de listas com map()
- Atualização de arrays com map(), filter() e spread operator.
- Cleanup de efeitos colaterais com clearInterval().

## Reflexão

### 1. O que acontece se omitirmos o array de dependências do useEffect?

Quando omitimos o array de dependências, o useEffect é executado depois de cada renderização do componente.

Isso pode causar problemas de desempenho e até loops infinitos, dependendo do que estiver sendo executado dentro do efeito.

Quando utilizamos um array vazio ([]), o efeito é executado na montagem do componente e sua limpeza acontece quando ele é desmontado.

Quando informamos dependências, o efeito é executado novamente quando alguma delas muda.

### 2. Como funciona o fluxo de dados no lifting state up?

O lifting state up consiste em elevar o estado de um componente filho para um componente pai, permitindo que outros componentes filhos compartilhem os mesmos dados.

No projeto, o componente App controla a lista de tarefas e envia os dados para o componente Lista através de props.

Já o componente Formulario recebe uma função do componente App para solicitar a adição de uma nova tarefa.

Dessa forma, os dados fluem do componente pai para os filhos através de props, enquanto os eventos e solicitações dos filhos são enviados ao pai através de funções.

## Autor

Desenvolvido como atividade acadêmica.
