# .NET 8 Web API - Team Lead Tracker Backend

## Overview
This is a **clean architecture .NET 8 Web API** backend for the LeadPulse Team Lead Tracker. It provides RESTful endpoints for managing 6 tracker modules (Timesheet, Mail, Task, Meeting, Communication, Project) with Excel file-based persistence and concurrent write protection.

## ✨ Features

### Architecture
- ✅ **Clean Repository Pattern**: Separation of concerns (Controllers → Services → Storage)
- ✅ **Dependency Injection**: ASP.NET Core built-in DI with Scoped lifetime
- ✅ **AutoMapper**: DTOs and domain model mapping
- ✅ **Global Exception Handling**: Middleware for consistent error responses
- ✅ **CORS Enabled**: Pre-configured for Angular frontend (localhost:4200)

### File Storage
- ✅ **Excel (.xlsx) Persistence**: EPPlus library for read/write operations
- ✅ **File Locking**: Named Mutex + FileStream to prevent concurrent write corruption
- ✅ **Dynamic Sheet Management**: Automatically creates sheets for each module
- ✅ **Preserves Formatting**: Only updates specific cells (no full sheet rewrites)

### API Endpoints (Per Module)
```
GET    /api/timesheet       → Get all timesheets
POST   /api/timesheet       → Create new timesheet
PUT    /api/timesheet/{id}  → Update timesheet by row index

GET    /api/mail            → Get all mails
POST   /api/mail            → Create new mail
PUT    /api/mail/{id}       → Update mail by row index

GET    /api/task            → Get all tasks
POST   /api/task            → Create new task
PUT    /api/task/{id}       → Update task by row index

GET    /api/meeting         → Get all meetings
POST   /api/meeting         → Create new meeting
PUT    /api/meeting/{id}    → Update meeting by row index

GET    /api/communication   → Get all communications
POST   /api/communication   → Create new communication
PUT    /api/communication/{id} → Update communication by row index

GET    /api/project         → Get all projects
POST   /api/project         → Create new project
PUT    /api/project/{id}    → Update project by row index
```

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK
- Visual Studio 2022 / VS Code

### Build
```bash
cd TeamLeadTracker.API
dotnet build
```

### Run
```bash
dotnet run
```
API will be available at: `http://localhost:5000`
Swagger UI: `http://localhost:5000/swagger/index.html`

## 📁 Project Structure
```
TeamLeadTracker.API/
├── Controllers/           # HTTP endpoint handlers
│   ├── TimesheetController.cs
│   ├── MailController.cs
│   ├── TaskController.cs
│   ├── MeetingController.cs
│   ├── CommunicationController.cs
│   └── ProjectController.cs
│
├── Models/
│   ├── DTOs/             # Data Transfer Objects
│   │   ├── TimesheetDto.cs
│   │   ├── MailDto.cs
│   │   ├── TaskDto.cs
│   │   ├── MeetingDto.cs
│   │   ├── CommunicationDto.cs
│   │   ├── ProjectDto.cs
│   │   └── CreateRequests.cs
│   ├── Enums/            # Strongly-typed enums
│   │   ├── Status.cs
│   │   ├── Priority.cs
│   │   ├── ImpactArea.cs
│   │   └── ModuleType.cs
│
├── Services/
│   ├── Storage/          # File I/O with locking
│   │   └── FileStorageService.cs
│   ├── Tracker/          # Business logic
│   │   └── TrackerService.cs
│   └── Mapper/           # AutoMapper profiles
│       └── TrackerMappingProfile.cs
│
├── Middleware/
│   └── GlobalExceptionMiddleware.cs  # Exception handling
│
├── Exceptions/
│   └── FileLockedException.cs
│
├── Program.cs            # Entry point & DI config
├── appsettings.json      # Configuration
├── appsettings.Development.json
└── TeamLeadTracker.API.csproj
```

## 🔧 Configuration

### `appsettings.json`
```json
{
  "StorageSettings": {
    "TrackerFilePath": "Monthly_Responsibility_Tracker.xlsx"
  }
}
```

Modify `TrackerFilePath` to point to your Excel file location.

## 📦 NuGet Dependencies
- **AutoMapper**: 12.0.1 - Object-to-object mapping
- **EPPlus**: 7.0.6 - Excel file I/O (Non-commercial license)
- **Swashbuckle.AspNetCore**: 6.4.6 - Swagger/OpenAPI
- **Google.Apis.Sheets.v4**: 1.66.0.3282 - (Optional) Google Sheets integration

