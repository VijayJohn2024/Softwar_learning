# Architecture Documentation - Team Lead Tracker

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Browser Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │  Dashboard   │  │   Sidebar    │  │   Generic Table      │  │
│  │  Component   │  │  Component   │  │   & Status Badge     │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└─────────────┬────────────────────────────────────────────────────┘
              │ (Reactive Forms & Template)
┌─────────────▼────────────────────────────────────────────────────┐
│                    Dependency Injection Layer                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │  TrackerService (Abstract Interface)                       │  │
│  │  - getRecords(module): Observable<Record[]>               │  │
│  │  - addRecord(module, record): Observable<Record>          │  │
│  │  - updateRecord(module, record): Observable<Record>       │  │
│  │  - deleteRecord(module, recordId): Observable<void>       │  │
│  └────────────┬──────────────────────────┬────────────────────┘  │
│               │                          │                       │
│  ┌────────────▼──────────────┐  ┌───────▼────────────────────┐   │
│  │  MockTrackerService       │  │  ApiTrackerService         │   │
│  │  (In-Memory JSON)         │  │  (HTTP Client)             │   │
│  ├───────────────────────────┤  ├────────────────────────────┤   │
│  │ • BehaviorSubject         │  │ • HttpClient injection     │   │
│  │ • Mock data arrays        │  │ • environment.apiBaseUrl   │   │
│  │ • UUID generation         │  │ • RESTful calls            │   │
│  │ • Immediate responses     │  │ • Network latency-aware    │   │
│  └───────────────────────────┘  └────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
              │ (Provider Factory in app.config.ts)
┌─────────────▼────────────────────────────────────────────────────┐
│              Configuration & Environment Layer                   │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │ environment.useMockApi: true/false (decides which service) │  │
│  │ environment.apiBaseUrl: API endpoint for real backend      │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
              │
┌─────────────▼────────────────────────────────────────────────────┐
│                    Backend Layer (Optional)                      │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │         Spring Boot API (Java)                             │  │
│  │  GET/POST/PUT/DELETE /api/{timesheet|mail|task|...}       │  │
│  │  Connected to: PostgreSQL, MySQL, Oracle DB               │  │
│  └────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Service Injection Pattern (Dependency Injection)

### Configuration Factory

**File**: `src/app/app.config.ts`

```typescript
{
  provide: TrackerService,
  useFactory: () => {
    if (environment.useMockApi) {
      // For Development: Use in-memory mock data
      return new MockTrackerService();
    } else {
      // For Production: Use real HTTP API
      const httpClient = inject(HttpClient);
      return new ApiTrackerService(httpClient);
    }
  }
}
```

### How It Works

1. **At App Startup**: `app.config.ts` reads `environment.useMockApi`
2. **Factory Decision**: Creates appropriate service instance
3. **Injection**: Service injected into DashboardComponent
4. **Component Usage**: Component calls `this.trackerService.getRecords()`
5. **Transparent**: Component doesn't know if it's mock or real!

### Benefits

✅ **Zero Component Changes**: Switch API with one config line  
✅ **Testable**: Easy to inject mock for unit tests  
✅ **Scalable**: Add new implementations without breaking code  
✅ **Environment-Aware**: Automatically respects dev/prod  

---

## 📊 Data Flow Diagram

### Add New Record Flow

