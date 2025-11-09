import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-neutral-900 py-4 px-6 shadow-md flex justify-between items-center">
      <h1 className="text-xl font-bold text-emerald-400">Cursos SST</h1>
      <div className="flex space-x-4">
        <Link to="/" className="hover:text-emerald-400">Inicio</Link>
        <Link to="/dashboard" className="hover:text-emerald-400">Panel</Link>
      </div>
    </nav>
  );
};

export default Navbar;