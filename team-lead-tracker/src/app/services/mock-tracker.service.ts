import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { TrackerService } from './tracker.service';
import { GoogleSheetsService } from './google-sheets.service';
import { TrackerRecord, ModuleType, TimeSheetRecord, MailRecord, TaskRecord, MeetingRecord, ProjectRecord, CommunicationRecord } from '../models/tracker.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MockTrackerService extends TrackerService {
  private googleSheetsService = inject(GoogleSheetsService);
  
  private mockData: Record<ModuleType, TrackerRecord[]> = {
    timesheet: [],
    mail: [],
    task: [],
    meeting: [],
    communication: [],
    project: [],
  };

  private records$ = new BehaviorSubject<Record<ModuleType, TrackerRecord[]>>(this.mockData);
  private initialized = false;

  constructor() {
    super();
    this.initializeData();
  }

  /**
   * Initialize data from Google Sheets
   */
  private initializeData(): void {
    this.googleSheetsService.fetchSheetData().subscribe((rawData: any) => {
      try {
        this.mockData = this.googleSheetsService.parseSheetDataByModule(rawData);
        this.records$.next(this.mockData);
        this.initialized = true;
        console.log('✅ Data loaded from Google Sheets');
      } catch (error) {
        console.error('Error parsing sheet data:', error);
        this.loadFallbackData();
      }
    });
  }

  /**
   * Load fallback demo data if Google Sheets fails
   */
  private loadFallbackData(): void {
    this.mockData = {
      timesheet: [
        {
          id: uuidv4(),
          employeeId: 'EMP001',
          employeeName: 'John Doe',
          date: '2025-03-05',
          hoursWorked: 8,
          projectName: 'Project A',
          status: 'Completed',
          priority: 'High',
          actionItems: 'Complete backend API',
          notes: 'Finished all tasks',
        } as TimeSheetRecord,
        {
          id: uuidv4(),
          employeeId: 'EMP002',
          employeeName: 'Jane Smith',
          date: '2025-03-05',
          hoursWorked: 6,
          projectName: 'Project B',
          status: 'In Progress',
          priority: 'Medium',
          actionItems: 'UI components',
          notes: 'Working on table component',
        } as TimeSheetRecord,
      ],
      mail: [
        {
          id: uuidv4(),
          subject: 'Project Update Required',
          sender: 'manager@company.com',
          recipient: 'team@company.com',
          date: '2025-03-05',
          status: 'Pending',
          priority: 'High',
          actionItems: 'Send project update',
        } as MailRecord,
        {
          id: uuidv4(),
          subject: 'Meeting Scheduled',
          sender: 'hr@company.com',
          recipient: 'employees@company.com',
          date: '2025-03-04',
          status: 'Completed',
          priority: 'Low',
          actionItems: 'No action needed',
        } as MailRecord,
      ],
      task: [
        {
          id: uuidv4(),
          taskName: 'Setup Database',
          assignedTo: 'John Doe',
          dueDate: '2025-03-10',
          status: 'In Progress',
          priority: 'High',
          actionItems: 'Configure PostgreSQL',
        } as TaskRecord,
        {
          id: uuidv4(),
          taskName: 'Write Documentation',
          assignedTo: 'Jane Smith',
          dueDate: '2025-03-15',
          status: 'Pending',
          priority: 'Medium',
          actionItems: 'Document API endpoints',
        } as TaskRecord,
      ],
      meeting: [
        {
          id: uuidv4(),
          meetingTitle: 'Sprint Planning',
          attendees: 'Team Lead, Developers',
          meetingDate: '2025-03-05',
          duration: 60,
          status: 'Completed',
          priority: 'High',
          actionItems: 'Discuss sprint goals',
        } as MeetingRecord,
        {
          id: uuidv4(),
          meetingTitle: 'Code Review',
          attendees: 'Senior Developers',
          meetingDate: '2025-03-07',
          duration: 45,
          status: 'Pending',
          priority: 'Medium',
          actionItems: 'Review PRs',
        } as MeetingRecord,
      ],
      project: [
        {
          id: uuidv4(),
          projectName: 'Team Lead Tracker',
          projectManager: 'John Manager',
          startDate: '2025-01-15',
          endDate: '2025-06-30',
          status: 'In Progress',
          priority: 'High',
          actionItems: 'Complete UI and API',
          budget: 50000,
        } as ProjectRecord,
        {
          id: uuidv4(),
          projectName: 'Mobile App',
          projectManager: 'Jane Manager',
          startDate: '2025-02-01',
          endDate: '2025-08-31',
          status: 'Pending',
          priority: 'Medium',
          actionItems: 'Design and development',
          budget: 75000,
        } as ProjectRecord,
      ],
      communication: [
        {
          id: uuidv4(),
          date: '2025-03-07',
          day: 'Saturday',
          discussionTopic: 'Conduct mock interviews',
          teamMembersInvolved: 'Jothika & Kishore',
          actionItems: 'Prepare interview questions',
          deadline: '2025-03-07',
          status: 'Pending',
          priority: 'High',
        } as CommunicationRecord,
        {
          id: uuidv4(),
          date: '2025-03-05',
          day: 'Thursday',
          discussionTopic: 'Sprint retrospective',
          teamMembersInvolved: 'Development Team',
          actionItems: 'Document lessons learned',
          deadline: '2025-03-05',
          status: 'Completed',
          priority: 'Medium',
        } as CommunicationRecord,
      ],
    };
    this.records$.next(this.mockData);
    console.log('⚠️ Using fallback data');
  }

  override getRecords(moduleType: ModuleType): Observable<TrackerRecord[]> {
    return of(this.mockData[moduleType] || []);
  }

  override addRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord> {
    const newRecord = { ...record, id: uuidv4() };
    this.mockData[moduleType].push(newRecord);
    this.records$.next(this.mockData);
    console.log(`✅ Record added to ${moduleType}`);
    return of(newRecord);
  }

  override updateRecord(moduleType: ModuleType, record: TrackerRecord): Observable<TrackerRecord> {
    const index = this.mockData[moduleType].findIndex((r) => r.id === record.id);
    if (index !== -1) {
      this.mockData[moduleType][index] = record;
      this.records$.next(this.mockData);
      console.log(`✅ Record updated in ${moduleType}`);
    }
    return of(record);
  }

  override deleteRecord(moduleType: ModuleType, recordId: string): Observable<void> {
    this.mockData[moduleType] = this.mockData[moduleType].filter((r) => r.id !== recordId);
    this.records$.next(this.mockData);
    console.log(`✅ Record deleted from ${moduleType}`);
    return of(void 0);
  }

  override getRecordById(moduleType: ModuleType, recordId: string): Observable<TrackerRecord | null> {
    const record = this.mockData[moduleType].find((r) => r.id === recordId) || null;
    return of(record);
  }
}

