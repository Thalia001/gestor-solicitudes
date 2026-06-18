import type { Solicitud, CrearSolicitudDTO, ActualizarSolicitudDTO, IndicadoresDashboard } from './types';

const API_BASE_URL = 'http://localhost:5000/api/v1';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`Error en el servidor: ${response.statusText}`);
  }
  return response.json() as Promise<T>;
}

export const solicitudesService = {
  async getAll(params?: { q?: string; status?: string }): Promise<Solicitud[]> {
    const url = new URL(`${API_BASE_URL}/solicitudes`);
    if (params?.q) url.searchParams.append('q', params.q);
    if (params?.status) url.searchParams.append('status', params.status);
    
    const response = await fetch(url.toString());
    return handleResponse<Solicitud[]>(response);
  },

  async create(data: CrearSolicitudDTO): Promise<Solicitud> {
    const response = await fetch(`${API_BASE_URL}/solicitudes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Solicitud>(response);
  },

  async update(id: string | number, data: ActualizarSolicitudDTO): Promise<Solicitud> {
    const response = await fetch(`${API_BASE_URL}/solicitudes/${id}`, {
      method: 'PUT', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return handleResponse<Solicitud>(response);
  },

  async updatePrioridad(id: string | number, prioridad: string): Promise<Solicitud> {
    const response = await fetch(`${API_BASE_URL}/solicitudes/${id}`, {
      method: 'PATCH', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priority: prioridad }),
    });
    return handleResponse<Solicitud>(response);
  },

  async delete(id: string | number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/solicitudes/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('No se pudo procesar la eliminación');
  },

  async getStats(): Promise<IndicadoresDashboard> {
    const response = await fetch(`${API_BASE_URL}/dashboard-stats`);
    return handleResponse<IndicadoresDashboard>(response);
  }
};
