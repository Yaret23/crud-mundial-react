import { Pencil, Trash2, Package, DollarSign, Boxes } from "lucide-react";

function ProductoCard({ producto, editarProducto, eliminarProducto }) {
  return (
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-6 hover:shadow-2xl transition">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 rounded-2xl bg-blue-600 text-white">
          <Package />
        </div>

        <span className="text-xs font-bold bg-green-600 text-white px-3 py-1 rounded-full">
          {producto.categoria}
        </span>
      </div>

      <h2 className="text-2xl font-black mb-3 text-slate-900">
        {producto.nombre}
      </h2>

      <p className="flex items-center gap-2 text-slate-700">
        <DollarSign size={18} className="text-red-600" />
        ${producto.precio}
      </p>

      <p className="flex items-center gap-2 text-slate-700">
        <Boxes size={18} className="text-green-600" />
        Stock: {producto.stock}
      </p>

      <div className="flex gap-3 mt-5">
        <button
          onClick={() => editarProducto(producto)}
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-xl flex justify-center items-center gap-2"
        >
          <Pencil size={18} />
          Editar
        </button>

        <button
          onClick={() => eliminarProducto(producto.id)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-xl flex justify-center items-center gap-2"
        >
          <Trash2 size={18} />
          Eliminar
        </button>
      </div>
    </div>
  );
}

export default ProductoCard;