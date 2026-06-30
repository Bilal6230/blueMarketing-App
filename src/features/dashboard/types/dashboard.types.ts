export interface DashboardCrmStats {
  total_leads: number;
  today_followups: number;
}

export interface DashboardData {
  attendance: unknown | null;
  crm: DashboardCrmStats | null;
  stock: unknown | null;
  reports: unknown | null;
  approvals: unknown | null;
}

export interface DashboardMeta {
  selected_project_id: number | null;
}
