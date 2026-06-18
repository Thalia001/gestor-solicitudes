import { useState, useEffect, useCallback } from 'react';
import type { Solicitud, IndicadoresDashboard } from '../types';
import { solicitudesService } from '../solicitudesService';

export function useSolicitudes() {
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [stats, setStats] = useState<IndicadoresDashboard | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [lista, metricas] = await Promise.all([
        solicitudesService.getAll({ q: search, status: statusFilter }),
        solicitudesService.getStats()
      ]);
      setSolicitudes(lista);
      setStats(metricas);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al conectar con la API');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const eliminarSolicitud = async (id: string | number) => {
    try {
      await solicitudesService.delete(id);
      await cargarDatos();
    } catch (err) {
      alert('Error al intentar eliminar la solicitud');
    }
  };

  return {
    solicitudes,
    stats,
    loading,
    error,
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    refrescar: cargarDatos,
    eliminarSolicitud
  };
}
