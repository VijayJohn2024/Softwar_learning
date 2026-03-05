# API Endpoints Reference

## Base URL
```
http://localhost:5000/api
```

---

## 📋 TIMESHEET API

### Get All Timesheets
```http
GET /api/timesheet
Accept: application/json
```

**Response:** `200 OK`
```json
[
  {
    "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "date": "2024-01-15",
    "projectName": "Project A",
    "startTime": "09:00:00",
    "endTime": "17:00:00",
    "totalHours": 8.0,
    "status": "Pending",
    "notes": "Regular work"
  }
]
```

### Create Timesheet
```http
POST /api/timesheet
Content-Type: application/json

{
  "date": "2024-01-15",
  "projectName": "Project A",
  "startTime": "09:00:00",
  "endTime": "17:00:00",
  "totalHours": 8,
  "status": "Pending",
  "notes": "Regular work"
}
```

**Response:** `201 Created`
```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "date": "2024-01-15",
  "projectName": "Project A",
  "startTime": "09:00:00",
  "endTime": "17:00:00",
  "totalHours": 8.0,
  "status": "Pending",
  "notes": "Regular work"
}
```

### Update Timesheet
```http
PUT /api/timesheet/0
Content-Type: application/json

{
  "date": "2024-01-15",
  "projectName": "Project A",
  "startTime": "09:00:00",
  "endTime": "18:00:00",
  "totalHours": 9,
  "status": "Completed",
  "notes": "Extended work"
}
```

**Response:** `204 No Content`

---

## ✉️ MAIL API

### Get All Mails
```http
GET /api/mail
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "from": "john@company.com",
    "to": "team@company.com",
    "subject": "Project Update",
    "date": "2024-01-15",
    "status": "Pending",
    "priority": "High",
    "body": "Please review the latest changes..."
  }
]
```

### Create Mail
```http
POST /api/mail
Content-Type: application/json

{
  "from": "john@company.com",
  "to": "team@company.com",
  "subject": "Project Update",
  "date": "2024-01-15",
  "status": "Pending",
  "priority": "High",
  "body": "Please review the latest changes..."
}
```

**Response:** `201 Created`

### Update Mail
```http
PUT /api/mail/0
Content-Type: application/json

{
  "from": "john@company.com",
  "to": "team@company.com",
  "subject": "Project Update - Resolved",
  "date": "2024-01-15",
  "status": "Completed",
  "priority": "High",
  "body": "Issue has been resolved."
}
```

**Response:** `204 No Content`

---

## ✅ TASK API

### Get All Tasks
```http
GET /api/task
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "taskName": "Code Review",
    "assignedTo": "Alice",
    "dueDate": "2024-01-20",
    "priority": "High",
    "status": "InProgress",
    "completionDate": null
  }
]
```

### Create Task
```http
POST /api/task
Content-Type: application/json

{
  "taskName": "Code Review",
  "assignedTo": "Alice",
  "dueDate": "2024-01-20",
  "priority": "High",
  "status": "Pending",
  "completionDate": null
}
```

**Response:** `201 Created`

### Update Task
```http
PUT /api/task/0
Content-Type: application/json

{
  "taskName": "Code Review",
  "assignedTo": "Alice",
  "dueDate": "2024-01-20",
  "priority": "High",
  "status": "Completed",
  "completionDate": "2024-01-18"
}
```

**Response:** `204 No Content`

---

## 👥 MEETING API

### Get All Meetings
```http
GET /api/meeting
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "date": "2024-01-16",
    "meetingTitle": "Team Standup",
    "attendees": "John, Alice, Bob",
    "startTime": "10:00:00",
    "endTime": "10:30:00",
    "location": "Conference Room A",
    "agenda": "Daily updates and blockers",
    "status": "Completed"
  }
]
```

### Create Meeting
```http
POST /api/meeting
Content-Type: application/json

{
  "date": "2024-01-16",
  "meetingTitle": "Team Standup",
  "attendees": "John, Alice, Bob",
  "startTime": "10:00:00",
  "endTime": "10:30:00",
  "location": "Conference Room A",
  "agenda": "Daily updates and blockers",
  "status": "Pending"
}
```

**Response:** `201 Created`

### Update Meeting
```http
PUT /api/meeting/0
Content-Type: application/json

{
  "date": "2024-01-16",
  "meetingTitle": "Team Standup",
  "attendees": "John, Alice, Bob, Charlie",
  "startTime": "10:00:00",
  "endTime": "10:45:00",
  "location": "Conference Room A",
  "agenda": "Daily updates and blockers - extended",
  "status": "Completed"
}
```

**Response:** `204 No Content`

---

## 💬 COMMUNICATION API

### Get All Communications
```http
GET /api/communication
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "date": "2024-01-15",
    "day": "Monday",
    "discussionTopic": "Q1 Planning",
    "teamMembersInvolved": "Engineering, Product",
    "deadline": "2024-01-20",
    "status": "InProgress"
  }
]
```

