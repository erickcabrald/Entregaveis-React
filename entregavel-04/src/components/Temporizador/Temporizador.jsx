import { useState, useEffect } from "react";

function Temporizador() {
  const [segundos, setSegundos] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((atual) => atual + 1);
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  const minutos = Math.floor(segundos / 60);
  const segundosRestantes = segundos % 60;

  return (
    <section className="temporizador">
      <h2>Tempo nesta página</h2>

      <p>
        {String(minutos).padStart(2, "0")}:
        {String(segundosRestantes).padStart(2, "0")}
      </p>
    </section>
  );
}

export default Temporizador;
