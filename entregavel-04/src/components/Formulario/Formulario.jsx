import { useState } from "react";

function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (texto.trim() === "") {
      return;
    }

    onAdicionar(texto.trim());
    setTexto("");
  }

  return (
    <section className="formulario">
      <h2>Nova tarefa</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />

        <button type="submit">Adicionar</button>
      </form>
    </section>
  );
}

export default Formulario;
