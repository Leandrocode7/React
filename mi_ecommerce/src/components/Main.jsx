import { Link } from "react-router-dom";
import { categorias } from "../data/productos";

function Main() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Título de bienvenida */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4 text-gray-800">
          Bienvenido a Mi E-commerce
        </h2>
        <p className="text-xl text-gray-600">
          Encuentra los mejores productos al mejor precio
        </p>
      </div>

      {/* Grid de categorías */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {categorias.map((categoria) => (
          <Link
            key={categoria.id}
            to={`/${categoria.id}`}
            className="bg-white rounded-lg shadow-md p-8 text-center cursor-pointer hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="text-6xl mb-4">{categoria.icono}</div>
            <h3 className="text-2xl font-bold text-gray-800">
              {categoria.nombre}
            </h3>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Main;
