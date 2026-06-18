/**
 * base.model.ts — Reusable Domain & API Contracts
 *
 * Purpose:
 * Defines cross-cutting interfaces used by every feature module.
 *
 * Enterprise use case:
 * Standardize API responses, pagination, and entity identity across
 * HRMS, CRM, ERP modules so shared components (DataTable) work everywhere.
 *
 * Benefits:
 * - Type-safe API contracts
 * - Consistent pagination UX
 * - DRY filter/sort models
 *
 * Alternative:
 * OpenAPI-generated types from backend swagger.json.
 *
 * Performance:
 * Interfaces compile away — zero runtime cost.
 */

/** Base identity fields every persisted entity should expose. */
export interface BaseEntity {
  id: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Standard API envelope for list/detail responses.
 * Backend teams often wrap data in { data, meta } for consistency.
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  timestamp?: string;
}

/** Server-driven pagination metadata. */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Paginated list response — used by DataTable server-side mode. */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

/** Client-side or server-side sort descriptor. */
export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

/** Generic filter chip / query param model. */
export interface FilterOption {
  field: string;
  operator: 'eq' | 'neq' | 'contains' | 'gt' | 'lt' | 'in';
  value: string | number | boolean | string[];
}

/** Combined query params sent to API Service. */
export interface QueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  sort?: string;
  sortDirection?: 'asc' | 'desc';
  filters?: FilterOption[];
  [key: string]: string | number | boolean | FilterOption[] | undefined;
}