## 🔐 File Locking Strategy

To prevent data corruption during concurrent writes:

1. **Named Mutex**: One mutex per module (cross-process safe)
2. **FileStream Lock**: OS-level exclusive lock on file
3. **Timeout**: 10-second wait before throwing `FileLockedException`
4. **Response**: Returns HTTP 409 Conflict if file is locked

### Example Flow
```csharp
// Request 1: POST /api/timesheet (creates)
// Request 2: POST /api/timesheet (queued, waits for lock)
// Request 1 completes → Lock released
// Request 2 acquires lock → Writes to file
```

## 🧬 Data Models

All records (DTOs) follow C# 9+ record syntax for immutability:

### TimesheetDto
```csharp
record TimesheetDto(
    string Id,
    DateTime Date,
    string ProjectName,
    TimeSpan StartTime,
    TimeSpan EndTime,
    decimal TotalHours,
    string Status,
    string Notes
);
```

Similar structures for Mail, Task, Meeting, Communication, and Project.

## 🔄 Integration with Angular Frontend

The frontend (in `../team-lead-tracker/`) expects:

1. **Base URL**: `http://localhost:5000` (configurable in `environment.ts`)
2. **Response Format**: JSON arrays of DTOs
3. **CORS**: Pre-configured to allow `localhost:4200`

### Update Frontend Config
In `team-lead-tracker/src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api'
};
```

Then in your service:
```typescript
constructor(private http: HttpClient) {
  this.apiUrl = environment.apiUrl;
}

getTimesheets(): Observable<TimesheetDto[]> {
  return this.http.get<TimesheetDto[]>(`${this.apiUrl}/timesheet`);
}
```

## 🛠 Development Notes

### Adding a New Module
1. Create `CreateXyzRequest` record in `Models/DTOs/`
2. Create `XyzDto` record in `Models/DTOs/`
3. Add mapping in `TrackerMappingProfile.cs`
4. Add service methods in `ITrackerService` / `TrackerService`
5. Create `XyzController.cs`
6. Add worksheet name to `FileStorageService.CreateDefaultTrackerFile()`

### Testing with cURL
```bash
# Get all timesheets
curl http://localhost:5000/api/timesheet

# Create timesheet
curl -X POST http://localhost:5000/api/timesheet \
  -H "Content-Type: application/json" \
  -d '{"date":"2024-01-15","projectName":"Project A","startTime":"09:00:00","endTime":"17:00:00","totalHours":8,"status":"Pending","notes":""}'

# Update timesheet (row index 0)
curl -X PUT http://localhost:5000/api/timesheet/0 \
  -H "Content-Type: application/json" \
  -d '{"date":"2024-01-15","projectName":"Project A","startTime":"09:00:00","endTime":"17:00:00","totalHours":8,"status":"Completed","notes":"Updated"}'
```

## 📝 Logging
Configured via `appsettings.json`:
- **Development**: Debug level (verbose)
- **Production**: Information level (normal)

Logs are written to console by default. Configure file logging via `Serilog` if needed.

## ⚠️ Important Notes

1. **EPPlus License**: Currently using `NonCommercial` context. For production, ensure proper licensing.
2. **File Path**: Excel file should be in the application's working directory or use absolute paths.
3. **Concurrent Reads**: Multiple simultaneous reads are allowed (FileShare.Read).
4. **Concurrent Writes**: Serialized via Mutex; clients will receive 409 Conflict if file is locked.

## 🚢 Deployment

### IIS
```bash
dotnet publish -c Release
# Copy published files to IIS web root
```

### Docker
```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY /bin/Release/net8.0/publish .
EXPOSE 5000
ENTRYPOINT ["dotnet", "TeamLeadTracker.API.dll"]
```

### Azure App Service
```bash
dotnet publish -c Release -o ./publish
az webapp up --name leadpulse-api --resource-group myGroup
```

## 🐛 Troubleshooting

### File Not Found
- Ensure `Monthly_Responsibility_Tracker.xlsx` exists in the working directory
- Or update `StorageSettings:TrackerFilePath` in `appsettings.json`

### CORS Errors
- Check that Angular app is running on `localhost:4200`
- Add additional origins to CORS policy in `Program.cs` if needed

### File Locked Errors
- Ensure no other process has the Excel file open
- Increase timeout in `FileStorageService` if experiencing contention

## 📞 Support
For issues or questions, refer to the `DOCUMENTATION.md` in the parent directory.
