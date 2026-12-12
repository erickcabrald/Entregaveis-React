function Lista({ tarefas, onConcluir, onRemover }) {
  return (
    <section className="lista">
      <h2>Minhas tarefas</h2>

      {tarefas.length === 0 ? (
        <p className="vazio">Nenhuma tarefa cadastrada.</p>
      ) : (
        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id}>
              <span
                className={tarefa.concluida ? "concluida" : ""}
                onClick={() => onConcluir(tarefa.id)}
              >
                {tarefa.texto}
              </span>

              <div className="acoes">
                <button
                  className="botao-concluir"
                  onClick={() => onConcluir(tarefa.id)}
                >
                  {tarefa.concluida ? "Desfazer" : "Concluir"}
                </button>

                <button
                  className="botao-remover"
                  onClick={() => onRemover(tarefa.id)}
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default Lista;
