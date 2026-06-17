import { Injectable, inject, signal } from '@angular/core';
import {
  Subject,
  BehaviorSubject,
  ReplaySubject,
  AsyncSubject,
  interval,
  timer,
  fromEvent,
  merge,
  EMPTY,
  of,
} from 'rxjs';
import {
  map,
  filter,
  take,
  takeUntil,
  debounceTime,
  throttleTime,
  distinctUntilChanged,
  switchMap,
  mergeMap,
  concatMap,
  exhaustMap,
  catchError,
  retry,
  shareReplay,
  tap,
  finalize,
  scan,
  combineLatest,
  forkJoin,
  withLatestFrom,
} from 'rxjs';
import { EventBusService } from '../services/event-bus.service';

export interface RxjsDemoResult {
  operator: string;
  result: unknown;
  timestamp: Date;
}

@Injectable({ providedIn: 'root' })
export class RxjsShowcaseService {
  private readonly eventBus = inject(EventBusService);

  readonly results = signal<RxjsDemoResult[]>([]);
  readonly subjectDemo$ = new Subject<string>();
  readonly behaviorDemo$ = new BehaviorSubject<number>(0);
  readonly replayDemo$ = new ReplaySubject<string>(3);
  readonly asyncDemo$ = new AsyncSubject<number>();

  private readonly destroy$ = new Subject<void>();

  constructor() {
    this.setupRealtimeSimulation();
  }

  runAllDemos(): void {
    this.demoCreationOperators();
    this.demoFilteringOperators();
    this.demoTransformationOperators();
    this.demoCombinationOperators();
    this.demoUtilityOperators();
    this.demoSubjects();
  }

  private log(operator: string, result: unknown): void {
    this.results.update((items) => [
      { operator, result, timestamp: new Date() },
      ...items.slice(0, 49),
    ]);
  }

  private demoCreationOperators(): void {
    timer(100).pipe(take(1)).subscribe((v) => this.log('timer', v));
    interval(500).pipe(take(3)).subscribe((v) => this.log('interval', v));
  }

  private demoFilteringOperators(): void {
    interval(200)
      .pipe(
        take(10),
        filter((n) => n % 2 === 0),
        debounceTime(50),
        distinctUntilChanged(),
      )
      .subscribe((v) => this.log('filter+debounce', v));
  }

  private demoTransformationOperators(): void {
    of([1, 2, 3])
      .pipe(
        mergeMap((arr) => arr),
        scan((acc, val) => acc + val, 0),
        map((sum) => sum * 2),
      )
      .subscribe((v) => this.log('mergeMap+scan+map', v));
  }

  private demoCombinationOperators(): void {
    const a$ = timer(100).pipe(map(() => 'A'));
    const b$ = timer(200).pipe(map(() => 'B'));

    combineLatest([a$, b$]).pipe(take(1)).subscribe((v) => this.log('combineLatest', v));

    forkJoin({ user: timer(100).pipe(map(() => ({ id: 1 }))), roles: timer(150).pipe(map(() => ['Admin'])) })
      .pipe(take(1))
      .subscribe((v) => this.log('forkJoin', v));
  }

  private demoUtilityOperators(): void {
    timer(100)
      .pipe(
        tap(() => this.log('tap', 'side-effect')),
        retry(2),
        catchError(() => EMPTY),
        finalize(() => this.log('finalize', 'completed')),
        shareReplay(1),
      )
      .subscribe();
  }

  private demoSubjects(): void {
    this.subjectDemo$.next('Subject emission');
    this.behaviorDemo$.next(42);
    this.replayDemo$.next('Replay 1');
    this.replayDemo$.next('Replay 2');
    this.asyncDemo$.next(100);
    this.asyncDemo$.complete();
    this.asyncDemo$.subscribe((v) => this.log('AsyncSubject', v));
  }

  private setupRealtimeSimulation(): void {
    if (typeof window === 'undefined') return;

    const click$ = fromEvent(document, 'click').pipe(throttleTime(1000));
    const scroll$ = fromEvent(document, 'scroll').pipe(debounceTime(300));

    merge(click$, scroll$)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.eventBus.emit('user:activity'));

    interval(30_000)
      .pipe(
        takeUntil(this.destroy$),
        switchMap(() =>
          timer(0).pipe(
            map(() => ({
              id: crypto.randomUUID(),
              title: 'Attendance Update',
              message: 'New check-in recorded',
              type: 'info' as const,
            })),
          ),
        ),
      )
      .subscribe((notification) => this.eventBus.emit('notification:realtime', notification));
  }

  destroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
