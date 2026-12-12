import "./Lista.css";

function Lista({ itens }) {
  return (
    <div className="lista">
      <h2>Conteúdos aprendidos</h2>

      <ul>
        {itens.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;
