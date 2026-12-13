# Entregável 06 - Consumo de API com React

## Sobre o projeto

Este projeto foi desenvolvido como atividade prática da disciplina de React, com o objetivo de aprender a consumir APIs públicas utilizando JavaScript e React.

A aplicação consiste em uma Pokédex que permite pesquisar Pokémon pelo nome ou ID e visualizar suas principais informações.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- PokéAPI
- Fetch API

## Funcionalidades

- Consulta de dados através de uma API pública.
- Busca de Pokémon pelo nome ou ID.
- Carregamento inicial de um Pokémon.
- Exibição de nome, imagem, número, tipos, altura, peso e habilidades.
- Estado de carregamento (Loading).
- Tratamento de erros de conexão (Error).
- Exibição dos resultados (Success).
- Tratamento de Pokémon não encontrado (404).
- Botão para limpar a busca.

## Reflexão

**Por que o useEffect é o local ideal para chamadas de API? Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?**

O useEffect é utilizado para executar efeitos colaterais em componentes React, como buscar informações em uma API. Ele permite realizar uma chamada quando o componente é carregado ou quando alguma dependência é alterada, sem precisar executar essa operação diretamente durante a renderização.

O try/catch permite tratar erros que acontecem durante uma operação assíncrona, evitando que a aplicação pare de funcionar quando uma requisição falha.

Já o response.ok verifica se a resposta HTTP foi bem-sucedida. Isso é importante porque o fetch não considera respostas como 404 ou 500 como erros automaticamente. Por isso, precisamos verificar essa propriedade e tratar essas situações manualmente.

## API utilizada

[PokéAPI - Documentação oficial](https://pokeapi.co/)

## Repositório

[GitHub - Entregáveis React](https://github.com/erickcabrald/Entregaveis-React)