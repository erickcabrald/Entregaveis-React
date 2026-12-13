function SearchForm({ busca, setBusca, onBuscar, onLimpar }) {
  function handleSubmit(e) {
    e.preventDefault();
    onBuscar();
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Digite o nome ou ID do Pokémon..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-red-500"
        />

        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Buscar
        </button>

        <button
          type="button"
          onClick={onLimpar}
          className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Limpar
        </button>
      </div>
    </form>
  );
}

export default SearchForm;
