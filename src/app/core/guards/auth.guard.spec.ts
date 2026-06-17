import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { authGuard, guestGuard } from './auth.guard';
import { AuthStateService } from '../state/auth-state.service';

describe('authGuard', () => {
  let authState: jasmine.SpyObj<AuthStateService>;
  let router: jasmine.SpyObj<Router>;

  beforeEach(() => {
    authState = jasmine.createSpyObj('AuthStateService', ['isAuthenticated']);
    router = jasmine.createSpyObj('Router', ['createUrlTree'], { url: '/dashboard' });

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthStateService, useValue: authState },
        { provide: Router, useValue: router },
      ],
    });
  });

  it('should allow authenticated users', () => {
    authState.isAuthenticated.and.returnValue(true);
    const result = TestBed.runInInjectionContext(() => authGuard({} as never, {} as never));
    expect(result).toBe(true);
  });

  it('should redirect unauthenticated users to login', () => {
    authState.isAuthenticated.and.returnValue(false);
    const urlTree = {} as UrlTree;
    router.createUrlTree.and.returnValue(urlTree);

    const result = TestBed.runInInjectionContext(() => authGuard({} as never, {} as never));
    expect(result).toBe(urlTree);
    expect(router.createUrlTree).toHaveBeenCalledWith(['/auth/login'], jasmine.any(Object));
  });
});

describe('guestGuard', () => {
  it('should redirect authenticated users away from login', () => {
    const authState = jasmine.createSpyObj('AuthStateService', ['isAuthenticated']);
    const router = jasmine.createSpyObj('Router', ['createUrlTree']);
    authState.isAuthenticated.and.returnValue(true);
    const urlTree = {} as UrlTree;
    router.createUrlTree.and.returnValue(urlTree);

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthStateService, useValue: authState },
        { provide: Router, useValue: router },
      ],
    });

    const result = TestBed.runInInjectionContext(() => guestGuard({} as never, {} as never));
    expect(result).toBe(urlTree);
  });
});
