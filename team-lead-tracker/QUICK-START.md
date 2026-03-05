# Quick Start Guide - Team Lead Tracker

## 🎯 In 3 Steps

### Step 1: Navigate to Project
```bash
cd team-lead-tracker
```

### Step 2: Start Development Server
```bash
ng serve --open
```
The app automatically opens at `http://localhost:4200`

### Step 3: Test the Features
1. Select "TimeSheet" from the sidebar (📋)
2. Click "+ Add New Record"
3. Fill the form fields:
   - Employee ID: EMP003
   - Employee Name: Your Name
   - Date: Select today
   - Hours Worked: 8
   - Project Name: My Project
   - Status: Select "Pending"
   - Priority: Select "High"
   - Action Items: "Complete this task"
4. Click "Save Record"
5. Watch the table update with your new record!

---

## 🔄 Switch Between Mock & Real API

### Use Mock Data (Default - for Development)
**File**: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  useMockApi: true,    // ✅ This uses mock data
  apiBaseUrl: 'http://localhost:8080/api',
};
```

### Use Real API (When Backend is Ready)
**File**: `src/environments/environment.ts`
```typescript
export const environment = {
  production: false,
  useMockApi: false,   // ✅ This uses real API
  apiBaseUrl: 'http://localhost:8080/api',
};
```

**Note**: After changing this setting, the dev server will automatically recompile!

### Production Build
```bash
# This automatically uses environment.prod.ts
ng build --configuration production

# Outputs to: dist/team-lead-tracker/
```

---

## 📊 What Each Module Contains

### Each module has pre-loaded mock data:

| Module | Records | Fields |
|--------|---------|--------|
| **TimeSheet** 📋 | 2 | EmpID, Name, Date, Hours, Project, Status, Priority, Actions |
| **Mail** ✉️ | 2 | Subject, Sender, Recipient, Date, Status, Priority, Actions |
| **Task** ✅ | 2 | Name, Assigned To, Due Date, Status, Priority, Actions |
| **Meeting** 👥 | 2 | Title, Attendees, Date, Duration, Status, Priority, Actions |
| **Project** 📊 | 2 | Name, Manager, Start/End Date, Status, Priority, Budget, Actions |

Click on any module in the sidebar to see its data!

---

## 🎨 UI Features

### Sidebar Navigation
- 5 module buttons with emojis
- Blue background (#1e40af)
- Active state indicator
- Fixed position on left

### Main Content Area
- Header with module title
- "Add New Record" button
- Dynamic table showing records
- Edit (✏️) and Delete (🗑️) buttons per row

### Status & Priority Badges
- **Completed** 🟢 - Green badge
- **Pending** 🔴 - Red badge
- **In Progress** 🟠 - Amber badge
- **Priority High** 🔴 - Red badge
- **Priority Medium** 🟠 - Amber badge
- **Priority Low** ⚪ - Gray badge

### Reactive Forms
- Required fields marked with *
- Real-time validation
- Status & Priority dropdowns
- Textarea for Action Items
- Success/error messages

---

## 🌐 API Endpoints (When Backend Ready)

Connect your Spring Boot API by setting these endpoints:

```
/api/timesheet
/api/mail
/api/task
/api/meeting
/api/project
```

Each endpoint should support:
- `GET /api/{module}` - Get all records
- `GET /api/{module}/{id}` - Get single record
- `POST /api/{module}` - Create record
- `PUT /api/{module}/{id}` - Update record
- `DELETE /api/{module}/{id}` - Delete record

Example response:
```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "employeeId": "EMP001",
  "employeeName": "John Doe",
  "date": "2025-03-05",
  "hoursWorked": 8,
  "projectName": "Project A",
  "status": "Completed",
  "priority": "High",
  "actionItems": "Complete backend API",
  "notes": "Finished all tasks"
}
```

---

## 🛠️ Development Commands

```bash
# Start dev server
ng serve

# Build for production
ng build --configuration production

# Run tests (when configured)
ng test

# Run e2e tests (when configured)
ng e2e

# Format code
ng lint
```

---

## 📂 Key Files to Know

| File | Purpose |
|------|---------|
| `src/environments/environment.ts` | Dev config - toggle Mock/API |
| `src/app/app.config.ts` | Provider factory for service injection |
| `src/app/components/dashboard/` | Main container component |
| `src/app/services/tracker.service.ts` | Abstract service interface |
| `src/app/services/mock-tracker.service.ts` | Mock data implementation |
| `src/app/services/api-tracker.service.ts` | HTTP API implementation |
| `src/assets/styles/theme.scss` | Design system & CSS variables |
| `src/app/constants/tracker.constants.ts` | Enum mappings & colors |

---

## ✨ What's Working

✅ All 5 modules with correct data models  
✅ Sidebar navigation  
✅ Dynamic table by module  
✅ Add new record form with validation  
✅ Status & Priority color badges  
✅ Delete records with confirmation  
✅ Reactive forms with proper validation  
✅ Mock data pre-populated  
✅ Ready for real API integration  
✅ Fully responsive design  
✅ CSS variables for theming  

---

## 🚀 Next Steps

1. **Setup Spring Boot Backend**: Create Java API with the endpoints above
2. **Update API URL**: Change `environment.ts` apiBaseUrl to your backend
3. **Set useMockApi: false**: Switch from mock to real API
4. **Test End-to-End**: Add/edit/delete records via actual database

---

## 💡 Pro Tips

**Tip 1**: Keep mock data for testing during development
```bash
useMockApi: true  # Always this in dev
```

**Tip 2**: Use browser DevTools (F12) to check network calls when using real API

**Tip 3**: All form changes automatically validate in real-time

**Tip 4**: Delete shows a confirmation dialog to prevent accidents

**Tip 5**: The UI auto-refreshes after add/delete operations

---

## 📞 Common Questions

**Q: Can I use this without a backend?**  
A: Yes! Keep `useMockApi: true` and use mock data.

**Q: How do I connect my API?**  
A: Set `useMockApi: false` and update `apiBaseUrl` in environment.ts

**Q: What if I want to customize colors?**  
A: Edit `src/assets/styles/theme.scss` CSS variables

**Q: How do I add more modules?**  
A: Add to `TRACKER_CONSTANTS` and create new model interface

**Q: Can I deploy this?**  
A: Yes! Run `ng build --configuration production` and deploy the `dist/` folder

---

## 🎉 You're All Set!

Your Team Lead Tracker is ready to use. Start by clicking on modules in the sidebar and adding some records!

**Happy Tracking!** 📊
