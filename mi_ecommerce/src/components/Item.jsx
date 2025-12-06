import { categorias } from "../data/productos";

function Item({ producto }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition transform hover:scale-105">
      {/* Emoji del producto */}
      <div className="text-6xl text-center mb-4">{producto.imagen}</div>

      {/* Nombre */}
      <h3 className="text-xl font-bold mb-2 text-gray-800">
        {producto.nombre}
      </h3>

      {/* Descripción */}
      <p className="text-gray-600 mb-3 text-sm">{producto.descripcion}</p>

      {/* Precio y Categoría */}
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-orange-600">
          ${producto.precio}
        </span>

        <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {categorias.find((c) => c.id === producto.categoria)?.nombre}
        </span>
      </div>
    </div>
  );
}

export default Item;
