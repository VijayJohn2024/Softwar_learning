import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import * as Papa from 'papaparse';
import { TrackerRecord, TimeSheetRecord, MailRecord, TaskRecord, MeetingRecord, ProjectRecord, CommunicationRecord, ModuleType } from '../models/tracker.model';

@Injectable()
export class GoogleSheetsService {
  // Google Sheet Export URL - Replace with your sheet ID
  private SHEET_ID = '1ZpE-Wdz_s4-8-aEVeSeEeip6qqZ45QdR';
  private sheetExportUrl = `https://docs.google.com/spreadsheets/d/${this.SHEET_ID}/export?format=csv`;

  constructor(private http: HttpClient) {}

  /**
   * Fetch data from Google Sheet as CSV
   */
  fetchSheetData(): Observable<any[]> {
    return this.http.get(this.sheetExportUrl, { responseType: 'text' }).pipe(
      map((csvData: any) => {
        return Papa.parse(csvData, {
          header: true,
          skipEmptyLines: true,
          dynamicTyping: false,
        }).data;
      }),
      catchError((error: any) => {
        console.error('Error fetching Google Sheet:', error);
        return of([]);
      })
    );
  }

  /**
   * Parse and transform sheet data into tracker records by module
   */
  parseSheetDataByModule(rawData: any[]): Record<ModuleType, TrackerRecord[]> {
    return {
      timesheet: this.parseTimesheetRecords(rawData),
      mail: this.parseMailRecords(rawData),
      task: this.parseTaskRecords(rawData),
      meeting: this.parseMeetingRecords(rawData),
      project: this.parseProjectRecords(rawData),
      communication: this.parseCommunicationRecords(rawData),
    };
  }

  /**
   * Parse Timesheet section
   */
  private parseTimesheetRecords(data: any[]): TimeSheetRecord[] {
    // Find "1. Daily Timesheet Tracking" section
    const records: TimeSheetRecord[] = [];
    let inTimesheetSection = false;

    for (const row of data) {
      if (row['Date']?.includes('Daily Timesheet')) {
        inTimesheetSection = true;
        continue;
      }

      if (inTimesheetSection && row['Date']?.trim() && !row['Date'].includes('Team Communication')) {
        if (this.isValidDate(row['Date'])) {
          const record: TimeSheetRecord = {
            id: this.generateId(),
            employeeId: row['TS'] || 'N/A',
            employeeName: row['Timesheet Submitted (Y/N)'] || 'N/A',
            date: row['Date'] || '',
            hoursWorked: parseInt(row['Hours']) || 0,
            projectName: row['Remarks'] || 'N/A',
            status: row['Follow-up Required']?.includes('Y') ? 'Pending' : 'Completed',
            priority: 'Medium',
            actionItems: row['Remarks'] || 'N/A',
            notes: row['Notes'] || '',
          };
          records.push(record);
        }
      }

      if (row['Date']?.includes('Team Communication')) {
        inTimesheetSection = false;
      }
    }

    return records;
  }

  /**
   * Parse Mail section
   */
  private parseMailRecords(data: any[]): MailRecord[] {
    const records: MailRecord[] = [];
    let inMailSection = false;

    for (const row of data) {
      if (row['Date']?.includes('Mail & Important')) {
        inMailSection = true;
        continue;
      }

      if (inMailSection && row['Date']?.trim() && !row['Date'].includes('Task &')) {
        if (this.isValidDate(row['Date'])) {
          const record: MailRecord = {
            id: this.generateId(),
            subject: row['Subject'] || 'N/A',
            sender: row['From / To']?.split('/')[0]?.trim() || 'N/A',
            recipient: row['From / To']?.split('/')[1]?.trim() || 'N/A',
            date: row['Date'] || '',
            status: row['Status'] || 'Pending',
            priority: row['Priority'] || 'Medium',
            actionItems: row['Action Needed'] || 'N/A',
            description: row['Subject'] || '',
          };
          records.push(record);
        }
      }

      if (row['Date']?.includes('Task &')) {
        inMailSection = false;
      }
    }

    return records;
  }

