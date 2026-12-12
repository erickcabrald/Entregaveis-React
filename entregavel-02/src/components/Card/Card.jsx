function Card({ titulo, descricao, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-gray-800 mb-3">{titulo}</h2>

      <p className="text-gray-600 leading-relaxed mb-4">{descricao}</p>

      {children}
    </div>
  );
}

export default Card;
