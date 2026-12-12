import { useState } from "react";

function ProductCard({ produto, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false);

  function handleAdicionar() {
    onAdicionar(produto);
    setAdicionado(true);

    setTimeout(() => {
      setAdicionado(false);
    }, 1200);
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition">
      <div className="bg-slate-100 rounded-lg h-36 flex items-center justify-center text-6xl mb-4">
        {produto.icone}
      </div>

      <h3 className="font-semibold text-lg text-slate-800">{produto.nome}</h3>

      <p className="text-slate-500 text-sm mt-1 mb-4">{produto.descricao}</p>

      <div className="flex items-center justify-between gap-2">
        <span className="text-xl font-bold text-blue-600">
          {produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </span>

        <button
          onClick={handleAdicionar}
          className={`px-4 py-2 rounded-lg text-sm font-medium text-white transition ${
            adicionado ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {adicionado ? "Adicionado ✓" : "Adicionar +"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
