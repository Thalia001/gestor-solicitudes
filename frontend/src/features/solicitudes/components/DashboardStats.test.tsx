import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { DashboardStats } from './DashboardStats';
import type { IndicadoresDashboard } from '../types'; 

describe('Componente DashboardStats', () => {
  const mockStats: IndicadoresDashboard = {
    total: 3,
    pendiente: 2,
    enRevision: 1,
    aprobada: 0,
    rechazada: 0,
    cerrada: 0
  };

  it('debería renderizar las tarjetas de los indicadores correctamente', () => {
    render(<DashboardStats stats={mockStats} />);
    
    // Validamos que las etiquetas de texto existan en la interfaz
    expect(screen.getByText('Total Solicitudes')).toBeInTheDocument();
    expect(screen.getByText('Pendientes')).toBeInTheDocument();
    expect(screen.getByText('En Revisión')).toBeInTheDocument();
  });

  it('debería mostrar los valores numéricos correspondientes', () => {
    render(<DashboardStats stats={mockStats} />);
    
    // Validamos que los números reales provistos por las métricas se pinten en pantalla
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});