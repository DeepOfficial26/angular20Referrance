/**
 * refresh-token.handler.ts — Automatic Token Refresh
 *
 * Purpose:
 * Handles refresh token flow when access token expires (401 responses).
 *
 * Refresh Token Flow:
 * 1. API returns 401 Unauthorized
 * 2. Handler calls POST /auth/refresh with refresh token
 * 3. On success → store new access token, retry original request
 * 4. On failure → clear session, redirect to login
 *
 * Enterprise use case:
 * Long-running dashboard sessions without re-login.
 *
 * Benefits:
 * - Seamless UX for enterprise users
 * - Prevents duplicate refresh calls via shareReplay
 *
 * Drawbacks:
 * - Race conditions if multiple 401s fire simultaneously (use mutex/queue)
 *
 * Alternative:
 * Silent refresh via iframe (OAuth2 implicit flow legacy pattern)
 *
 * Performance:
 * One extra HTTP round-trip only when token expires.
 */
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, shareReplay, tap, throwError } from 'rxjs';
import { TokenService } from './token.service';
import { AuthTokens } from '../models/user.model';
import { API_ENDPOINTS } from '../constants/api.constants';
import { API_BASE_URL_TOKEN } from '../tokens/injection.tokens';

@Injectable({ providedIn: 'root' })
export class RefreshTokenHandler {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly apiBaseUrl = inject(API_BASE_URL_TOKEN);

  private refreshInFlight$: Observable<AuthTokens> | null = null;

  /**
   * Returns cached refresh observable to prevent duplicate refresh calls.
   * Uses shareReplay(1) — enterprise pattern for token refresh mutex.
   */
  refresh(): Observable<AuthTokens> {
    if (this.refreshInFlight$) {
      return this.refreshInFlight$;
    }

    const refreshToken = this.tokenService.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token available'));
    }

    this.refreshInFlight$ = this.http
      .post<AuthTokens>(`${this.apiBaseUrl}${API_ENDPOINTS.auth.refresh}`, { refreshToken })
      .pipe(
        tap((tokens) => {
          this.tokenService.setTokens(tokens);
          this.refreshInFlight$ = null;
        }),
        catchError((err) => {
          this.refreshInFlight$ = null;
          this.tokenService.clearTokens();
          return throwError(() => err);
        }),
        shareReplay(1),
      );

    return this.refreshInFlight$;
  }
}
