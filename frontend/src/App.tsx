import { useState } from 'react';
import { useSolicitudes } from './features/solicitudes/hooks/useSolicitudes';
import { DashboardStats } from './features/solicitudes/components/DashboardStats';
import { BandejaSolicitudes } from './features/solicitudes/components/BandejaSolicitudes';
import { ModalSolicitud } from './features/solicitudes/components/ModalSolicitud';
import { solicitudesService } from './features/solicitudes/solicitudesService';
import type { Solicitud } from './features/solicitudes/types';
import { PlusCircle, Layers, RefreshCw } from 'lucide-react';

function App() {
  const {
    solicitudes,
    stats,
    loading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    refrescar,
    eliminarSolicitud,
  } = useSolicitudes();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [solicitudSeleccionada, setSolicitudSeleccionada] = useState<Solicitud | null>(null);

  const handleAbrirCrear = () => {
    setSolicitudSeleccionada(null);
    setIsModalOpen(true);
  };

  const handleAbrirEditar = (solicitud: Solicitud) => {
    setSolicitudSeleccionada(solicitud);
    setIsModalOpen(true);
  };

  const handleGuardarSolicitud = async (formData: any) => {
    try {
      if (solicitudSeleccionada) {
        await solicitudesService.update(solicitudSeleccionada.id, formData);
      } else {
        await solicitudesService.create(formData);
      }
      setIsModalOpen(false);
      refrescar();
    } catch (err) {
      alert('Ocurrió un error al procesar la solicitud.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans pb-12">
      <nav className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-lg border-b border-indigo-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600/20 p-2 rounded-xl border border-indigo-400/30">
              <Layers className="w-6 h-6 text-indigo-400 animate-pulse" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
                Gestor de Solicitudes
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-semibold text-slate-200">Evaluación Técnica</span>
              <span className="text-[10px] text-indigo-400 font-bold">Thalia Pizarro</span>
            </div>
            <div className="h-8 w-[1px] bg-slate-700 hidden sm:block"></div>
            <span className="bg-indigo-500/10 text-indigo-300 text-xs px-3 py-1.5 rounded-lg border border-indigo-500/20 font-mono shadow-inner">
              v1.0.0
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200/60 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-gradient-to-br from-white via-white to-indigo-50/20">
          <div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Panel de Requerimientos
            </h1>
            <p className="text-slate-500 text-sm mt-1 max-w-xl">
              Monitorea indicadores de rendimiento, filtra incidencias por estado y gestiona flujos operativos.
            </p>
          </div>
          <div className="flex items-center gap-2 self-stretch md:self-auto">
            <button
              onClick={handleAbrirCrear}
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 transition-all transform active:scale-98"
            >
              <PlusCircle className="w-4 h-4" />
              Crear Nueva Solicitud
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-sm flex items-center gap-3 shadow-sm animate-in fade-in duration-200">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            <p className="font-medium"><strong>Error de Sincronización:</strong> {error}. Revisa la conexión con tu API Mock.</p>
          </div>
        )}


        <div className="mb-2">
          <DashboardStats stats={stats} />
        </div>

        {loading && solicitudes.length === 0 ? (
          <div className="bg-white border border-slate-200/80 rounded-2xl p-16 shadow-sm flex flex-col items-center justify-center gap-4">
            <div className="relative flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-indigo-100 rounded-full"></div>
              <div className="w-12 h-12 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin absolute"></div>
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-slate-900 tracking-tight">Cargando base de datos</p>
              <p className="text-xs text-slate-400 mt-0.5">Estableciendo puente seguro con localhost:5000...</p>
            </div>
          </div>
        ) : (

          <div className="animate-in fade-in-50 duration-300">
            <BandejaSolicitudes
              solicitudes={solicitudes}
              search={search}
              setSearch={setSearch}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              onSelect={handleAbrirEditar}
              onDelete={eliminarSolicitud}
            />
          </div>
        )}
      </main>


      <ModalSolicitud
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        solicitudAEditar={solicitudSeleccionada}
        onSave={handleGuardarSolicitud}
      />
    </div>
  );
}

export default App;
