/**
 * auth.service.ts — Authentication Orchestrator
 *
 * Purpose:
 * Coordinates login/logout/refresh using TokenService + SessionService.
 * Does NOT store tokens directly — delegates to specialized services.
 *
 * JWT Flow documented in token.service.ts and refresh-token.handler.ts.
 */
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, throwError } from 'rxjs';
import { LoginRequest, LoginResponse, AuthTokens, User } from '../models/user.model';
import { API_ENDPOINTS } from '../constants/api.constants';
import { API_BASE_URL_TOKEN } from '../tokens/injection.tokens';
import { TokenService } from './token.service';
import { SessionService } from './session.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);
  private readonly sessionService = inject(SessionService);
  private readonly apiBaseUrl = inject(API_BASE_URL_TOKEN);

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.apiBaseUrl}${API_ENDPOINTS.auth.login}`, credentials)
      .pipe(tap((response) => this.persistSession(response.user, response.tokens)));
  }

  logout(): void {
    this.tokenService.clearTokens();
    this.sessionService.clearSession();
  }

  getAccessToken(): string | null {
    return this.tokenService.getAccessToken();
  }

  getRefreshToken(): string | null {
    return this.tokenService.getRefreshToken();
  }

  getStoredUser(): User | null {
    return this.sessionService.getUser();
  }

  refreshToken(): Observable<AuthTokens> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token'));
    }
    return this.http
      .post<AuthTokens>(`${this.apiBaseUrl}${API_ENDPOINTS.auth.refresh}`, { refreshToken })
      .pipe(tap((tokens) => this.tokenService.setTokens(tokens)));
  }

  isAuthenticated(): boolean {
    return this.tokenService.hasValidAccessToken() || !!this.getAccessToken();
  }

  private persistSession(user: User, tokens: AuthTokens): void {
    this.tokenService.setTokens(tokens);
    this.sessionService.setUser(user);
  }
}
