# 🚀 Quick Start Guide - Team Lead Tracker API

## ⚡ Get Running in 5 Minutes

### Step 1: Prerequisites
- ✅ .NET 8 SDK installed ([Download](https://dotnet.microsoft.com/en-us/download/dotnet/8.0))
- ✅ Your Excel file: `Monthly_Responsibility_Tracker.xlsx`

### Step 2: Copy Excel File
```bash
# Copy your Excel file to the API project directory
cp /path/to/Monthly_Responsibility_Tracker.xlsx TeamLeadTracker.API/
```

### Step 3: Build the API
```bash
cd TeamLeadTracker.API
dotnet build
```
Expected: `Build succeeded with X warning(s)`

### Step 4: Run the API
```bash
dotnet run
```

Expected output:
```
info: Microsoft.AspNetCore.Hosting.Diagnostics[1]
      Request starting HTTP/1.1 GET http://localhost:5000/swagger/index.html
```

### Step 5: Verify It's Working
Open in your browser:
- **Swagger UI**: http://localhost:5000/swagger/index.html
- **API Base**: http://localhost:5000/api

---

## 🧪 Test a Request

### Using cURL
```bash
# Get all timesheets
curl http://localhost:5000/api/timesheet

# Create a new timesheet
curl -X POST http://localhost:5000/api/timesheet \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "My Project",
    "startTime": "09:00:00",
    "endTime": "17:00:00",
    "totalHours": 8,
    "status": "Pending",
    "notes": "Testing API"
  }'
```

### Using Postman
1. **Create new request**
   - Method: `POST`
   - URL: `http://localhost:5000/api/timesheet`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
     ```json
     {
       "date": "2024-01-15",
       "projectName": "My Project",
       "startTime": "09:00:00",
       "endTime": "17:00:00",
       "totalHours": 8,
       "status": "Pending",
       "notes": "Testing API"
     }
     ```
   - Send ✓

2. **See the response** (201 Created with your record)

---

## 🔗 Connect Angular Frontend

### Step 1: Update Environment Config
File: `team-lead-tracker/src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api'  // ← Change this
};
```

### Step 2: Update Your Tracker Service
```typescript
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TrackerService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getTimesheet(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/timesheet`);
  }

  createTimesheet(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/timesheet`, data);
  }

  updateTimesheet(rowIndex: number, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/timesheet/${rowIndex}`, data);
  }
  
  // Repeat for: mail, task, meeting, communication, project
}
```

### Step 3: Run Angular
```bash
cd ../team-lead-tracker
npm start
```

Open: http://localhost:4200

---

## 📊 API Endpoints Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `GET` | `/api/timesheet` | Get all timesheets |
| `POST` | `/api/timesheet` | Create timesheet |
| `PUT` | `/api/timesheet/{id}` | Update timesheet |
| `GET` | `/api/mail` | Get all mails |
| `POST` | `/api/mail` | Create mail |
| `PUT` | `/api/mail/{id}` | Update mail |
| `GET` | `/api/task` | Get all tasks |
| `POST` | `/api/task` | Create task |
| `PUT` | `/api/task/{id}` | Update task |
| `GET` | `/api/meeting` | Get all meetings |
| `POST` | `/api/meeting` | Create meeting |
| `PUT` | `/api/meeting/{id}` | Update meeting |
| `GET` | `/api/communication` | Get all communications |
| `POST` | `/api/communication` | Create communication |
| `PUT` | `/api/communication/{id}` | Update communication |
| `GET` | `/api/project` | Get all projects |
| `POST` | `/api/project` | Create project |
| `PUT` | `/api/project/{id}` | Update project |

**More details**: See `API_ENDPOINTS.md`

---

## 🔧 Configuration

### Change Excel File Location
Edit `appsettings.json`:
```json
{
  "StorageSettings": {
    "TrackerFilePath": "C:/absolute/path/Monthly_Responsibility_Tracker.xlsx"
  }
}
```

### Change Port
Run with custom port:
```bash
dotnet run --urls "http://localhost:5555"
```

### Enable Debug Logging
Edit `appsettings.Development.json`:
```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Debug"
    }
  }
}
```

---

## ❌ Troubleshooting

### Error: "File not found"
**Solution**: Ensure `Monthly_Responsibility_Tracker.xlsx` is in `TeamLeadTracker.API/` or update path in `appsettings.json`

### Error: "Port 5000 already in use"
**Solution**:
```bash
# Use different port
dotnet run --urls "http://localhost:5555"

