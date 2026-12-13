import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function Layout() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />

      <main className="max-w-6xl mx-auto px-6 pt-28 pb-12">
        <Outlet />
      </main>

      <footer className="text-center text-gray-500 py-6 border-t border-gray-800">
        <p>TechStore - Projeto desenvolvido para a disciplina de React.</p>
      </footer>
    </div>
  );
}

export default Layout;
