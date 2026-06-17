import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, throwError } from 'rxjs';
import { AuthTokens, LoginRequest, LoginResponse, User } from '../models/user.model';
import { SecureStorageService } from '../services/secure-storage.service';
import { STORAGE_KEYS, API_ENDPOINTS } from '../constants/api.constants';
import { API_BASE_URL_TOKEN } from '../tokens/injection.tokens';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly storage = inject(SecureStorageService);
  private readonly apiBaseUrl = inject(API_BASE_URL_TOKEN);

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiBaseUrl}${API_ENDPOINTS.auth.login}`, credentials).pipe(
      tap((response) => this.persistSession(response.user, response.tokens)),
    );
  }

  logout(): void {
    this.storage.clear();
  }

  getAccessToken(): string | null {
    return this.storage.getItem(STORAGE_KEYS.accessToken);
  }

  getRefreshToken(): string | null {
    return this.storage.getItem(STORAGE_KEYS.refreshToken);
  }

  getStoredUser(): User | null {
    const raw = this.storage.getItem(STORAGE_KEYS.user);
    return raw ? (JSON.parse(raw) as User) : null;
  }

  refreshToken(): Observable<AuthTokens> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return throwError(() => new Error('No refresh token'));
    }
    return this.http
      .post<AuthTokens>(`${this.apiBaseUrl}${API_ENDPOINTS.auth.refresh}`, { refreshToken })
      .pipe(tap((tokens) => this.storage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken)));
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }

  private persistSession(user: User, tokens: AuthTokens): void {
    this.storage.setItem(STORAGE_KEYS.accessToken, tokens.accessToken);
    this.storage.setItem(STORAGE_KEYS.refreshToken, tokens.refreshToken);
    this.storage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }
}
