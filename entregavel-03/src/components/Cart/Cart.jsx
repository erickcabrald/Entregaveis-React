function Cart({ itens, onRemover, onAlterarQuantidade, total }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 mb-5">🛒 Meu Carrinho</h2>

      {itens.length === 0 ? (
        <p className="text-slate-500 text-center py-8">
          Seu carrinho está vazio.
        </p>
      ) : (
        <div className="space-y-4">
          {itens.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{item.icone}</span>

                <div>
                  <h3 className="font-medium text-slate-800">{item.nome}</h3>

                  <p className="text-sm text-slate-500">
                    {item.preco.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onAlterarQuantidade(item.id, -1)}
                  className="w-7 h-7 bg-slate-100 rounded hover:bg-slate-200"
                  aria-label={`Diminuir quantidade de ${item.nome}`}
                >
                  -
                </button>

                <span className="font-medium">{item.quantidade}</span>

                <button
                  onClick={() => onAlterarQuantidade(item.id, 1)}
                  className="w-7 h-7 bg-slate-100 rounded hover:bg-slate-200"
                  aria-label={`Aumentar quantidade de ${item.nome}`}
                >
                  +
                </button>

                <button
                  onClick={() => onRemover(item.id)}
                  className="text-red-500 hover:text-red-700 ml-2 text-sm"
                >
                  Remover
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center pt-3">
            <span className="text-slate-600 font-medium">Total:</span>

            <span className="text-2xl font-bold text-blue-600">
              {total.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart;
