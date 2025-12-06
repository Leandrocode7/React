import ItemList from "../components/ItemList";
import { productos } from "../data/productos";

function ItemListContainer({ vista }) {
  let productosFiltrados;
  let titulo;

  // Filtra productos según la vista
  switch (vista) {
    case "electronica":
      productosFiltrados = productos.filter(
        (p) => p.categoria === "electronica"
      );
      titulo = "Electrónica";
      break;

    case "ropa":
      productosFiltrados = productos.filter((p) => p.categoria === "ropa");
      titulo = "Ropa";
      break;

    case "hogar":
      productosFiltrados = productos.filter((p) => p.categoria === "hogar");
      titulo = "Hogar";
      break;

    default:
      productosFiltrados = productos;
      titulo = "Todos los Productos";
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Título */}
      <h2 className="text-3xl font-bold mb-8 text-gray-800">{titulo}</h2>

      {/* Lista de productos o mensaje vacío */}
      {productosFiltrados.length > 0 ? (
        <ItemList productos={productosFiltrados} />
      ) : (
        <p className="text-center text-gray-600 text-lg">
          No hay productos disponibles
        </p>
      )}
    </div>
  );
}

export default ItemListContainer;