  /**
   * Parse Task section
   */
  private parseTaskRecords(data: any[]): TaskRecord[] {
    const records: TaskRecord[] = [];
    let inTaskSection = false;

    for (const row of data) {
      if (row['Task Title']?.includes('Task & Responsibility')) {
        inTaskSection = true;
        continue;
      }

      if (inTaskSection && row['Task Title']?.trim() && !row['Task Title'].includes('New Information')) {
        const record: TaskRecord = {
          id: this.generateId(),
          taskName: row['Task Title'] || 'N/A',
          assignedTo: row['Assigned To'] || 'N/A',
          dueDate: row['Due Date'] || '',
          status: row['Status'] || 'Pending',
          priority: row['Priority'] || 'Medium',
          actionItems: row['Notes'] || 'N/A',
          description: row['Notes'] || '',
        };
        records.push(record);
      }

      if (row['Task Title']?.includes('New Information')) {
        inTaskSection = false;
      }
    }

    return records;
  }

  /**
   * Parse Team Communication section
   */
  private parseMeetingRecords(data: any[]): MeetingRecord[] {
    const records: MeetingRecord[] = [];
    let inMeetingSection = false;

    for (const row of data) {
      if (row['Date']?.includes('Team Communication')) {
        inMeetingSection = true;
        continue;
      }

      if (inMeetingSection && row['Date']?.trim() && !row['Date'].includes('Mail &')) {
        if (this.isValidDate(row['Date'])) {
          const record: MeetingRecord = {
            id: this.generateId(),
            meetingTitle: row['Discussion Topic'] || 'Team Sync',
            attendees: row['Team Members Involved'] || 'Team',
            meetingDate: row['Date'] || '',
            duration: 60,
            status: row['Status'] || 'Pending',
            priority: row['Priority'] || 'Medium',
            actionItems: row['Action Items/ '] || 'N/A',
            notes: row['Action Items/ '] || '',
          };
          records.push(record);
        }
      }

      if (row['Date']?.includes('Mail &')) {
        inMeetingSection = false;
      }
    }

    return records;
  }

  /**
   * Parse Project section
   */
  private parseProjectRecords(data: any[]): ProjectRecord[] {
    // For now, return empty or generate from task data
    const records: ProjectRecord[] = [];

    // Sample project tracking data
    records.push({
      id: this.generateId(),
      projectName: 'Team Lead Tracker Application',
      projectManager: 'Team Lead',
      startDate: '2025-01-01',
      endDate: '2025-12-31',
      status: 'In Progress',
      priority: 'High',
      actionItems: 'Develop and deploy application',
      budget: 100000,
    });

    return records;
  }

  /**
   * Parse Team Communication & Coordination section
   */
  private parseCommunicationRecords(data: any[]): CommunicationRecord[] {
    const records: CommunicationRecord[] = [];
    let inCommunicationSection = false;

    for (const row of data) {
      if (row['Date']?.includes('Team Communication')) {
        inCommunicationSection = true;
        continue;
      }

      if (inCommunicationSection && row['Date']?.trim() && !row['Date'].includes('Mail &')) {
        if (this.isValidDate(row['Date'])) {
          const record: CommunicationRecord = {
            id: this.generateId(),
            date: row['Date'] || '',
            day: row['Day'] || '',
            discussionTopic: row['Discussion Topic'] || 'N/A',
            teamMembersInvolved: row['Team Members Involved'] || 'N/A',
            actionItems: row['Action Items/ '] || 'N/A',
            deadline: row['Deadline'] || '',
            status: row['Status'] || 'Pending',
            priority: this.extractPriority(row['Status']),
            notes: row['Discussion Topic'] || '',
          };
          records.push(record);
        }
      }

      if (row['Date']?.includes('Mail &')) {
        inCommunicationSection = false;
      }
    }

    return records;
  }

  /**
   * Validate date format (YYYY-MM-DD or DD/MM/YYYY)
   */
  private isValidDate(dateString: string): boolean {
    if (!dateString) return false;
    const patterns = [/^\d{2}\/\d{2}\/\d{4}$/, /^\d{4}-\d{2}-\d{2}$/];
    return patterns.some((pattern) => pattern.test(dateString.trim()));
  }

  /**
   * Extract priority from status or text
   */
  private extractPriority(text: string): 'High' | 'Medium' | 'Low' {
    if (!text) return 'Medium';
    const lower = text.toLowerCase();
    if (lower.includes('high')) return 'High';
    if (lower.includes('low')) return 'Low';
    return 'Medium';
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
