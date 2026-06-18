# Employee Feature — Enterprise Reference Documentation

## Folder Structure

```text
features/employee/
├── employee.component.ts          # List page (CRUD orchestrator)
├── employee.component.html
├── employee.component.scss
├── employee.routes.ts
├── services/
│   └── employee.service.ts        # Extends CrudService
└── components/
    └── employee-form-dialog/      # Create/Edit modal
```

## Component Hierarchy

```text
EmployeeComponent
├── DataTableComponent (shared)
├── EmptyStateComponent (shared)
├── EmployeeFormDialogComponent (via DialogService)
└── ConfirmationDialogComponent (via DialogService)
```

## Data Flow

```mermaid
sequenceDiagram
    participant UI as EmployeeComponent
    participant Svc as EmployeeService
    participant API as Mock API
    participant Notif as NotificationService

    UI->>Svc: search(term) / getAll()
    Svc->>API: GET /employees
    API-->>Svc: Employee[]
    Svc-->>UI: Observable
    UI->>UI: employees.set(data)

    UI->>UI: openCreateDialog()
    UI->>Svc: create(payload)
    Svc->>API: POST /employees
    API-->>Svc: Employee
    UI->>UI: optimistic employees.update()
    UI->>Notif: success()
```

## CRUD Operations

| Operation | Implementation | Pattern |
|-----------|----------------|---------|
| Create | MatDialog form → POST | Dialog + Notification |
| Read | getAll / search | Signal + switchMap |
| Update | MatDialog → PUT | Optimistic update + rollback |
| Delete | Confirm → DELETE | Optimistic + rollback |
| Bulk Delete | Selection → parallel DELETE | Confirmation dialog |
| Export | CSV download | Client-side generation |
| Search | debounceTime 300ms | distinctUntilChanged |

## Interview Questions

1. **Why optimistic updates?** Faster UX; rollback on error restores truth.
2. **Why CrudService base class?** DRY across 10+ entity modules.
3. **Signals vs BehaviorSubject for list?** Signals: simpler, OnPush-friendly, no unsubscribe.
4. **When use NgRx instead?** Cross-feature shared state, undo/redo, devtools time-travel.

## Enterprise Best Practices

- Permission guard on write actions (`*appHasPermission`)
- Confirmation before destructive operations
- Loading via global LoaderInterceptor (not per-component spinners)
- All API errors surfaced via NotificationService
