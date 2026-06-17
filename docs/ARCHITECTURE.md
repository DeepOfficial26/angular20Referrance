# EWMP Architecture Guide

## System Overview

```mermaid
flowchart TB
    subgraph Client["Angular 20 Client"]
        App[App Shell]
        Core[Core Layer]
        Shared[Shared Layer]
        Features[Feature Modules]
    end

    subgraph State["State Management"]
        Signals[Signal Store]
        NgRx[NgRx Entity + Effects]
        AuthState[Auth State Service]
    end

    subgraph API["Mock API"]
        JSONServer[JSON Server :3000]
        DB[(db.json 3174+ records)]
    end

    App --> Core
    App --> Shared
    App --> Features
    Core --> State
    Features --> Core
    Features --> Shared
    Core -->|HttpClient + Interceptors| JSONServer
    JSONServer --> DB
```

## Core Layer Responsibilities

### Auth (`core/auth/`)
- JWT login/refresh flow
- Secure session storage (base64-encoded sessionStorage)
- RBAC with roles: Admin, HR, Manager, Employee
- ABAC via `AuthStateService.canAccess()`

### Guards (`core/guards/`)
- `authGuard` — requires authenticated session
- `guestGuard` — login/register only
- `roleGuard(roles)` — RBAC route protection
- `permissionGuard(perms)` — fine-grained access

### Interceptors (`core/interceptors/`)
| Interceptor | Purpose |
|-------------|---------|
| auth | Attach Bearer token |
| retry | GET retry with exponential backoff |
| cache | GET response cache (60s TTL) |
| error | Global error event bus emission |

## Shared Patterns

### Structural Directives
- `*appIfRole` — show/hide by role (signal-driven effect)
- `*appHasPermission` — permission-based rendering
- `*appFeatureFlag` — feature toggle rendering

### Communication Patterns
| Pattern | Implementation |
|---------|----------------|
| Parent → Child | `input()`, `input.required()` |
| Child → Parent | `output()`, EventEmitter |
| Siblings | `EventBusService`, shared signal stores |
| Global | `AuthStateService`, NgRx Store |
| Dynamic | `DynamicHostComponent`, `MatDialog` |

## Performance Checklist

- [x] OnPush change detection on all feature components
- [x] Lazy-loaded routes with `PreloadAllModules`
- [x] `@defer` for below-fold widgets
- [x] HTTP GET caching
- [x] `trackBy` on `@for` / mat-row
- [x] Signal-derived computed values (no redundant subscriptions)

## Security Considerations

1. **CSP** — configured in `index.html`
2. **XSS** — `SafeHtmlPipe` escapes HTML entities
3. **Token storage** — sessionStorage with encoding (not localStorage for tokens)
4. **Route guards** — defense in depth (auth + role + permission)
5. **Input validation** — sync + async validators on forms

## Interview Questions (Sample)

1. **When to use signals vs RxJS?**
   - Signals for synchronous derived UI state; RxJS for async streams, HTTP, WebSocket.

2. **Why functional interceptors over class-based?**
   - Tree-shakable, simpler testing, aligns with Angular 15+ functional APIs.

3. **NgRx vs Signal Store?**
   - NgRx for complex cross-feature state with devtools; signals for feature-local state.

4. **When NOT to use OnPush?**
   - Rare cases needing default change detection; most enterprise apps should use OnPush + signals.

5. **ABAC vs RBAC?**
   - RBAC: role-based (Admin/HR). ABAC: attribute-based (departmentId, ownerId) — see `canAccess()`.

## Micro Frontend (Planned Extension)

Module Federation structure for:
- Shell (host)
- Employee MFE
- Project MFE
- Attendance MFE

Enable via `featureFlags.microFrontend` in `core/config/app.config.ts`.

## Real-World Usage

This blueprint maps directly to:
- **HRMS** → employee, attendance, department modules
- **CRM** → project, task, notifications modules
- **Analytics** → dashboard, analytics, reports modules
- **Compliance** → audit-logs, workflow modules

Copy the `core/` and `shared/` layers into new projects; replace `features/` with domain-specific modules.
