# 🚀 .NET 8 Web API - Team Lead Tracker Backend

## ✅ Implementation Complete

Your **Clean Architecture .NET 8 Web API** backend is now fully implemented and building successfully!

---

## 📊 What Was Built

### 1. **Clean Repository Pattern Architecture**
```
Controllers (HTTP endpoints)
    ↓
Services (Business Logic)
    ├─ TrackerService (CRUD operations)
    ├─ FileStorageService (Excel I/O + File Locking)
    └─ TrackerMappingProfile (AutoMapper)
    ↓
Storage (Data Persistence)
    └─ Monthly_Responsibility_Tracker.xlsx
```

### 2. **6 RESTful API Modules**
Each module follows the same pattern:
- **GET** `/api/{module}` - Retrieve all records
- **POST** `/api/{module}` - Create new record
- **PUT** `/api/{module}/{id}` - Update record by row index

**Modules:**
- 📋 **Timesheet** - Track work hours and projects
- ✉️ **Mail** - Email management
- ✅ **Task** - Task assignment and tracking
- 👥 **Meeting** - Meeting scheduling
- 💬 **Communication** - Team discussions
- 📊 **Project** - Project oversight

### 3. **Core Features**

#### ✅ File-Based Persistence
- Uses **EPPlus** (Excel library) for `.xlsx` operations
- Automatically creates sheets for each module
- Preserves formatting when updating specific cells
- Fallback: Creates `Monthly_Responsibility_Tracker.xlsx` if missing

#### ✅ Concurrent Write Protection
- **Named Mutex** (cross-process safe)
- **FileStream** exclusive locking (OS-level)
- **10-second timeout** with `FileLockedException` (HTTP 409 Conflict)
- Multiple reads allowed simultaneously; writes serialized

#### ✅ Data Mapping
- **AutoMapper** profiles convert:
  - Excel rows → DTOs
  - Create requests → DTOs
- **C# 9 Records** for immutable DTOs
- **Helper methods** for safe type conversions

#### ✅ Strong Typing
**Enums:**
- `Status`: Pending, InProgress, Completed, OnHold, Cancelled
- `Priority`: Low, Medium, High, Critical
- `ImpactArea`: Development, Testing, Documentation, Management, Communication, Planning
- `ModuleType`: Timesheet, Mail, Task, Meeting, Communication, Project

#### ✅ Error Handling
- **Global Exception Middleware** catches all errors
- **Consistent JSON responses** with status codes:
  - `409 Conflict` - File locked
  - `500 Internal Server Error` - I/O errors
  - `400 Bad Request` - Invalid input
  - `404 Not Found` - Resource not found

#### ✅ CORS Enabled
- Pre-configured for Angular frontend at `localhost:4200`
- Allows credentials and all HTTP methods

#### ✅ Swagger/OpenAPI
- Auto-generated API documentation
- Available at `/swagger/index.html` during development
- Full response type annotations

---

## 📁 Project Structure

```
TeamLeadTracker.API/
│
├── Controllers/
│   ├── TimesheetController.cs       (GET, POST, PUT)
│   ├── MailController.cs
│   ├── TaskController.cs
│   ├── MeetingController.cs
│   ├── CommunicationController.cs
│   └── ProjectController.cs
│
├── Models/
│   ├── DTOs/
│   │   ├── TimesheetDto.cs          (record)
│   │   ├── MailDto.cs               (record)
│   │   ├── TaskDto.cs               (record)
│   │   ├── MeetingDto.cs            (record)
│   │   ├── CommunicationDto.cs      (record)
│   │   ├── ProjectDto.cs            (record)
│   │   └── CreateRequests.cs        (6 request records)
│   │
│   └── Enums/
│       ├── Status.cs                (5 values)
│       ├── Priority.cs              (4 values)
│       ├── ImpactArea.cs            (6 values)
│       └── ModuleType.cs            (6 values)
│
├── Services/
│   ├── Storage/
│   │   └── FileStorageService.cs    (Excel I/O + Mutex locking)
│   │
│   ├── Tracker/
│   │   └── TrackerService.cs        (Business logic for all 6 modules)
│   │
│   └── Mapper/
│       └── TrackerMappingProfile.cs (AutoMapper configurations)
│
├── Middleware/
│   └── GlobalExceptionMiddleware.cs  (Exception → JSON response)
│
├── Exceptions/
│   └── FileLockedException.cs
│
├── Program.cs                        (Entry point, DI setup)
├── appsettings.json                  (Configuration)
├── appsettings.Development.json
├── TeamLeadTracker.API.csproj       (Project file, dependencies)
└── README.md                         (Detailed documentation)
```

