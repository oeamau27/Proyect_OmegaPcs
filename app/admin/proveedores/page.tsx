'use client';
import { useState } from 'react';

export default function ProveedoresPage() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Barra superior */}
      <header className="flex items-center justify-between px-6 py-3 border-b bg-white">
        <div>
          <h1 className="text-lg font-semibold">OmegaPC’s - Administrador</h1>
          <p className="text-sm text-gray-500">Panel de Control</p>
        </div>
        <button className="text-sm border px-3 py-1 rounded-md hover:bg-gray-100">
          Cerrar Sesión
        </button>
      </header>

      {/* Navegación */}
      <nav className="flex gap-4 bg-white px-8 py-3 shadow-sm">
        {['Reportes', 'Stock', 'Productos', 'Clientes', 'Proveedores'].map(
          (tab) => (
            <button
              key={tab}
              className={`px-4 py-2 rounded-md text-sm font-medium ${
                tab === 'Proveedores'
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab}
            </button>
          )
        )}
      </nav>

      {/* Contenido principal */}
      <main className="max-w-5xl mx-auto py-10 px-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-semibold">Gestión de Proveedores</h2>
            <p className="text-gray-500 text-sm">Total: 3 proveedores</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800"
          >
            + Nuevo Proveedor
          </button>
        </div>

        {/* Lista de proveedores */}
        <div className="space-y-4">
          {[
            {
              nombre: 'Distribuidora Intel & NVIDIA',
              productos: ['Procesadores Intel', 'Tarjetas Gráficas NVIDIA'],
            },
            {
              nombre: 'ASUS & Corsair Guatemala',
              productos: ['Motherboards ASUS', 'Memoria RAM Corsair'],
            },
            {
              nombre: 'Samsung & Corsair Tech',
              productos: ['SSD Samsung', 'Fuentes Corsair'],
            },
          ].map((prov, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-xl shadow-sm border flex justify-between items-start"
            >
              <div>
                <h3 className="font-semibold">{prov.nombre}</h3>
                <p className="text-sm text-gray-500 mt-1">Productos:</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {prov.productos.map((prod, i) => (
                    <span
                      key={i}
                      className="bg-gray-100 px-2 py-1 rounded-md text-xs text-gray-700"
                    >
                      {prod}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setShowEditModal(true)}
                className="border text-sm px-3 py-1 rounded-md hover:bg-gray-100"
              >
                Editar
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Modal Agregar */}
      {showAddModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
            <h2 className="text-lg font-semibold mb-4">
              Agregar Nuevo Proveedor
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Ingresa la información del proveedor
            </p>
            <label className="block text-sm font-medium mb-1">
              Nombre del Proveedor
            </label>
            <input
              className="w-full border rounded-md p-2 mb-4 text-sm"
              placeholder="Ej: Distribuidora Tech Guatemala"
            />
            <label className="block text-sm font-medium mb-1">
              Productos que Provee
            </label>
            <textarea
              className="w-full border rounded-md p-2 text-sm mb-4"
              rows={4}
              placeholder="Un producto por línea..."
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowAddModal(false)}
                className="border px-3 py-1 rounded-md text-sm hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button className="bg-black text-white px-3 py-1 rounded-md text-sm hover:bg-gray-800">
                Agregar Proveedor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Editar */}
      {showEditModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Editar Proveedor</h2>
            <p className="text-sm text-gray-500 mb-4">
              Modifica la información del proveedor
            </p>
            <label className="block text-sm font-medium mb-1">
              Nombre del Proveedor
            </label>
            <input
              className="w-full border rounded-md p-2 mb-4 text-sm"
              defaultValue="Distribuidora Intel & NVIDIA"
            />
            <label className="block text-sm font-medium mb-1">
              Productos que Provee
            </label>
            <textarea
              className="w-full border rounded-md p-2 text-sm mb-4"
              rows={4}
              defaultValue={"Procesadores Intel\nTarjetas Gráficas NVIDIA"}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowEditModal(false)}
                className="border px-3 py-1 rounded-md text-sm hover:bg-gray-100"
              >
                Cancelar
              </button>
              <button className="bg-black text-white px-3 py-1 rounded-md text-sm hover:bg-gray-800">
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}