```
User Action (Click "Save Record")
    ↓
Reactive Form Validation
    ├─ Required fields present? ✓
    ├─ Email format valid? ✓
    └─ Status/Priority selected? ✓
    ↓
Form Data Extracted
    ↓
createRecordFromForm() - Convert form to typed Record
    ├─ TimeSheet Record
    ├─ Mail Record
    ├─ Task Record
    ├─ Meeting Record
    └─ Project Record
    ↓
trackerService.addRecord(moduleType, record)
    ├─ If Mock Mode:
    │  ├─ Generate UUID
    │  ├─ Add to in-memory array
    │  ├─ Emit via BehaviorSubject
    │  └─ Return Observable<Record> (immediate)
    │
    └─ If Real API Mode:
       ├─ HTTP POST to /api/{module}
       ├─ Server validates & persists
       ├─ Server generates ID & timestamp
       └─ Return Observable<Record> (after network)
    ↓
Subscribe & Handle Response
    ├─ On Success:
    │  ├─ Load fresh records via loadRecords()
    │  ├─ Reset form
    │  ├─ Hide form section
    │  └─ Update table UI (auto-refresh)
    │
    └─ On Error:
       ├─ Show error message
       ├─ Keep form open for retry
       └─ Log to console

Component Auto-Detects Table Changes via Change Detection
    ↓
Table Re-renders with New Row
    ✓ Success!
```

---

## 🎯 Module Architecture - Generic Table Column Mapping

### Dynamic Column Configuration

```typescript
// In DashboardComponent

getTableColumns(): string[] {
  const columnMap: Record<ModuleType, string[]> = {
    timesheet: [
      'Employee Name',      // Maps to: employeeName
      'Date',               // Maps to: date
      'Hours Worked',       // Maps to: hoursWorked
      'Project Name',       // Maps to: projectName
      'Status',             // Special render: StatusBadge
      'Priority',           // Special render: StatusBadge
      'Action Items'        // Maps to: actionItems
    ],
    mail: [
      'Subject',
      'Sender',
      'Recipient',
      'Date',
      'Status',
      'Priority',
      'Action Items'
    ],
    // ... other modules
  };
  return columnMap[this.selectedModule];
}
```

### Column-to-Property Mapping

```typescript
getColumnValue(record: any, column: string): any {
  // "Employee Name" → "employeeName"
  // "Hours Worked" → "hoursWorked"
  const key = this.convertColumnToKey(column);
  return record[key] ?? '-';
}

convertColumnToKey(column: string): string {
  return column
    .split(' ')
    .map((word, index) => {
      if (index === 0) return word.toLowerCase();
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join('');
}
```

### Result: One Table Component, 5 Module Views!

```
Input: records = [TimeSheet, TimeSheet, ...]
Input: columns = ['Employee Name', 'Date', 'Hours Worked', ...]
                    ↓
              GenericTableComponent
                    ↓
Output: <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Date</th>
              <th>Hours Worked</th>
              ...
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>2025-03-05</td>
              <td>8</td>
              ...
            </tr>
          </tbody>
        </table>
```

---

## 🎨 State Management with RxJS

### BehaviorSubject Pattern

```typescript
// In MockTrackerService

private mockData: Record<ModuleType, TrackerRecord[]> = {
  timesheet: [...],
  mail: [...],
  // ...
};

private records$ = new BehaviorSubject<Record<ModuleType, TrackerRecord[]>>(
  this.mockData
);

// When adding a record:
override addRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord> {
  const newRecord = { ...record, id: uuidv4() };
  this.mockData[moduleType].push(newRecord);
  
  // ← IMPORTANT: Notify subscribers of state change
  this.records$.next(this.mockData);
  
  return of(newRecord);
}
```

**Why BehaviorSubject?**
- ✅ Immediate state emission
- ✅ Late subscribers get last state
- ✅ Reactive UI updates
- ✅ Suitable for pub/sub pattern

---

## 🔌 HTTP Integration (When Using Real API)

### API Service Implementation

```typescript
export class ApiTrackerService extends TrackerService {
  override getRecords(moduleType: ModuleType): Observable<TrackerRecord[]> {
    return this.http.get<TrackerRecord[]>(
      `${this.apiBaseUrl}/${moduleType}`
    );
    // GET /api/timesheet → array of TimeSheet records
    // GET /api/mail → array of Mail records
  }

  override addRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord> {
    return this.http.post<TrackerRecord>(
      `${this.apiBaseUrl}/${moduleType}`,
      record
    );
    // POST /api/timesheet + body → server persists, returns created record
  }
}
```

### Observable Chaining

