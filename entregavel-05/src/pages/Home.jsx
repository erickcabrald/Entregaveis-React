import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="min-h-[65vh] flex flex-col justify-center items-center text-center">
      <span className="text-blue-400 font-semibold mb-4">
        BEM-VINDO À TECHSTORE
      </span>

      <h2 className="text-4xl md:text-6xl font-bold mb-6">
        Tecnologia para o seu dia a dia.
      </h2>

      <p className="text-gray-400 text-lg max-w-2xl mb-8">
        Encontre produtos tecnológicos, conheça suas características e descubra
        novas opções para facilitar sua rotina.
      </p>

      <Link
        to="/listagem"
        className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold transition"
      >
        Explorar produtos
      </Link>
    </section>
  );
}

export default Home;
