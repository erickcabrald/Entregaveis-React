function PokemonCard({ pokemon }) {
  const imagem =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-2xl p-6 max-w-md w-full mx-auto text-center shadow-xl">
      <span className="text-gray-400 text-sm">
        Nº {String(pokemon.id).padStart(3, "0")}
      </span>

      <img
        src={imagem}
        alt={pokemon.name}
        className="w-56 h-56 object-contain mx-auto"
      />

      <h2 className="text-3xl font-bold capitalize mb-4">{pokemon.name}</h2>

      <div className="flex justify-center gap-2 mb-6">
        {pokemon.types.map((tipo) => (
          <span
            key={tipo.type.name}
            className="bg-red-600 text-white px-4 py-1 rounded-full text-sm capitalize"
          >
            {tipo.type.name}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-900 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Altura</p>
          <p className="text-xl font-bold">
            {(pokemon.height / 10).toFixed(1)} m
          </p>
        </div>

        <div className="bg-gray-900 rounded-lg p-4">
          <p className="text-gray-400 text-sm">Peso</p>
          <p className="text-xl font-bold">
            {(pokemon.weight / 10).toFixed(1)} kg
          </p>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-3">Habilidades</h3>

        <div className="flex flex-wrap justify-center gap-2">
          {pokemon.abilities.map((habilidade) => (
            <span
              key={habilidade.ability.name}
              className="bg-gray-700 px-3 py-2 rounded-lg text-sm capitalize"
            >
              {habilidade.ability.name.replace("-", " ")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;
