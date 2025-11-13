"use client";

export default function ClientesPage() {
  const clientes = [
    { nombre: "Tech Solutions S.A.", nit: "1234567-8", email: "ventas@techsolutions.com" },
    { nombre: "Juan Pérez", nit: "CF", email: "juan.perez@email.com" },
  ];

  return (
    <main className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Gestión de Clientes</h1>
          <p className="text-sm text-gray-500">Total: {clientes.length} clientes</p>
        </div>

        <button className="flex items-center gap-2 bg-black text-white px-4 py-2 rounded-lg shadow hover:bg-gray-800 transition">
          <span className="text-lg">＋</span>
          Nuevo Cliente
        </button>
      </div>

      <div className="space-y-4">
        {clientes.map((cliente, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-start justify-between"
          >
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{cliente.nombre}</h2>
              <p className="text-sm text-gray-500">NIT: {cliente.nit}</p>
              <p className="text-sm text-gray-500">{cliente.email}</p>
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
