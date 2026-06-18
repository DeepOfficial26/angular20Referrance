/**
 * session.service.ts — User Session State Management
 *
 * Purpose:
 * Manages authenticated user profile in secure storage.
 * Complements TokenService (tokens) with user identity (who).
 *
 * Enterprise use case:
 * Multi-tab session sync, display user name in header, ABAC department checks.
 *
 * Benefits:
 * - Decouples user profile from auth HTTP calls
 * - Single place to clear session on logout
 *
 * Alternative:
 * Store user in NgRx auth feature state for time-travel debugging.
 *
 * Performance:
 * JSON parse once on init; thereafter use AuthStateService signals.
 */
import { Injectable, inject } from '@angular/core';
import { SecureStorageService } from '../services/secure-storage.service';
import { STORAGE_KEYS } from '../constants/api.constants';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class SessionService {
  private readonly storage = inject(SecureStorageService);

  setUser(user: User): void {
    this.storage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
  }

  getUser(): User | null {
    const raw = this.storage.getItem(STORAGE_KEYS.user);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  clearSession(): void {
    this.storage.removeItem(STORAGE_KEYS.user);
  }

  isSessionActive(): boolean {
    return !!this.getUser();
  }
}
