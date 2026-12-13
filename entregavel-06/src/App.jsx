import { useState, useEffect } from "react";
import { buscarPokemon } from "./services/pokemon.js";
import SearchForm from "./components/SearchForm.jsx";
import PokemonCard from "./components/PokemonCard.jsx";

function App() {
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [status, setStatus] = useState("loading");

  // Carrega o Pikachu quando a página é aberta.
  useEffect(() => {
    async function carregarPokemon() {
      try {
        const dados = await buscarPokemon("pikachu");

        setPokemon(dados);
        setStatus("success");
      } catch (erro) {
        setStatus("error");
      }
    }

    carregarPokemon();
  }, []);

  // Realiza a busca quando o formulário é enviado.
  async function handleBuscar(nomeBusca = busca) {
    if (!nomeBusca.trim()) {
      return;
    }

    setStatus("loading");
    setPokemon(null);

    try {
      const dados = await buscarPokemon(nomeBusca.trim());

      setPokemon(dados);
      setStatus("success");
    } catch (erro) {
      if (erro.message === "not_found") {
        setStatus("notFound");
      } else {
        setStatus("error");
      }
    }
  }

  // Limpa os dados da busca.
  function handleLimpar() {
    setBusca("");
    setPokemon(null);
    setStatus("idle");
  }

  // Tenta buscar novamente o Pikachu.
  function handleTentarNovamente() {
    setBusca("pikachu");
    handleBuscar("pikachu");
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <header className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          <span className="text-red-500">Poké</span>Dex
        </h1>

        <p className="text-gray-400">
          Encontre informações sobre seus Pokémon favoritos.
        </p>
      </header>

      <SearchForm
        busca={busca}
        setBusca={setBusca}
        onBuscar={handleBuscar}
        onLimpar={handleLimpar}
      />

      <main className="mt-12">
        {/* Estado de carregamento */}
        {status === "loading" && (
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-gray-600 border-t-red-500 rounded-full animate-spin mx-auto mb-4"></div>

            <p className="text-gray-400">Carregando Pokémon...</p>
          </div>
        )}

        {/* Estado de erro de conexão */}
        {status === "error" && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-red-500 mb-3">
              Erro na conexão
            </h2>

            <p className="text-gray-400">
              Não foi possível consultar a API. Verifique sua conexão e tente
              novamente.
            </p>

            <button
              onClick={handleTentarNovamente}
              className="mt-5 bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg transition"
            >
              Tentar novamente
            </button>
          </div>
        )}

        {/* Estado de Pokémon não encontrado */}
        {status === "notFound" && (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-yellow-400 mb-3">
              Pokémon não encontrado!
            </h2>

            <p className="text-gray-400">
              Não encontramos esse Pokémon. Confira o nome ou ID informado.
            </p>

            <button
              onClick={handleLimpar}
              className="mt-5 bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-lg transition"
            >
              Limpar busca
            </button>
          </div>
        )}

        {/* Estado de sucesso */}
        {status === "success" && pokemon && <PokemonCard pokemon={pokemon} />}

        {/* Estado inicial após limpar */}
        {status === "idle" && (
          <div className="text-center text-gray-400">
            <p>Digite o nome ou ID de um Pokémon para começar.</p>
          </div>
        )}
      </main>

      <footer className="text-center text-gray-600 mt-16">
        Projeto desenvolvido para a disciplina de React.
      </footer>
    </div>
  );
}

export default App;
