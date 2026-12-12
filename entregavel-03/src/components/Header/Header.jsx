function Header({ quantidade }) {
  return (
    <header className="bg-slate-900 text-white px-6 py-5">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Shop<span className="text-blue-400">Store</span>
          </h1>
          <p className="text-sm text-slate-400">Sua loja virtual</p>
        </div>

        <div className="bg-slate-800 px-4 py-2 rounded-lg">
          <span className="text-blue-400 font-semibold">
            🛒 {quantidade} itens
          </span>
        </div>
      </div>
    </header>
  );
}

export default Header;
