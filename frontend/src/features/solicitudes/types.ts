export type Prioridad = 'BAJA' | 'MEDIA' | 'ALTA' | 'CRITICA';

export type EstadoSolicitud = 'PENDIENTE' | 'EN_REVISION' | 'APROBADA' | 'RECHAZADA' | 'CERRADA';

export interface Solicitud {
  id: string | number;
  title: string;
  description: string;
  requester: string;
  category: string;
  priority: Prioridad;
  status: EstadoSolicitud;
  creationDate: string; 
  lastChangeDate: string;
}

export type CrearSolicitudDTO = Omit<Solicitud, 'id' | 'creationDate' | 'lastChangeDate'>;
export type ActualizarSolicitudDTO = Partial<CrearSolicitudDTO>;

export interface IndicadoresDashboard {
  total: number;
  pendiente: number;
  enRevision: number;
  aprobada: number;
  rechazada: number;
  cerrada: number;
}