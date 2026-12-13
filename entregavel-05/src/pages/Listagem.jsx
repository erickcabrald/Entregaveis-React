import { Link } from "react-router-dom";

const produtos = [
  {
    id: 1,
    nome: "Fone Bluetooth",
    preco: "R$ 149,90",
    descricao: "Fone sem fio com conexão Bluetooth.",
  },
  {
    id: 2,
    nome: "Smartwatch",
    preco: "R$ 299,90",
    descricao: "Relógio inteligente para acompanhar sua rotina.",
  },
  {
    id: 3,
    nome: "Teclado Mecânico",
    preco: "R$ 249,90",
    descricao: "Teclado mecânico ideal para jogos e produtividade.",
  },
  {
    id: 4,
    nome: "Mouse Gamer",
    preco: "R$ 119,90",
    descricao: "Mouse com alta precisão e design ergonômico.",
  },
  {
    id: 5,
    nome: "Headset Gamer",
    preco: "R$ 189,90",
    descricao: "Headset com microfone integrado.",
  },
  {
    id: 6,
    nome: "Caixa de Som",
    preco: "R$ 99,90",
    descricao: "Caixa de som portátil para ouvir suas músicas.",
  },
];

function Listagem() {
  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Nossos produtos</h2>

        <p className="text-gray-400">
          Confira os produtos disponíveis em nossa loja.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {produtos.map((produto) => (
          <div
            key={produto.id}
            className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-500 transition"
          >
            <div className="w-12 h-12 bg-blue-600/20 text-blue-400 rounded-lg flex items-center justify-center text-xl mb-4">
              {produto.id}
            </div>

            <h3 className="text-xl font-bold mb-2">{produto.nome}</h3>

            <p className="text-gray-400 mb-4">{produto.descricao}</p>

            <p className="text-blue-400 font-bold text-lg mb-5">
              {produto.preco}
            </p>

            <Link
              to={`/item/${produto.id}`}
              className="block text-center bg-blue-600 hover:bg-blue-700 py-2 rounded-lg transition"
            >
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Listagem;
