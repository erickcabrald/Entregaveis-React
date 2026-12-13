# Entregável 05 - Aplicação Multi-páginas com React Router

## Sobre o projeto

Este projeto foi desenvolvido como atividade prática da disciplina de React, com o objetivo de aprender a criar aplicações de múltiplas páginas utilizando React Router.

A aplicação consiste em um pequeno catálogo de produtos tecnológicos, permitindo navegar entre diferentes páginas sem recarregar o navegador.

## Tecnologias utilizadas

- React
- JavaScript
- React Router DOM
- Tailwind CSS
- Vite

## Funcionalidades

- Página inicial (Home).
- Listagem de produtos.
- Página de detalhes de cada produto.
- Navegação entre páginas utilizando NavLink.
- Identificação da página ativa na Navbar.
- Layout compartilhado utilizando Outlet.
- Rotas dinâmicas utilizando parâmetros na URL.
- Captura do ID do produto utilizando useParams.
- Layout responsivo com Tailwind CSS.

## Estrutura de navegação

| Rota | Página |
|---|---|
| `/` | Home |
| `/listagem` | Listagem de produtos |
| `/item/:id` | Detalhes do produto |

## Reflexão

**Qual a diferença entre o roteamento tradicional do HTML e o roteamento de uma SPA com React Router?**

No roteamento tradicional do HTML, cada página geralmente possui seu próprio arquivo `.html`. Quando o usuário navega entre elas, o navegador precisa fazer uma nova requisição ao servidor e recarregar a página.

Já em uma SPA (Single Page Application) com React Router, a navegação acontece sem precisar recarregar todo o navegador. O React atualiza apenas o conteúdo necessário, proporcionando uma experiência mais rápida e fluida para o usuário.

Além disso, o React Router permite trabalhar com rotas dinâmicas, como `/item/:id`, facilitando a criação de páginas que exibem informações diferentes de acordo com os parâmetros da URL.

## Repositório

[GitHub - Entregáveis React](https://github.com/erickcabrald/Entregaveis-React)