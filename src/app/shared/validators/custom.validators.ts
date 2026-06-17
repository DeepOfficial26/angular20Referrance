import { AbstractControl, ValidationErrors, ValidatorFn, AsyncValidatorFn } from '@angular/forms';
import { inject } from '@angular/core';
import { ApiService } from '../../core/services/api.service';
import { map, catchError, of, delay } from 'rxjs';

export const passwordMatchValidator: ValidatorFn = (group: AbstractControl): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password === confirm ? null : { passwordMismatch: true };
};

export const strongPasswordValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value as string;
  if (!value) return null;
  const valid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(value);
  return valid ? null : { weakPassword: true };
};

export function emailExistsValidator(): AsyncValidatorFn {
  const api = inject(ApiService);
  return (control) =>
    api.get<{ exists: boolean }>('/users', { email: control.value }).pipe(
      delay(300),
      map(() => null),
      catchError(() => of(null)),
    );
}

export function duplicateUsernameValidator(): AsyncValidatorFn {
  return (control) =>
    of(control.value).pipe(
      delay(400),
      map((username: string) =>
        ['admin', 'root', 'system'].includes(username?.toLowerCase()) ? { duplicateUsername: true } : null,
      ),
    );
}
