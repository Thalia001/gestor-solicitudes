import React from 'react';
import type { Solicitud, EstadoSolicitud } from '../types';
import { Search, Filter, Trash2, Eye } from 'lucide-react';

interface BandejaProps {
  solicitudes: Solicitud[];
  search: string;
  setSearch: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  onSelect: (solicitud: Solicitud) => void;
  onDelete: (id: string | number) => void;
}

export const BandejaSolicitudes: React.FC<BandejaProps> = ({
  solicitudes,
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  onSelect,
  onDelete,
}) => {
  
  const getBadgeColor = (status: EstadoSolicitud) => {
    const colors: Record<EstadoSolicitud, string> = {
      PENDIENTE: 'bg-amber-50 text-amber-700 border-amber-200',
      EN_REVISION: 'bg-blue-50 text-blue-700 border-blue-200',
      APROBADA: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      RECHAZADA: 'bg-rose-50 text-rose-700 border-rose-200',
      CERRADA: 'bg-slate-100 text-slate-600 border-slate-300',
    };
    return colors[status] || 'bg-slate-50 text-slate-700';
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden">
  
      <div className="p-5 bg-slate-50/70 border-b border-slate-200/80 flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por título o solicitante..."
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-inner"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-slate-600 font-medium"
          >
            <option value="">Todos los estados</option>
            <option value="PENDIENTE">Pendientes</option>
            <option value="EN_REVISION">En Revisión</option>
            <option value="APROBADA">Aprobadas</option>
            <option value="RECHAZADA">Rechazadas</option>
            <option value="CERRADA">Cerradas</option>
          </select>
        </div>
      </div>


      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-[11px] uppercase tracking-wider font-bold border-b border-slate-200/80">
              <th className="px-6 py-4">Requerimiento / Título</th>
              <th className="px-6 py-4">Solicitante</th>
              <th className="px-6 py-4">Categoría</th>
              <th className="px-6 py-4">Prioridad</th>
              <th className="px-6 py-4">Estado</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {solicitudes.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-400 font-medium bg-slate-50/10">
                  No se encontraron registros en el sistema.
                </td>
              </tr>
            ) : (
              solicitudes.map((item) => (
                <tr key={item.id} className="hover:bg-indigo-50/30 transition-colors group">
                  <td className="px-6 py-4 font-semibold text-slate-900 max-w-xs truncate">
                    {item.title}
                  </td>
                  <td className="px-6 py-4 text-slate-600 font-medium">{item.requester}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 text-slate-700 text-xs px-2.5 py-1 rounded-md font-mono border border-slate-200">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold ${item.priority === 'CRITICA' || item.priority === 'ALTA' ? 'text-rose-600' : 'text-slate-600'}`}>
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${getBadgeColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => onSelect(item)}
                        className="p-1.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                        title="Ver / Editar"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};