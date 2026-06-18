/**
 * token.service.ts — JWT Token Lifecycle Management
 *
 * Purpose:
 * Encapsulates access/refresh token storage and expiry checks.
 * Separated from AuthService per Single Responsibility Principle.
 *
 * Enterprise use case:
 * Banking/Healthcare apps require token rotation and short-lived access tokens.
 *
 * JWT Flow:
 * 1. Login → receive access + refresh tokens
 * 2. Access token attached to every API call (auth interceptor)
 * 3. On 401 → refresh token handler requests new access token
 * 4. On refresh failure → redirect to login
 *
 * Benefits:
 * - Testable in isolation
 * - Reusable by interceptors and guards
 *
 * Drawbacks:
 * - Client-side expiry check is advisory; server always validates
 *
 * Alternative:
 * HttpOnly cookies (more secure, requires same-site backend)
 *
 * Performance:
 * sessionStorage read is O(1); decode JWT payload only when checking expiry.
 */
import { Injectable, inject } from '@angular/core';
import { SecureStorageService } from '../services/secure-storage.service';
import { STORAGE_KEYS } from '../constants/api.constants';
import { AuthTokens } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class TokenService {
  private readonly storage = inject(SecureStorageService);

  /** Persists both tokens after login or refresh. */
  setTokens(tokens: AuthTokens): void {
    this.storage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken);
    this.storage.setItem(STORAGE_KEYS.refreshToken, tokens.refreshToken);
  }

  getAccessToken(): string | null {
    return this.storage.getItem(STORAGE_KEYS.accessToken);
  }

  getRefreshToken(): string | null {
    return this.storage.getItem(STORAGE_KEYS.refreshToken);
  }

  clearTokens(): void {
    this.storage.removeItem(STORAGE_KEYS.accessToken);
    this.storage.removeItem(STORAGE_KEYS.refreshToken);
  }

  hasValidAccessToken(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;
    return !this.isExpired(token);
  }

  /**
   * Decodes JWT payload (no signature verification — server validates).
   * Used only for client-side expiry pre-check before API calls.
   */
  isExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1] ?? ''));
      if (!payload.exp) return false;
      return Date.now() >= payload.exp * 1000;
    } catch {
      return false;
    }
  }
}
