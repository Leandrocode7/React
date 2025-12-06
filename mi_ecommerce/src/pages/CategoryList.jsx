import { Link } from "react-router-dom";
import { categorias, productos } from "../data/productos";

function CategoryList() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Título */}
      <h2 className="text-3xl font-bold mb-8 text-gray-800">
        Todas las Categorías
      </h2>

      {/* Grid de categorías */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categorias.map((categoria) => (
          <Link
            key={categoria.id}
            to={`/${categoria.id}`}
            className="bg-white rounded-lg shadow-md p-8 text-center cursor-pointer hover:shadow-xl transition transform hover:scale-105"
          >
            <div className="text-7xl mb-4">{categoria.icono}</div>

            <h3 className="text-2xl font-bold mb-2 text-gray-800">
              {categoria.nombre}
            </h3>

            {/* Contador de productos */}
            <p className="text-gray-600">
              {productos.filter((p) => p.categoria === categoria.id).length}{" "}
              productos
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CategoryList;