### Create Communication
```http
POST /api/communication
Content-Type: application/json

{
  "date": "2024-01-15",
  "day": "Monday",
  "discussionTopic": "Q1 Planning",
  "teamMembersInvolved": "Engineering, Product",
  "deadline": "2024-01-20",
  "status": "Pending"
}
```

**Response:** `201 Created`

### Update Communication
```http
PUT /api/communication/0
Content-Type: application/json

{
  "date": "2024-01-15",
  "day": "Monday",
  "discussionTopic": "Q1 Planning - Updated",
  "teamMembersInvolved": "Engineering, Product, Design",
  "deadline": "2024-01-22",
  "status": "Completed"
}
```

**Response:** `204 No Content`

---

## 📊 PROJECT API

### Get All Projects
```http
GET /api/project
```

**Response:** `200 OK`
```json
[
  {
    "id": "uuid",
    "projectName": "Mobile App Redesign",
    "projectManager": "John",
    "startDate": "2024-01-01",
    "targetEndDate": "2024-03-31",
    "status": "InProgress",
    "progress": 45.0,
    "budget": 50000.0,
    "actualCost": 22500.0
  }
]
```

### Create Project
```http
POST /api/project
Content-Type: application/json

{
  "projectName": "Mobile App Redesign",
  "projectManager": "John",
  "startDate": "2024-01-01",
  "targetEndDate": "2024-03-31",
  "status": "Pending",
  "progress": 0,
  "budget": 50000,
  "actualCost": 0
}
```

**Response:** `201 Created`

### Update Project
```http
PUT /api/project/0
Content-Type: application/json

{
  "projectName": "Mobile App Redesign",
  "projectManager": "John",
  "startDate": "2024-01-01",
  "targetEndDate": "2024-04-15",
  "status": "InProgress",
  "progress": 65,
  "budget": 50000,
  "actualCost": 32500
}
```

**Response:** `204 No Content`

---

## 🔧 Status Codes

| Code | Meaning | Scenario |
|------|---------|----------|
| `200 OK` | Success | GET request succeeded |
| `201 Created` | Created | POST request created new resource |
| `204 No Content` | Success | PUT/DELETE succeeded, no body to return |
| `400 Bad Request` | Invalid input | Malformed request or validation failure |
| `404 Not Found` | Not found | Resource doesn't exist |
| `409 Conflict` | File locked | Excel file is locked by another process |
| `500 Internal Server Error` | Server error | Unexpected exception |

---

## 🔐 Status Values

```
Pending
InProgress
Completed
OnHold
Cancelled
```

---

## 🎯 Priority Values

```
Low
Medium
High
Critical
```

---

## 📝 Notes

1. **Row Index**: The `{id}` parameter in PUT requests is the **0-based row index** in the Excel sheet (excluding header)
2. **Dates**: Use ISO 8601 format (YYYY-MM-DD)
3. **Times**: Use HH:MM:SS format or TimeSpan format
4. **IDs**: Auto-generated as GUID when creating records
5. **File Locking**: If file is locked, wait a few seconds and retry
6. **CORS**: Enabled for `localhost:4200`

---

## 🧪 Example: Full Create & Update Flow

```bash
# 1. Create a timesheet
curl -X POST http://localhost:5000/api/timesheet \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "Project A",
    "startTime": "09:00:00",
    "endTime": "17:00:00",
    "totalHours": 8,
    "status": "Pending",
    "notes": "First entry"
  }'

# Response includes ID: f47ac10b-58cc-4372-a567-0e02b2c3d479

# 2. Get all timesheets
curl http://localhost:5000/api/timesheet

# Response shows array with 1 item at row index 0

# 3. Update the timesheet (use row index 0)
curl -X PUT http://localhost:5000/api/timesheet/0 \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2024-01-15",
    "projectName": "Project A",
    "startTime": "09:00:00",
    "endTime": "18:00:00",
    "totalHours": 9,
    "status": "Completed",
    "notes": "Updated entry"
  }'

# Response: 204 No Content (success)
```

---

## 🎯 Angular Service Integration

```typescript
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TimesheetService {
  private apiUrl = 'http://localhost:5000/api/timesheet';

  constructor(private http: HttpClient) {}

  getAll(): Observable<TimesheetDto[]> {
    return this.http.get<TimesheetDto[]>(this.apiUrl);
  }

  create(request: CreateTimesheetRequest): Observable<TimesheetDto> {
    return this.http.post<TimesheetDto>(this.apiUrl, request);
  }

  update(rowIndex: number, request: CreateTimesheetRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${rowIndex}`, request);
  }
}
```

---

**Last Updated**: 2024  
**Version**: 1.0.0  
**Status**: Production Ready
