export type UserRole = 'Admin' | 'Employee';

export interface AuthResponse {
  token: string;
  userName: string;
  role: UserRole;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Part {
  id: number;
  name: string;
  quantity: number;
  description?: string;
  categoryId: number;
  categoryName: string;
}

export interface User {
  id: number;
  userName: string;
  role: UserRole;
  createdAt: string;
}

export interface WarehouseReportItem {
  partId: number;
  partName: string;
  categoryName: string;
  quantity: number;
  status: string;
}

export interface WarehouseSummary {
  totalPartsTypes: number;
  totalUnits: number;
  totalCategories: number;
  lowStockCount: number;
}