```typescript
// In DashboardComponent

this.trackerService
  .getRecords(this.selectedModule)
  .pipe(
    takeUntil(this.destroy$),  // Auto-unsubscribe on component destroy
    // Add more operators here if needed (filter, map, tap, etc.)
  )
  .subscribe({
    next: (records) => {
      this.records = records;
      this.loading = false;
    },
    error: (error) => {
      this.errorMessage = 'Failed to load records';
      this.loading = false;
    },
  });
```

---

## 🎯 Component Communication

### Parent-Child: Dashboard → Sidebar

```typescript
// DashboardComponent (Parent)
<app-sidebar 
  [selectedModule]="selectedModule"           // Input: pass data down
  (onModuleSelect)="onModuleSelect($event)"   // Output: listen for events
></app-sidebar>

// SidebarComponent (Child)
@Input() selectedModule: ModuleType;
@Output() onModuleSelect = new EventEmitter<ModuleType>();

onModuleSelect(module: ModuleType): void {
  this.onModuleSelect.emit(module);  // Send data to parent
}

// Parent receives event
onModuleSelect(module: ModuleType): void {
  this.selectedModule = module;
  this.loadRecords();  // Reload based on selection
}
```

---

## 📁 File Organization Strategy

### Why This Structure?

```
src/
├── app/
│   ├── services/          ← All API communication logic
│   ├── models/            ← Type definitions (TypeScript interfaces)
│   ├── components/        ← Reusable UI components (isolated)
│   ├── constants/         ← Enums, colors, mappings
│   ├── pages/             ← Page-level containers (future use)
│   ├── app.config.ts      ← Provider factory (critical file!)
│   ├── app.routes.ts      ← Routing configuration (future use)
│   └── app.ts             ← Root component
├── environments/          ← Env-specific configs
├── assets/styles/         ← Global design system
└── styles.scss           ← Global styles entry point
```

**Benefits:**
- 🎯 **Separation of Concerns**: Each folder has single responsibility
- 🔄 **Reusability**: Components don't duplicate logic
- 📦 **Maintainability**: Easy to locate feature code
- 🧪 **Testability**: Services can be tested independently

---

## 🔐 Reactive Forms Pattern

### Form Validation Rules

```typescript
// DashboardComponent

private createForm(): FormGroup {
  const fields: Record<string, any> = {
    status: ['', Validators.required],        // Must select status
    priority: ['', Validators.required],      // Must select priority
    actionItems: ['', Validators.required],   // Must enter action items
  };

  // Add module-specific fields with validation
  this.getFormFields().forEach((field) => {
    fields[field.name] = [
      '',
      field.required ? Validators.required : []
    ];
  });

  return this.fb.group(fields);
}
```

### Form State Management

```typescript
// In template
<input
  formControlName="employeeName"
  [class.error]="recordForm.get('employeeName')?.invalid && 
                 recordForm.get('employeeName')?.touched"
/>

<span class="error" 
  *ngIf="recordForm.get('employeeName')?.invalid && 
         recordForm.get('employeeName')?.touched">
  Employee Name is required
</span>

<!-- Submit button disabled if form invalid -->
<button [disabled]="!recordForm.valid">Save Record</button>
```

---

## 🌐 Environment Configuration

### Dynamic Provider & Service Selection

```typescript
// environment.ts (Development)
export const environment = {
  production: false,
  useMockApi: true,           // ← USE MOCK DATA
  apiBaseUrl: 'http://localhost:8080/api',
};

// environment.prod.ts (Production)
export const environment = {
  production: true,
  useMockApi: false,          // ← USE REAL API
  apiBaseUrl: 'https://api.production.com/api',
};

// app.config.ts
import { environment } from '../environments/environment';

// Automatically uses correct environment at build time!
```

---

## 🧹 Memory Leak Prevention

### OnDestroy & takeUntil Pattern