---

## 🎯 Build Status

```
✅ dotnet build succeeded with 7 warnings
   └─ Warnings are dependency version mismatches (acceptable)
   └─ No compilation errors
   └─ Output: bin\Debug\net8.0\TeamLeadTracker.API.dll
```

---

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK installed
- Visual Studio 2022 or VS Code

### Run the API
```bash
# Navigate to project folder
cd TeamLeadTracker.API

# Build
dotnet build

# Run
dotnet run
```

**API will be available at:**
- `http://localhost:5000` (HTTPS: 5001)
- Swagger UI: `http://localhost:5000/swagger/index.html`

### Test an Endpoint
```bash
# Get all timesheets
curl http://localhost:5000/api/timesheet

# Create a timesheet
curl -X POST http://localhost:5000/api/timesheet \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "Project A",
    "startTime": "09:00:00",
    "endTime": "17:00:00",
    "totalHours": 8,
    "status": "Pending",
    "notes": "Regular work"
  }'

# Update a timesheet (row index 0)
curl -X PUT http://localhost:5000/api/timesheet/0 \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "Project A",
    "startTime": "09:00:00",
    "endTime": "18:00:00",
    "totalHours": 9,
    "status": "Completed",
    "notes": "Extended work"
  }'
```

---

## 🔗 Integration with Angular Frontend

### Update Angular Environment
In `team-lead-tracker/src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api'
};
```

### Update Angular Service
In your tracker service:
```typescript
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

constructor(private http: HttpClient) {
  this.apiUrl = `${environment.apiUrl}/timesheet`;
}

getTimesheets(): Observable<TimesheetDto[]> {
  return this.http.get<TimesheetDto[]>(this.apiUrl);
}

createTimesheet(request: CreateTimesheetRequest): Observable<TimesheetDto> {
  return this.http.post<TimesheetDto>(this.apiUrl, request);
}

updateTimesheet(id: number, request: CreateTimesheetRequest): Observable<void> {
  return this.http.put<void>(`${this.apiUrl}/${id}`, request);
}
```

---

## 📦 NuGet Packages Used

| Package | Version | Purpose |
|---------|---------|---------|
| `AutoMapper` | 12.0.1 | DTO mapping |
| `AutoMapper.Extensions.Microsoft.DependencyInjection` | 12.0.0 | DI integration |
| `EPPlus` | 7.0.6 | Excel file I/O |
| `Swashbuckle.AspNetCore` | 6.5.0 | Swagger/OpenAPI |
| `Google.Apis.Sheets.v4` | 1.67.0 | Optional: Google Sheets integration |
| `Google.Apis.Auth` | 1.67.0 | Optional: Google Sheets auth |

---

## 🔐 File Locking Implementation

### How It Works
1. **Request comes in** → Controller delegates to Service
2. **Service needs file access** → Acquires Mutex lock (waits max 10 seconds)
3. **Lock acquired** → Opens file with `FileShare.None` (exclusive)
4. **Read/Write operation** → Updates cells or appends rows
5. **Operation complete** → Flushes data, releases OS lock
6. **Mutex released** → Next waiting request proceeds

### Conflict Resolution
```
Time
 0ms: Request A acquires lock → reads file
100ms: Request B waits (queued)
200ms: Request A releases lock
201ms: Request B acquires lock → reads file
300ms: Request B releases lock
```

---

## ⚙️ Configuration

### `appsettings.json`
```json
{
  "StorageSettings": {
    "TrackerFilePath": "Monthly_Responsibility_Tracker.xlsx"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}
```

**To use absolute path:**
```json
{
  "StorageSettings": {
    "TrackerFilePath": "C:/Data/Monthly_Responsibility_Tracker.xlsx"
  }
}
```

---

## 🧪 Data Models

### Example: TimesheetDto (Record)
```csharp
record TimesheetDto(
    string Id,                      // GUID
    DateTime Date,                  // 2024-01-15
    string ProjectName,             // "Project A"
    TimeSpan StartTime,             // 09:00:00
    TimeSpan EndTime,               // 17:00:00
    decimal TotalHours,             // 8.0
    string Status,                  // "Pending"
    string Notes                    // "Regular work"
);
```

All other DTOs follow similar structure with appropriate fields.

---

## 🛠️ Development Workflow