# Or kill process using port 5000
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac:
lsof -i :5000
kill -9 <PID>
```

### Error: "CORS error in Angular"
**Cause**: API not running or URL is wrong
**Solution**:
1. Verify API running: http://localhost:5000/api/timesheet
2. Check Angular `environment.ts` has correct URL
3. Restart both API and Angular

### Error: "File locked"
**Cause**: Another process has Excel file open (Excel, another API, etc.)
**Solution**: Close all other processes using the file and retry

---

## 📝 Common Tasks

### View All Data
```bash
curl http://localhost:5000/api/timesheet
curl http://localhost:5000/api/mail
curl http://localhost:5000/api/task
curl http://localhost:5000/api/meeting
curl http://localhost:5000/api/communication
curl http://localhost:5000/api/project
```

### Create a Record
```bash
curl -X POST http://localhost:5000/api/timesheet \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "My Project",
    "startTime": "09:00:00",
    "endTime": "17:00:00",
    "totalHours": 8,
    "status": "Pending",
    "notes": ""
  }'
```

### Update a Record (Row Index 0)
```bash
curl -X PUT http://localhost:5000/api/timesheet/0 \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "Updated Project",
    "startTime": "09:00:00",
    "endTime": "18:00:00",
    "totalHours": 9,
    "status": "Completed",
    "notes": "Updated"
  }'
```

---

## 🎯 Status Values (Enum)

Use these exact strings:
- `Pending`
- `InProgress`
- `Completed`
- `OnHold`
- `Cancelled`

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| `README.md` (in API folder) | Detailed technical documentation |
| `API_ENDPOINTS.md` | All endpoints with examples |
| `IMPLEMENTATION_SUMMARY.md` | Architecture & features overview |
| `DOCUMENTATION.md` | Frontend specs & requirements |

---

## ✅ Checklist

- [ ] .NET 8 SDK installed
- [ ] Excel file copied to `TeamLeadTracker.API/`
- [ ] API built successfully (`dotnet build`)
- [ ] API running (`dotnet run`)
- [ ] Swagger accessible at http://localhost:5000/swagger
- [ ] Angular `environment.ts` updated with API URL
- [ ] Angular running at http://localhost:4200
- [ ] Can create/read/update records in UI

---

## 🚀 Next Steps

1. **Customize Excel Schema** (if needed)
   - Add columns to Excel sheets
   - Update DTOs in API
   - Update AutoMapper profiles

2. **Add Authentication** (for production)
   - Implement JWT or OAuth
   - Add `[Authorize]` attributes to controllers

3. **Add Database** (instead of Excel, optional)
   - Replace `FileStorageService` with Entity Framework service
   - Use SQL Server, PostgreSQL, or similar

4. **Deploy to Production**
   - Use Docker or Azure App Service
   - Set up CI/CD pipeline (GitHub Actions, Azure DevOps)

---

## 📞 Need Help?

Check the detailed documents:
- 🔍 **Technical Details**: `TeamLeadTracker.API/README.md`
- 🔗 **API Reference**: `API_ENDPOINTS.md`
- 🏗️ **Architecture**: `IMPLEMENTATION_SUMMARY.md`

---

**Ready to go! Happy building! 🎉**

If you encounter any issues, check the Troubleshooting section above or refer to the detailed documentation.
