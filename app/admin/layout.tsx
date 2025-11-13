'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Definimos las pestañas del admin
  const tabs = [
    { name: 'Reportes', href: '/admin/reportes' },
    { name: 'Stock', href: '/admin/stock' },
    { name: 'Productos', href: '/admin/productos' },
    { name: 'Clientes', href: '/admin/clientes' },
    { name: 'Proveedores', href: '/admin/proveedores' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header superior */}
      <header className="flex items-center justify-between px-6 py-3 border-b bg-white">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-purple-600 text-white flex items-center justify-center rounded-lg font-bold text-xl">
            Ω
          </div>
          <div>
            <h1 className="text-lg font-semibold">OmegaPC’s - Administrador</h1>
            <p className="text-sm text-gray-500">Panel de Control</p>
          </div>
        </div>
        <button className="text-sm border px-3 py-1 rounded-md hover:bg-gray-100">
          Cerrar Sesión
        </button>
      </header>

      {/* Navegación de pestañas */}
      <nav className="flex gap-4 bg-white px-8 py-3 shadow-sm">
        {tabs.map((tab) => {
          const active = pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.name}
              href={tab.href}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                active
                  ? 'bg-gray-200 text-gray-900'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab.name}
            </Link>
          );
        })}
      </nav>

      {/* Contenido principal */}
      <main className="flex-1 px-6 py-8">{children}</main>
    </div>
  );
}