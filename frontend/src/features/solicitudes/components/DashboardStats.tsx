import React from 'react';
import type { IndicadoresDashboard } from '../types';
import { ClipboardList, AlertCircle, RefreshCw, CheckCircle, XCircle, Archive } from 'lucide-react';

interface StatsProps {
  stats: IndicadoresDashboard | null;
}

export const DashboardStats: React.FC<StatsProps> = ({ stats }) => {
  if (!stats) return null;

  const cards = [
    { label: 'Total Solicitudes', value: stats.total, icon: ClipboardList, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { label: 'Pendientes', value: stats.pendiente, icon: AlertCircle, color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { label: 'En Revisión', value: stats.enRevision, icon: RefreshCw, color: 'text-blue-600 bg-blue-50 border-blue-100' },
    { label: 'Aprobadas', value: stats.aprobada, icon: CheckCircle, color: 'text-emerald-600 bg-emerald-50 border-emerald-100' },
    { label: 'Rechazadas', value: stats.rechazada, icon: XCircle, color: 'text-rose-600 bg-rose-50 border-rose-100' },
    { label: 'Cerradas', value: stats.cerrada, icon: Archive, color: 'text-slate-600 bg-slate-100 border-slate-200' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {cards.map((card, i) => {
        const Icon = card.icon;
        return (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200/70 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider truncate">{card.label}</span>
              <div className={`p-1.5 rounded-lg border ${card.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-2">
              <span className="text-2xl font-black text-slate-900 tracking-tight">{card.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};