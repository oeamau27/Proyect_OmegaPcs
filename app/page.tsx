"use client";

export default function Home() {
  const proveedores = [
    {
      nombre: "Distribuidora Intel & NVIDIA",
      productos: ["Procesadores Intel", "Tarjetas Gráficas NVIDIA"],
    },
    {
      nombre: "ASUS & Corsair Guatemala",
      productos: ["Motherboards ASUS", "Memoria RAM Corsair"],
    },
    {
      nombre: "Samsung & Corsair Tech",
      productos: ["SSD Samsung", "Fuentes Corsair"],
    },
  ];

  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      {/* Header con título y botón */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Gestión de Proveedores
          </h1>
          <p className="text-sm text-gray-500">
            Total: {proveedores.length} proveedores
          </p>
        </div>

        <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800 transition">
          <span className="text-lg">＋</span>
          Nuevo Proveedor
        </button>
      </div>

      {/* Lista de proveedores */}
      <div className="space-y-4">
        {proveedores.map((prov, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start justify-between"
          >
            <div className="flex gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-100 text-green-600 text-2xl">
                🚚
              </div>

              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {prov.nombre}
                </h2>
                <p className="text-sm text-gray-500 mt-1">Productos:</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {prov.productos.map((p, i) => (
                    <span
                      key={i}
                      className="text-sm px-2 py-1 bg-gray-100 rounded-lg text-gray-700 flex items-center gap-1"
                    >
                      🧩 {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button className="flex items-center gap-1 border border-gray-300 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-50 transition">
              ✏ Editar
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}