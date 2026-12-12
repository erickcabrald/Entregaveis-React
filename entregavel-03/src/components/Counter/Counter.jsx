import { useState } from "react";

function Counter() {
  const [contador, setContador] = useState(0);

  return (
    <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 mb-3">
        Contador com useState
      </h2>

      <p className="text-slate-500 text-sm mb-5">
        Experimente alterar o valor e observe a atualização da interface.
      </p>

      <div className="flex items-center gap-5">
        <button
          onClick={() => setContador(contador - 1)}
          className="w-10 h-10 bg-slate-200 hover:bg-slate-300 rounded-lg font-bold"
        >
          -
        </button>

        <span className="text-3xl font-bold text-blue-600">{contador}</span>

        <button
          onClick={() => setContador(contador + 1)}
          className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold"
        >
          +
        </button>

        <button
          onClick={() => setContador(0)}
          className="text-sm text-red-500 hover:text-red-700"
        >
          Zerar
        </button>
      </div>
    </section>
  );
}

export default Counter;
