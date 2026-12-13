import { NavLink } from "react-router-dom";

function Navbar() {
  const estiloLink = ({ isActive }) =>
    isActive
      ? "text-blue-400 font-bold border-b-2 border-blue-400"
      : "text-gray-300 hover:text-white";

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-900 shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-xl font-bold text-white">TechStore</h1>

        <div className="flex gap-6">
          <NavLink to="/" end className={estiloLink}>
            Home
          </NavLink>

          <NavLink to="/listagem" className={estiloLink}>
            Produtos
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
