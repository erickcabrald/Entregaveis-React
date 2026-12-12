import { useState } from "react";

import Header from "./components/Header/Header.jsx";
import ProductCard from "./components/ProductCard/ProductCard.jsx";
import Cart from "./components/Cart/Cart.jsx";
import Checkout from "./components/Checkout/Checkout.jsx";
import Counter from "./components/Counter/Counter.jsx";

function App() {
  const produtos = [
    {
      id: 1,
      nome: "Fone Bluetooth",
      descricao: "Fone sem fio com ótima qualidade de som.",
      preco: 149.9,
      imagem: "🎧",
    },
    {
      id: 2,
      nome: "Smartwatch",
      descricao: "Relógio inteligente para acompanhar sua rotina.",
      preco: 299.9,
      imagem: "⌚",
    },
    {
      id: 3,
      nome: "Teclado Mecânico",
      descricao: "Teclado mecânico para jogos e produtividade.",
      preco: 249.9,
      imagem: "⌨️",
    },
    {
      id: 4,
      nome: "Mouse Gamer",
      descricao: "Mouse com precisão e design ergonômico.",
      preco: 119.9,
      imagem: "🖱️",
    },
    {
      id: 5,
      nome: "Headset Gamer",
      descricao: "Headset confortável com microfone integrado.",
      preco: 189.9,
      imagem: "🎮",
    },
    {
      id: 6,
      nome: "Caixa de Som",
      descricao: "Caixa de som portátil com áudio potente.",
      preco: 99.9,
      imagem: "🔊",
    },
  ];

  const [carrinho, setCarrinho] = useState([]);

  function adicionarAoCarrinho(produto) {
    setCarrinho((atual) => {
      const existe = atual.find((item) => item.id === produto.id);

      if (existe) {
        return atual.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        );
      }

      return [...atual, { ...produto, quantidade: 1 }];
    });
  }

  function removerDoCarrinho(id) {
    setCarrinho((atual) => atual.filter((item) => item.id !== id));
  }

  function alterarQuantidade(id, quantidade) {
    setCarrinho((atual) =>
      atual
        .map((item) => (item.id === id ? { ...item, quantidade } : item))
        .filter((item) => item.quantidade > 0),
    );
  }

  const total = carrinho.reduce(
    (soma, item) => soma + item.preco * item.quantidade,
    0,
  );

  const quantidadeItens = carrinho.reduce(
    (soma, item) => soma + item.quantidade,
    0,
  );

  return (
    <div className="min-h-screen bg-slate-100">
      <Header quantidade={quantidadeItens} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <section className="mb-10">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Nossos produtos
          </h1>

          <p className="text-slate-500">
            Confira nossos produtos e adicione seus favoritos ao carrinho.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {produtos.map((produto) => (
              <ProductCard
                key={produto.id}
                produto={produto}
                onAdicionar={adicionarAoCarrinho}
              />
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Cart
            itens={carrinho}
            onRemover={removerDoCarrinho}
            onAlterarQuantidade={alterarQuantidade}
            total={total}
          />

          <Checkout total={total} />
        </section>

        <section className="mt-10">
          <Counter />
        </section>
      </main>

      <footer className="text-center text-slate-500 text-sm py-6">
        ShopStore - Projeto desenvolvido para a disciplina de React.
      </footer>
    </div>
  );
}

export default App;
