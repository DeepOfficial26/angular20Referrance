import { Injectable } from '@angular/core';
import { Subject, filter, map, Observable } from 'rxjs';

export interface AppEvent<T = unknown> {
  type: string;
  payload?: T;
}

@Injectable({ providedIn: 'root' })
export class EventBusService {
  private readonly bus$ = new Subject<AppEvent>();

  emit<T>(type: string, payload?: T): void {
    this.bus$.next({ type, payload });
  }

  on<T>(type: string): Observable<T> {
    return this.bus$.pipe(
      filter((event) => event.type === type),
      map((event) => event.payload as T),
    );
  }

  onAny(): Observable<AppEvent> {
    return this.bus$.asObservable();
  }
}
