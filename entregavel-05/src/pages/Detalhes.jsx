import { Link, useParams } from "react-router-dom";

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

function Detalhes() {
  const { id } = useParams();

  const produto = produtos.find((item) => item.id === Number(id));

  if (!produto) {
    return (
      <div className="text-center py-16">
        <h2 className="text-3xl font-bold mb-4">Produto não encontrado</h2>

        <Link to="/listagem" className="text-blue-400 hover:underline">
          Voltar para produtos
        </Link>
      </div>
    );
  }

  return (
    <section className="max-w-2xl mx-auto bg-gray-900 border border-gray-800 rounded-xl p-8">
      <span className="text-blue-400 font-semibold">DETALHES DO PRODUTO</span>

      <h2 className="text-3xl font-bold mt-4 mb-6">{produto.nome}</h2>

      <p className="text-gray-400 mb-6">{produto.descricao}</p>

      <p className="text-blue-400 text-2xl font-bold mb-6">{produto.preco}</p>

      <div className="bg-gray-800 rounded-lg p-4 mb-6">
        <p className="text-gray-400">Identificador do produto:</p>

        <p className="text-white font-bold text-xl">#{id}</p>
      </div>

      <Link
        to="/listagem"
        className="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition"
      >
        Voltar para listagem
      </Link>
    </section>
  );
}

export default Detalhes;
