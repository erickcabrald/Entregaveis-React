import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Card from "./components/Card/Card";
import Lista from "./components/Lista/Lista";

import "./App.css";

function App() {
  const conteudos = [
    "Introdução ao React",
    "Criação de componentes funcionais",
    "Utilização de JSX",
    "Passagem de propriedades (Props)",
    "Renderização de listas com map()",
  ];

  return (
    <>
      <Header />

      <main className="container">
        <h2 className="section-title">Conhecendo o React</h2>

        <div className="cards">
          <Card
            titulo="Componentes"
            descricao="Os componentes permitem dividir a interface em partes menores e reutilizáveis."
          />

          <Card
            titulo="Props"
            descricao="As props permitem transmitir dados de um componente pai para um componente filho."
          />

          <Card
            titulo="JSX"
            descricao="JSX permite escrever estruturas semelhantes ao HTML diretamente dentro do JavaScript."
          />
        </div>

        <Lista itens={conteudos} />
      </main>

      <Footer />
    </>
  );
}

export default App;
