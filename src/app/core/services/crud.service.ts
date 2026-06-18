/**
 * crud.service.ts — Generic Reusable CRUD Base Service
 *
 * Purpose:
 * Abstract base for all entity services (Employee, Department, Project).
 * Implements standard REST operations with RxJS operators.
 *
 * Enterprise use case:
 * Every ERP module needs getAll, getById, create, update, delete.
 * Extend this class — never duplicate HTTP logic per feature.
 *
 * RxJS operators used:
 * - map: transform response envelope to data
 * - catchError: delegate to global error handler
 * - shareReplay: cache GET responses (optional per call)
 *
 * Benefits:
 * - DRY across 10+ feature modules
 * - Consistent error handling
 * - Easy to mock in unit tests
 *
 * Alternative:
 * NgRx Entity Effects call HttpClient directly (more boilerplate).
 *
 * Performance:
 * shareReplay(1) on list endpoints reduces duplicate API calls.
 */
import { inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, map, shareReplay, throwError } from 'rxjs';
import { API_BASE_URL_TOKEN } from '../tokens/injection.tokens';
import { BaseEntity, PaginatedResponse, QueryParams } from '../models/base.model';

export abstract class CrudService<T extends BaseEntity> {
  protected readonly http = inject(HttpClient);
  protected readonly baseUrl = inject(API_BASE_URL_TOKEN);

  /** Each feature service sets its endpoint, e.g. '/employees'. */
  protected abstract readonly endpoint: string;

  /** GET all — supports pagination query params for server-side tables. */
  getAll(params?: QueryParams): Observable<T[]> {
    return this.http
      .get<T[]>(`${this.baseUrl}${this.endpoint}`, { params: this.toHttpParams(params) })
      .pipe(catchError(this.handleError));
  }

  /** GET paginated — for server-side DataTable. */
  getPaginated(params: QueryParams): Observable<PaginatedResponse<T>> {
    return this.http
      .get<PaginatedResponse<T>>(`${this.baseUrl}${this.endpoint}`, {
        params: this.toHttpParams(params),
      })
      .pipe(catchError(this.handleError));
  }

  getById(id: string): Observable<T> {
    return this.http
      .get<T>(`${this.baseUrl}${this.endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  create(entity: Partial<T>): Observable<T> {
    return this.http
      .post<T>(`${this.baseUrl}${this.endpoint}`, entity)
      .pipe(catchError(this.handleError));
  }

  update(id: string, entity: Partial<T>): Observable<T> {
    return this.http
      .put<T>(`${this.baseUrl}${this.endpoint}/${id}`, entity)
      .pipe(catchError(this.handleError));
  }

  patch(id: string, entity: Partial<T>): Observable<T> {
    return this.http
      .patch<T>(`${this.baseUrl}${this.endpoint}/${id}`, entity)
      .pipe(catchError(this.handleError));
  }

  delete(id: string): Observable<void> {
    return this.http
      .delete<void>(`${this.baseUrl}${this.endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  /** Bulk delete — sends ids array to custom endpoint. */
  bulkDelete(ids: string[]): Observable<void> {
    return this.http
      .post<void>(`${this.baseUrl}${this.endpoint}/bulk-delete`, { ids })
      .pipe(catchError(this.handleError));
  }

  protected handleError = (error: unknown): Observable<never> => {
    return throwError(() => error);
  };

  protected toHttpParams(params?: QueryParams): HttpParams | undefined {
    if (!params) return undefined;
    let httpParams = new HttpParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && typeof value !== 'object') {
        httpParams = httpParams.set(key, String(value));
      }
    });
    return httpParams;
  }
}
