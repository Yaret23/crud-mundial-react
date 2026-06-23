import { useEffect, useState } from "react";
import { PlusCircle, Trophy, Save, XCircle, Package, Boxes, DollarSign } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import ProductoCard from "./components/ProductoCard";

const productosIniciales = [
  { id: 1, nombre: "Balón Mundial 2026", precio: 899, stock: 15, categoria: "Balones" },
  { id: 2, nombre: "Jersey México Local", precio: 1599, stock: 10, categoria: "Jerseys" },
  { id: 3, nombre: "Bufanda FIFA 2026", precio: 349, stock: 25, categoria: "Accesorios" },
];

function App() {
  const [productos, setProductos] = useState(() => {
    const guardados = localStorage.getItem("productos");
    return guardados ? JSON.parse(guardados) : productosIniciales;
  });

  const [formulario, setFormulario] = useState({
    nombre: "",
    precio: "",
    stock: "",
    categoria: "",
  });

  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    localStorage.setItem("productos", JSON.stringify(productos));
  }, [productos]);

  const stockTotal = productos.reduce((acc, p) => acc + Number(p.stock), 0);
  const valorInventario = productos.reduce(
    (acc, p) => acc + Number(p.precio) * Number(p.stock),
    0
  );

  const manejarCambio = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    });
  };

  const guardarProducto = (e) => {
    e.preventDefault();

    if (!formulario.nombre || !formulario.precio || !formulario.stock || !formulario.categoria) {
      toast.error("Completa todos los campos");
      return;
    }

    if (editandoId) {
      setProductos(
        productos.map((producto) =>
          producto.id === editandoId
            ? {
                ...producto,
                nombre: formulario.nombre,
                precio: Number(formulario.precio),
                stock: Number(formulario.stock),
                categoria: formulario.categoria,
              }
            : producto
        )
      );

      toast.success("Producto actualizado");
      setEditandoId(null);
    } else {
      const nuevoProducto = {
        id: Date.now(),
        nombre: formulario.nombre,
        precio: Number(formulario.precio),
        stock: Number(formulario.stock),
        categoria: formulario.categoria,
      };

      setProductos([...productos, nuevoProducto]);
      toast.success("Producto agregado");
    }

    setFormulario({
      nombre: "",
      precio: "",
      stock: "",
      categoria: "",
    });
  };

  const editarProducto = (producto) => {
    setFormulario(producto);
    setEditandoId(producto.id);
    toast("Editando producto");
  };

  const eliminarProducto = (id) => {
    setProductos(productos.filter((producto) => producto.id !== id));
    toast.success("Producto eliminado");
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormulario({
      nombre: "",
      precio: "",
      stock: "",
      categoria: "",
    });
    toast("Edición cancelada");
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Toaster position="top-right" />

      <header className="bg-gradient-to-r from-blue-700 via-red-600 to-green-600 text-white py-12 shadow-xl">
        <div className="max-w-7xl mx-auto text-center px-6">
          <div className="flex justify-center mb-4">
            <Trophy size={60} />
          </div>

          <h1 className="text-4xl md:text-5xl font-black">
            CRUD Mundial 2026
          </h1>

          <p className="mt-3 text-lg text-slate-100">
            Gestión de productos oficiales del Mundial FIFA
          </p>
        </div>
      </header>

      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5 px-6 mt-10 mb-8">
        <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-lg">
          <Package className="mb-3" />
          <h3 className="text-lg font-bold">Productos</h3>
          <p className="text-4xl font-black">{productos.length}</p>
        </div>

        <div className="bg-green-600 text-white rounded-2xl p-6 shadow-lg">
          <Boxes className="mb-3" />
          <h3 className="text-lg font-bold">Stock total</h3>
          <p className="text-4xl font-black">{stockTotal}</p>
        </div>

        <div className="bg-red-600 text-white rounded-2xl p-6 shadow-lg">
          <DollarSign className="mb-3" />
          <h3 className="text-lg font-bold">Valor inventario</h3>
          <p className="text-4xl font-black">${valorInventario}</p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-8 mb-10 mx-6 md:mx-auto">
        <h2 className="text-2xl font-black mb-5 flex items-center gap-2">
          <PlusCircle className="text-blue-600" />
          {editandoId ? "Editar producto" : "Agregar producto"}
        </h2>

        <form onSubmit={guardarProducto} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            name="nombre"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Nombre"
            className="border-2 border-slate-200 focus:border-blue-500 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="precio"
            type="number"
            value={formulario.precio}
            onChange={manejarCambio}
            placeholder="Precio"
            className="border-2 border-slate-200 focus:border-blue-500 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="stock"
            type="number"
            value={formulario.stock}
            onChange={manejarCambio}
            placeholder="Stock"
            className="border-2 border-slate-200 focus:border-blue-500 rounded-xl px-4 py-3 outline-none"
          />

          <input
            name="categoria"
            value={formulario.categoria}
            onChange={manejarCambio}
            placeholder="Categoría"
            className="border-2 border-slate-200 focus:border-blue-500 rounded-xl px-4 py-3 outline-none"
          />

          <button className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl py-3 transition flex justify-center items-center gap-2">
            <Save size={20} />
            {editandoId ? "Actualizar" : "Guardar"}
          </button>

          {editandoId && (
            <button
              type="button"
              onClick={cancelarEdicion}
              className="md:col-span-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl py-3 transition flex justify-center items-center gap-2"
            >
              <XCircle size={20} />
              Cancelar edición
            </button>
          )}
        </form>
      </section>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 px-6 pb-12">
        {productos.map((producto) => (
          <ProductoCard
            key={producto.id}
            producto={producto}
            editarProducto={editarProducto}
            eliminarProducto={eliminarProducto}
          />
        ))}
      </main>
    </div>
  );
}

export default App;