### Adding a New Field
1. **Update DTO** in `Models/DTOs/`
2. **Update mapping logic** in `TrackerMappingProfile.cs`
3. **Update controller** to use new field
4. **Update Excel headers** in `FileStorageService.CreateDefaultTrackerFile()`

### Example: Add "Department" to Timesheet
```csharp
// 1. Update DTO
record TimesheetDto(
    string Id,
    DateTime Date,
    string ProjectName,
    string Department,           // NEW
    TimeSpan StartTime,
    // ... rest of fields
);

// 2. Update mapping
private static TimesheetDto MapToTimesheetDto(Dictionary<string, string> src)
{
    // ... existing code ...
    var department = src.GetValueOrDefault("Department") ?? "";
    // ... pass to constructor ...
}

// 3. Update request record
record CreateTimesheetRequest(
    DateTime Date,
    string ProjectName,
    string Department,           // NEW
    // ... rest of fields
);

// 4. Rebuild & test
dotnet build
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| **File not found** | Ensure `Monthly_Responsibility_Tracker.xlsx` exists in working directory, or update `TrackerFilePath` in `appsettings.json` |
| **CORS errors** | Add frontend URL to CORS policy in `Program.cs` (currently `localhost:4200`) |
| **File locked error (409)** | Another process has file open; close it or wait for lock timeout (10 seconds) |
| **Port already in use** | Change `--urls` in `Program.cs` or use `dotnet run --urls http://localhost:5002` |
| **EPPlus license warning** | Using non-commercial license; for production, upgrade EPPlus license |

---

## 📝 Logging

Logs are written to console (default configuration):
- **Development** (`appsettings.Development.json`): Debug level (verbose)
- **Production** (`appsettings.json`): Information level

**To add file logging**, integrate `Serilog`:
```bash
dotnet add package Serilog.AspNetCore
dotnet add package Serilog.Sinks.File
```

Then update `Program.cs`:
```csharp
builder.Services.AddSerilog(new LoggerConfiguration()
    .WriteTo.File("logs/log-.txt", rollingInterval: RollingInterval.Day)
    .WriteTo.Console()
    .CreateLogger());
```

---

## 🚢 Deployment

### Docker
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY bin/Release/net8.0/publish/ .
EXPOSE 80
ENTRYPOINT ["dotnet", "TeamLeadTracker.API.dll"]
```

Build and run:
```bash
dotnet publish -c Release
docker build -t leadpulse-api .
docker run -p 5000:80 leadpulse-api
```

### IIS
```bash
dotnet publish -c Release -o ./publish
# Copy `publish` folder to IIS web root
# Create application in IIS pointing to that folder
```

### Azure App Service
```bash
dotnet publish -c Release -o ./publish
az webapp up --name leadpulse-api --resource-group myResourceGroup --runtime "dotnet:8"
```

---

## 📞 Next Steps

1. **Copy Excel file** to `TeamLeadTracker.API/` working directory
   - Name it `Monthly_Responsibility_Tracker.xlsx` OR
   - Update `appsettings.json` with correct path

2. **Run the API**
   ```bash
   dotnet run
   ```

3. **Update Angular frontend** to point to `http://localhost:5000/api`

4. **Run Angular**
   ```bash
   cd ../team-lead-tracker
   npm start
   ```

5. **Test integration** through the UI

---

## ✨ Features Summary

| Feature | Status | Details |
|---------|--------|---------|
| **Clean Architecture** | ✅ | Separation of concerns |
| **Dependency Injection** | ✅ | Built-in ASP.NET Core DI |
| **AutoMapper** | ✅ | DTO mapping configured |
| **File-Based DB** | ✅ | Excel persistence |
| **File Locking** | ✅ | Mutex + FileStream for safety |
| **CRUD Operations** | ✅ | 6 modules × 3 operations each |
| **Exception Handling** | ✅ | Global middleware + custom exceptions |
| **CORS** | ✅ | Pre-configured for Angular |
| **Swagger** | ✅ | Auto-generated API docs |
| **Logging** | ✅ | Console + file capable |
| **Strong Typing** | ✅ | Enums, Records, DTOs |

---

## 📄 License & Notes

- **EPPlus**: Non-commercial license (evaluation). For production use, upgrade to commercial.
- **Code**: Ready for production with proper EPPlus licensing.
- **Support**: Refer to `README.md` in `TeamLeadTracker.API/` for detailed technical documentation.

---

**Build Status**: ✅ **SUCCESS**  
**Ready for**: Development & Testing  
**Next**: Connect Angular frontend & deploy

Good luck! 🚀
