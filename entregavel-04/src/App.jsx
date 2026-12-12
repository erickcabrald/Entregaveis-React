import { useState, useEffect } from "react";
import Formulario from "./components/Formulario/Formulario";
import Lista from "./components/Lista/Lista";
import Temporizador from "./components/Temporizador/Temporizador";
import "./App.css";

function App() {
  const [tarefas, setTarefas] = useState([]);

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length;

  function adicionarTarefa(texto) {
    const novaTarefa = {
      id: Date.now(),
      texto: texto,
      concluida: false,
    };

    setTarefas((atual) => [...atual, novaTarefa]);
  }

  function concluirTarefa(id) {
    setTarefas((atual) =>
      atual.map((tarefa) =>
        tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa,
      ),
    );
  }

  function removerTarefa(id) {
    setTarefas((atual) => atual.filter((tarefa) => tarefa.id !== id));
  }

  // Atualiza o título da aba do navegador
  useEffect(() => {
    document.title = `${pendentes} tarefas pendentes`;

    return () => {
      document.title = "Gerenciador de Tarefas";
    };
  }, [pendentes]);

  return (
    <div className="container">
      <header className="header">
        <h1>Gerenciador de Tarefas</h1>
        <p>Organize suas atividades do dia.</p>
      </header>

      <main>
        <section className="painel">
          <div className="estatistica">
            <span>Total de tarefas</span>
            <strong>{tarefas.length}</strong>
          </div>

          <div className="estatistica">
            <span>Pendentes</span>
            <strong>{pendentes}</strong>
          </div>

          <div className="estatistica">
            <span>Concluídas</span>
            <strong>{tarefas.length - pendentes}</strong>
          </div>
        </section>

        <Formulario onAdicionar={adicionarTarefa} />

        <Lista
          tarefas={tarefas}
          onConcluir={concluirTarefa}
          onRemover={removerTarefa}
        />

        <Temporizador />
      </main>

      <footer>Projeto desenvolvido para a disciplina de React.</footer>
    </div>
  );
}

export default App;
