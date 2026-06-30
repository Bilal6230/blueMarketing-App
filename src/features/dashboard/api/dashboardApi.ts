import { httpClient } from '../../../core/api/httpClient';
import { DashboardData } from '../types/dashboard.types';

export const dashboardApi = {
  getDashboard(): Promise<DashboardData> {
    return httpClient.get<DashboardData>('dashboard', {
      includeProjectId: true,
    });
  },
};
