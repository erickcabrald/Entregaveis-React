import { useState } from "react";

function Checkout({ total }) {
  const [nome, setNome] = useState("");
  const [erro, setErro] = useState(false);
  const [finalizado, setFinalizado] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (nome.trim() === "") {
      setErro(true);
      setFinalizado(false);
      return;
    }

    setErro(false);
    setFinalizado(true);
  }

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 mb-2">
        Finalizar compra
      </h2>

      <p className="text-slate-500 text-sm mb-5">
        Informe seu nome para concluir o pedido.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Nome completo
          </label>

          <input
            type="text"
            value={nome}
            onChange={(e) => {
              setNome(e.target.value);
              setErro(false);
              setFinalizado(false);
            }}
            placeholder="Digite seu nome"
            className={`w-full px-4 py-3 rounded-lg border outline-none transition ${
              erro
                ? "border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            }`}
          />

          {erro && (
            <p className="text-red-500 text-sm mt-2">
              Por favor, informe seu nome.
            </p>
          )}
        </div>

        <div className="flex justify-between text-slate-600">
          <span>Valor do pedido:</span>
          <strong className="text-slate-900">
            {total.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </strong>
        </div>

        <button
          type="submit"
          disabled={total <= 0}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition"
        >
          Finalizar pedido
        </button>

        {finalizado && (
          <div className="bg-green-100 text-green-700 p-4 rounded-lg text-sm">
            Pedido realizado com sucesso! Obrigado, {nome}.
          </div>
        )}
      </form>
    </section>
  );
}

export default Checkout;