```typescript
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  ngOnInit() {
    this.trackerService
      .getRecords(this.selectedModule)
      .pipe(
        takeUntil(this.destroy$)  // ← Unsubscribe when component destroys
      )
      .subscribe(/* ... */);
  }

  ngOnDestroy() {
    this.destroy$.next();         // ← Trigger unsubscribe
    this.destroy$.complete();     // ← Complete the stream
  }
}
```

**Why Important?**
- ✅ Prevents memory leaks
- ✅ Stops background subscriptions
- ✅ Improves app performance
- ✅ Angular best practice

---

## 🎨 Design System Implementation

### CSS Variable Strategy

```scss
// theme.scss

:root {
  // Color Palette
  --color-primary: #1e40af;
  --color-status-completed: #10b981;
  --color-status-pending: #ef4444;
  
  // Spacing Scale
  --spacing-xs: 4px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  
  // Typography
  --font-size-base: 16px;
  --font-size-sm: 14px;
}

// Component Usage
.badge {
  background-color: var(--bg-primary);
  color: var(--color-status-completed);
  padding: var(--spacing-md);
  font-size: var(--font-size-sm);
}
```

**Advantages:**
- 🎨 **Centralized** theme management
- 🔄 **Reusable** across components
- 🌙 **Easy** to implement dark mode
- 🚀 **Performance** efficient

---

## 📈 Scalability Considerations

### Adding a New Module (e.g., "Inventory")

```typescript
// 1. Add to tracker.model.ts
export interface InventoryRecord extends TrackerRecord {
  inventoryId: string;
  itemName: string;
  quantity: number;
  warehouse: string;
}

// 2. Add to tracker.constants.ts
MODULE_DISPLAY_NAMES['inventory'] = 'Inventory';
MODULE_ICONS['inventory'] = '📦';

// 3. Add mock data to MockTrackerService
inventory: [
  { ... },
]

// 4. Add columns to DashboardComponent
getTableColumns() {
  ...
  inventory: ['Item Name', 'Quantity', 'Warehouse', 'Status', 'Priority', ...]
}

// 5. Add form fields to DashboardComponent
getFormFields() {
  ...
  inventory: [
    { name: 'itemName', label: 'Item Name', required: true },
    ...
  ]
}

// 6. Add to getRecordFromForm switch case
case 'inventory':
  return { ...baseRecord, itemName, quantity, warehouse } as InventoryRecord;
```

**That's it!** The generic table and service automatically handle it.

---

## 📊 Performance Optimization (Future Enhancements)

```typescript
// Current: Load all records
getRecords(moduleType: ModuleType): Observable<TrackerRecord[]>

// Future: Pagination
getRecords(moduleType: ModuleType, page: number, size: number)

// Future: Filtering
getRecords(moduleType: ModuleType, filter: Filter)

// Future: Caching with shareReplay
getRecords(moduleType: ModuleType): Observable<TrackerRecord[]> {
  return this.http.get<TrackerRecord[]>(`...`)
    .pipe(
      shareReplay(1)  // ← Cache for 1 second
    );
}

// Future: Search
searchRecords(moduleType: ModuleType, query: string): Observable<TrackerRecord[]>
```

---

## 🔑 Key Design Principles Applied

| Principle | Implementation |
|-----------|-----------------|
| **Single Responsibility** | Each service handles one job (Mock vs API) |
| **Open/Closed** | Open for extension (new modules), closed for modification |
| **Liskov Substitution** | MockTrackerService & ApiTrackerService are interchangeable |
| **Interface Segregation** | Components only depend on TrackerService interface |
| **Dependency Inversion** | Depends on abstract TrackerService, not implementations |
| **DRY (Don't Repeat)** | GenericTableComponent used for all 5 modules |
| **Separation of Concerns** | UI (components) ≠ Logic (services) ≠ Data (models) |

*These are from SOLID architecture principles!*

---

**Architecture Version**: 1.0  
**Last Updated**: 2025-03-05  
**Designed for**: Enterprise-grade applications  
**Best Practices**: ✅ SOLID, ✅ Angular style guide, ✅ RxJS patterns
