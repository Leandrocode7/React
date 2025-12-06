import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="bg-orange-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo - Link a Home */}
          <Link
            to="/"
            className="text-3xl font-bold hover:text-orange-200 transition"
          >
            Mi E-commerce
          </Link>

          {/* Navegación */}
          <nav className="flex gap-6">
            <Link
              to="/"
              className="hover:text-orange-200 transition font-medium"
            >
              Inicio
            </Link>

            <Link
              to="/productos"
              className="hover:text-orange-200 transition font-medium"
            >
              Productos
            </Link>

            <Link
              to="/categorias"
              className="hover:text-orange-200 transition font-medium"
            >
              Categorías
            </Link>

            <Link
              to="/electronica"
              className="hover:text-orange-200 transition font-medium"
            >
              Electrónica
            </Link>

            <Link
              to="/ropa"
              className="hover:text-orange-200 transition font-medium"
            >
              Ropa
            </Link>

            <Link
              to="/hogar"
              className="hover:text-orange-200 transition font-medium"
            >
              Hogar
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
