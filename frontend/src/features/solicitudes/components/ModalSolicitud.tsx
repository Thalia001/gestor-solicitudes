import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import type { Solicitud, Prioridad, EstadoSolicitud } from '../types';
import { X } from 'lucide-react';

const solicitudSchema = z.object({
  title: z.string().min(5, 'El título debe tener al menos 5 caracteres'),
  description: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  requester: z.string().min(3, 'El nombre del solicitante debe tener al menos 3 caracteres'),
  category: z.string().min(1, 'La categoría es obligatoria'),
  priority: z.enum(['BAJA', 'MEDIA', 'ALTA', 'CRITICA'] as const),
  status: z.enum(['PENDIENTE', 'EN_REVISION', 'APROBADA', 'RECHAZADA', 'CERRADA'] as const),
});

interface ModalSolicitudProps {
  isOpen: boolean;
  onClose: () => void;
  solicitudAEditar?: Solicitud | null;
  onSave: (data: any) => Promise<void>;
}

export const ModalSolicitud: React.FC<ModalSolicitudProps> = ({
  isOpen,
  onClose,
  solicitudAEditar,
  onSave,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(solicitudSchema),
    defaultValues: {
      title: '',
      description: '',
      requester: '',
      category: 'TI',
      priority: 'MEDIA' as Prioridad,
      status: 'PENDIENTE' as EstadoSolicitud,
    },
  });


  useEffect(() => {
    if (solicitudAEditar) {
      reset(solicitudAEditar);
    } else {
      reset({
        title: '',
        description: '',
        requester: '',
        category: 'TI',
        priority: 'MEDIA',
        status: 'PENDIENTE',
      });
    }
  }, [solicitudAEditar, reset, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            {solicitudAEditar ? 'Editar Solicitud' : 'Nueva Solicitud'}
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-slate-200 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSave)} className="p-4 space-y-4 max-h-[80vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Título de la Solicitud *</label>
            <input
              type="text"
              {...register('title')}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.title ? 'border-rose-500 ring-rose-200' : 'border-slate-300'}`}
            />
            {errors.title && <p className="text-xs text-rose-600 mt-1">{errors.title.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Nombre del Solicitante *</label>
            <input
              type="text"
              {...register('requester')}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.requester ? 'border-rose-500 ring-rose-200' : 'border-slate-300'}`}
            />
            {errors.requester && <p className="text-xs text-rose-600 mt-1">{errors.requester.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
              <select {...register('category')} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="TI">TI / Sistemas</option>
                <option value="SOPORTE">Soporte Técnico</option>
                <option value="INFRAESTRUCTURA">Infraestructura</option>
                <option value="RECURSOS_HUMANOS">Recursos Humanos</option>
                <option value="COMPRAS">Compras / Logística</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Prioridad</label>
              <select {...register('priority')} className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="BAJA">Baja</option>
                <option value="MEDIA">Media</option>
                <option value="ALTA">Alta</option>
                <option value="CRITICA">Crítica</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Estado del Flujo</label>
            <select 
              {...register('status')} 
              disabled={!solicitudAEditar}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100 disabled:text-slate-500"
            >
              <option value="PENDIENTE">Pendiente</option>
              <option value="EN_REVISION">En Revisión</option>
              <option value="APROBADA">Aprobada</option>
              <option value="RECHAZADA">Rechazada</option>
              <option value="CERRADA">Cerrada</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Descripción Detallada *</label>
            <textarea
              rows={3}
              {...register('description')}
              className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${errors.description ? 'border-rose-500 ring-rose-200' : 'border-slate-300'}`}
            ></textarea>
            {errors.description && <p className="text-xs text-rose-600 mt-1">{errors.description.message}</p>}
          </div>

          <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando...' : 'Guardar Cambios'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
