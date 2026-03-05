import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

import { TrackerService } from '../../services/tracker.service';
import { GenericTableComponent } from '../generic-table/generic-table.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { DashboardChartsComponent } from '../dashboard-charts/dashboard-charts.component';
import { TrackerRecord, ModuleType, TimeSheetRecord, MailRecord, TaskRecord, MeetingRecord, ProjectRecord, CommunicationRecord } from '../../models/tracker.model';
import { MODULE_DISPLAY_NAMES } from '../../constants/tracker.constants';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    GenericTableComponent,
    SidebarComponent,
    DashboardChartsComponent,
  ],
  template: `
    <div class="layout">
      <app-sidebar [selectedModule]="selectedModule" (onModuleSelect)="onModuleSelect($event)"></app-sidebar>

      <main class="main-content">
        <!-- Header -->
        <div class="header-section">
          <div class="header-left">
            <h1 class="page-title">{{ getModuleTitle() }}</h1>
            <p class="page-subtitle">{{ records.length }} records found</p>
          </div>
          <div class="header-right">
            <button class="btn-primary" (click)="activeTab = 'records'">
              📋 Records
            </button>
            <button class="btn-primary" (click)="activeTab = 'analytics'">
              📊 Analytics
            </button>
            <button class="btn-primary" (click)="toggleFormVisibility()">
              {{ showForm ? '✕ Cancel' : '+ Add Record' }}
            </button>
          </div>
        </div>

        <!-- Records Tab -->
        <div *ngIf="activeTab === 'records'" class="tab-content">
          <!-- Add New Record Form -->
          <div class="form-section card" *ngIf="showForm">
            <h2 class="form-title">Add New {{ getModuleTitle() }} Record</h2>
            <form [formGroup]="recordForm" (ngSubmit)="onSubmitForm()">
              <div class="form-grid">
                <div *ngFor="let field of getFormFields()" class="form-group">
                  <label>{{ field.label }} <span *ngIf="field.required" class="required">*</span></label>
                  <input
                    [type]="field.type || 'text'"
                    [formControlName]="field.name"
                    [placeholder]="field.label"
                    class="form-control"
                  />
                  <span class="error" *ngIf="recordForm.get(field.name)?.invalid && recordForm.get(field.name)?.touched">
                    {{ field.label }} is required
                  </span>
                </div>

                <div class="form-group">
                  <label>Status <span class="required">*</span></label>
                  <select formControlName="status" class="form-control">
                    <option disabled selected value="">Select Status</option>
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>

                <div class="form-group">
                  <label>Priority <span class="required">*</span></label>
                  <select formControlName="priority" class="form-control">
                    <option disabled selected value="">Select Priority</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>

                <div class="form-group full-width">
                  <label>Action Items <span class="required">*</span></label>
                  <textarea
                    formControlName="actionItems"
                    placeholder="Enter action items"
                    class="form-control"
                    rows="3"
                  ></textarea>
                </div>
              </div>

              <div class="form-actions">
                <button type="submit" class="btn-primary" [disabled]="!recordForm.valid">
                  💾 Save Record
                </button>
                <button type="button" class="btn-secondary" (click)="toggleFormVisibility()">
                  Cancel
                </button>
              </div>
            </form>
          </div>

          <!-- Records Table -->
          <div class="table-section card" *ngIf="!showForm">
            <app-generic-table
              [records]="records"
              [columns]="getTableColumns()"
              (onEdit)="onEditRecord($event)"
              (onDelete)="onDeleteRecord($event)"
            ></app-generic-table>
          </div>
        </div>

        <!-- Analytics Tab -->
        <div *ngIf="activeTab === 'analytics'" class="tab-content">
          <app-dashboard-charts (onModuleSelect)="onDashboardModuleSelect($event)"></app-dashboard-charts>
        </div>

        <!-- Loading State -->
        <div class="loading" *ngIf="loading">
          <div class="loader"></div>
          <p>Loading records...</p>
        </div>

        <!-- Error State -->
        <div class="error-message" *ngIf="errorMessage">
          <span class="error-icon">⚠️</span>
          {{ errorMessage }}
        </div>
      </main>
    </div>
  `,
  styles: [`
    .layout {
      display: flex;
      height: 100vh;
      background-color: var(--bg-secondary);
    }

    .main-content {
      flex: 1;
      margin-left: 70px;
      overflow-y: auto;
      overflow-x: hidden;
      padding: var(--spacing-lg);
      transition: margin-left var(--transition-base);
      scrollbar-width: none;

      &::-webkit-scrollbar {
        width: 8px;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background: rgba(26, 58, 82, 0);
        border-radius: 4px;
        transition: background var(--transition-base);
      }

      &:hover::-webkit-scrollbar-thumb {
        background: rgba(26, 58, 82, 0.3);
      }

      &:hover::-webkit-scrollbar-thumb:hover {
        background: rgba(26, 58, 82, 0.5);
      }

      @supports (scrollbar-width: thin) {
        scrollbar-color: rgba(26, 58, 82, 0.3) transparent;
        scrollbar-width: thin;

        &:hover {
          scrollbar-color: rgba(26, 58, 82, 0.5) transparent;
        }
      }
    }

    .header-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: var(--spacing-2xl);
      background: linear-gradient(135deg, var(--bg-dark) 0%, var(--color-primary) 100%);
      padding: var(--spacing-2xl);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-lg);
    }

    .header-left {
      color: white;
    }

    .page-title {
      margin: 0;
      font-size: var(--font-size-3xl);
      font-weight: 700;
      letter-spacing: 0.5px;
    }

    .page-subtitle {
      margin: var(--spacing-sm) 0 0 0;
      font-size: var(--font-size-sm);
      color: rgba(255, 255, 255, 0.7);
    }

    .header-right {
      display: flex;
      gap: var(--spacing-md);
    }

    .tab-content {
      animation: fadeIn 0.3s ease-in-out;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .form-section {
      margin-bottom: var(--spacing-2xl);
    }

    .form-title {
      margin: 0 0 var(--spacing-lg) 0;
      font-size: var(--font-size-xl);
      color: var(--color-primary);
      font-weight: 700;
      border-bottom: 2px solid var(--color-accent);
      padding-bottom: var(--spacing-md);
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: var(--spacing-lg);
      margin-bottom: var(--spacing-lg);
    }

    .form-group {
      display: flex;
      flex-direction: column;

      &.full-width {
        grid-column: 1 / -1;
      }
    }

    .form-group label {
      font-weight: 700;
      font-size: var(--font-size-sm);
      color: var(--text-primary);
      margin-bottom: var(--spacing-xs);
      letter-spacing: 0.3px;
    }

    .required {
      color: #e74c3c;
    }

    .form-control {
      padding: var(--spacing-sm) var(--spacing-md);
      border: 2px solid var(--border-color);
      border-radius: var(--radius-md);
      font-size: var(--font-size-sm);
      font-family: inherit;
      transition: all var(--transition-base);
      background-color: var(--bg-primary);
      color: var(--text-primary);

      &:focus {
        outline: none;
        border-color: var(--color-accent);
        box-shadow: 0 0 0 4px rgba(212, 175, 55, 0.15);
      }

      &:disabled {
        background-color: var(--bg-tertiary);
        color: var(--text-tertiary);
        cursor: not-allowed;
      }
    }

    .error {
      color: #e74c3c;
      font-size: var(--font-size-xs);
      margin-top: var(--spacing-xs);
      font-weight: 600;
    }

    .form-actions {
      display: flex;
      gap: var(--spacing-lg);
      justify-content: flex-end;
      padding-top: var(--spacing-lg);
      border-top: 1px solid var(--border-color);
    }

    .table-section {
      background-color: var(--bg-primary);
      border-radius: var(--radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-md);
    }

    .loading,
    .error-message {
      background-color: var(--bg-primary);
      padding: var(--spacing-2xl);
      border-radius: var(--radius-lg);
      text-align: center;
      box-shadow: var(--shadow-md);
    }

    .loader {
      width: 40px;
      height: 40px;
      border: 4px solid var(--border-color-light);
      border-top-color: var(--color-accent);
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto var(--spacing-md);
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error-message {
      color: #c0392b;
      border-left: 4px solid #c0392b;
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
    }

    .error-icon {
      font-size: 24px;
    }

    .card {
      background-color: var(--bg-primary);
      padding: var(--spacing-2xl);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-md);
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
      color: white;
      border: none;
      padding: var(--spacing-md) var(--spacing-lg);
      border-radius: var(--radius-md);
      cursor: pointer;
      font-weight: 700;
      font-size: var(--font-size-sm);
      transition: all var(--transition-base);
      display: inline-flex;
      align-items: center;
      gap: var(--spacing-xs);

      &:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
      }

      &:active:not(:disabled) {
        transform: translateY(0);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    .btn-secondary {
      background-color: transparent;
      color: var(--color-primary);
      border: 2px solid var(--color-primary);
      padding: var(--spacing-md) var(--spacing-lg);
      border-radius: var(--radius-md);
      cursor: pointer;
      font-weight: 700;
      font-size: var(--font-size-sm);
      transition: all var(--transition-base);

      &:hover {
        background-color: var(--color-primary);
        color: white;
      }
    }

    @media (max-width: 1280px) {
      .main-content {
        padding: var(--spacing-lg);
      }

      .header-section {
        padding: var(--spacing-lg);
      }
    }

    @media (max-width: 1024px) {
      .main-content {
        margin-left: 70px;
        padding: var(--spacing-md);
      }

      .header-section {
        flex-direction: column;
        padding: var(--spacing-lg);
        gap: var(--spacing-lg);
      }

      .header-right {
        width: 100%;
        justify-content: center;
        flex-wrap: wrap;
      }

      .form-grid {
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      }

      .btn-primary {
        padding: var(--spacing-sm) var(--spacing-md);
        font-size: var(--font-size-xs);
      }
    }

    @media (max-width: 768px) {
      .main-content {
        margin-left: 0;
        padding: var(--spacing-md);
        min-height: 100vh;
        display: flex;
        flex-direction: column;
      }

      .header-section {
        flex-direction: column;
        padding: var(--spacing-md);
        margin-bottom: var(--spacing-lg);
      }

      .header-left h1 {
        font-size: var(--font-size-2xl);
      }

      .header-right {
        flex-direction: column;
        width: 100%;
        gap: var(--spacing-sm);
      }

      .btn-primary {
        width: 100%;
        padding: var(--spacing-md) var(--spacing-sm);
        font-size: var(--font-size-sm);
      }

      .form-grid {
        grid-template-columns: 1fr;
        gap: var(--spacing-md);
      }

      .form-group label {
        font-size: var(--font-size-xs);
      }

      .form-control {
        padding: var(--spacing-sm);
        font-size: var(--font-size-xs);
      }
    }

    @media (max-width: 640px) {
      .main-content {
        margin-left: 0;
        padding: var(--spacing-sm);
        overflow-x: hidden;
      }

      .layout {
        flex-direction: column;
      }

      .header-section {
        padding: var(--spacing-sm);
        margin-bottom: var(--spacing-md);
        border-radius: var(--radius-md);
      }

      .page-title {
        font-size: var(--font-size-2xl) !important;
      }

      .page-subtitle {
        font-size: var(--font-size-xs);
      }

      .header-right {
        gap: var(--spacing-xs);
      }

      .btn-primary {
        width: 100%;
        padding: var(--spacing-sm);
        font-size: var(--font-size-xs);
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .form-section {
        padding: var(--spacing-md);
        margin-bottom: var(--spacing-md);
      }

      .form-title {
        font-size: var(--font-size-lg);
        margin-bottom: var(--spacing-md);
      }

      .form-grid {
        gap: var(--spacing-sm);
      }

      .form-group {
        margin-bottom: var(--spacing-sm);
      }

      .form-group label {
        font-size: var(--font-size-xs);
        margin-bottom: var(--spacing-xs);
      }

      .form-control {
        padding: var(--spacing-xs) var(--spacing-sm);
        font-size: var(--font-size-xs);
      }

      .table-section {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      .loading,
      .error-message {
        padding: var(--spacing-lg);
        font-size: var(--font-size-sm);
      }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  selectedModule: ModuleType = 'timesheet';
  activeTab: 'records' | 'analytics' = 'records';
  records: TrackerRecord[] = [];
  showForm = false;
  loading = false;
  errorMessage = '';
  recordForm: FormGroup;

  private destroy$ = new Subject<void>();

  constructor(
    private trackerService: TrackerService,
    private fb: FormBuilder
  ) {
    this.recordForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadRecords();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onModuleSelect(module: ModuleType): void {
    this.selectedModule = module;
    this.showForm = false;
    this.activeTab = 'records';
    this.recordForm = this.createForm();
    this.loadRecords();
  }

  loadRecords(): void {
    this.loading = true;
    this.errorMessage = '';
    this.trackerService
      .getRecords(this.selectedModule)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (records: any) => {
          this.records = records;
          this.loading = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to load records. Please try again.';
          this.loading = false;
          console.error('Error loading records:', error);
        },
      });
  }

  toggleFormVisibility(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.recordForm.reset();
    }
  }

  onSubmitForm(): void {
    if (!this.recordForm.valid) {
      return;
    }

    const formValue = this.recordForm.value;
    const newRecord = this.createRecordFromForm(formValue);

    this.trackerService
      .addRecord(this.selectedModule, newRecord)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.loadRecords();
          this.recordForm.reset();
          this.showForm = false;
        },
        error: (error) => {
          this.errorMessage = 'Failed to add record. Please try again.';
          console.error('Error adding record:', error);
        },
      });
  }

  onEditRecord(record: TrackerRecord): void {
    console.log('Edit record:', record);
    // TODO: Implement edit functionality
  }

  onDeleteRecord(recordId: string): void {
    if (confirm('Are you sure you want to delete this record?')) {
      this.trackerService
        .deleteRecord(this.selectedModule, recordId)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.loadRecords();
          },
          error: (error) => {
            this.errorMessage = 'Failed to delete record. Please try again.';
            console.error('Error deleting record:', error);
          },
        });
    }
  }

  getModuleTitle(): string {
    return MODULE_DISPLAY_NAMES[this.selectedModule] || this.selectedModule;
  }

  getTableColumns(): string[] {
    const columnMap: Record<ModuleType, string[]> = {
      timesheet: ['Employee Name', 'Date', 'Hours Worked', 'Project Name', 'Status', 'Priority', 'Action Items'],
      mail: ['Subject', 'Sender', 'Recipient', 'Date', 'Status', 'Priority', 'Action Items'],
      task: ['Task Name', 'Assigned To', 'Due Date', 'Status', 'Priority', 'Action Items'],
      meeting: ['Meeting Title', 'Attendees', 'Meeting Date', 'Duration', 'Status', 'Priority', 'Action Items'],
      communication: ['Date', 'Day', 'Discussion Topic', 'Team Members', 'Action Items', 'Deadline', 'Status'],
      project: ['Project Name', 'Project Manager', 'Start Date', 'End Date', 'Status', 'Priority', 'Action Items'],
    };
    return columnMap[this.selectedModule] || ['Status', 'Priority', 'Action Items'];
  }

  getFormFields(): Array<{ name: string; label: string; type?: string; required?: boolean }> {
    const fieldMap: Record<ModuleType, Array<{ name: string; label: string; type?: string; required?: boolean }>> = {
      timesheet: [
        { name: 'employeeId', label: 'Employee ID', required: true },
        { name: 'employeeName', label: 'Employee Name', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'hoursWorked', label: 'Hours Worked', type: 'number', required: true },
        { name: 'projectName', label: 'Project Name', required: true },
      ],
      mail: [
        { name: 'subject', label: 'Subject', required: true },
        { name: 'sender', label: 'Sender Email', type: 'email', required: true },
        { name: 'recipient', label: 'Recipient Email', type: 'email', required: true },
        { name: 'date', label: 'Date', type: 'date', required: true },
      ],
      task: [
        { name: 'taskName', label: 'Task Name', required: true },
        { name: 'assignedTo', label: 'Assigned To', required: true },
        { name: 'dueDate', label: 'Due Date', type: 'date', required: true },
      ],
      meeting: [
        { name: 'meetingTitle', label: 'Meeting Title', required: true },
        { name: 'attendees', label: 'Attendees', required: true },
        { name: 'meetingDate', label: 'Meeting Date', type: 'date', required: true },
        { name: 'duration', label: 'Duration (minutes)', type: 'number', required: true },
      ],
      communication: [
        { name: 'date', label: 'Date', type: 'date', required: true },
        { name: 'day', label: 'Day', required: true },
        { name: 'discussionTopic', label: 'Discussion Topic', required: true },
        { name: 'teamMembersInvolved', label: 'Team Members Involved', required: true },
        { name: 'deadline', label: 'Deadline', type: 'date', required: true },
      ],
      project: [
        { name: 'projectName', label: 'Project Name', required: true },
        { name: 'projectManager', label: 'Project Manager', required: true },
        { name: 'startDate', label: 'Start Date', type: 'date', required: true },
        { name: 'endDate', label: 'End Date', type: 'date', required: true },
        { name: 'budget', label: 'Budget', type: 'number', required: false },
      ],
    };
    return fieldMap[this.selectedModule] || [];
  }

  private createForm(): FormGroup {
    const fields: Record<string, any> = {
      status: ['', Validators.required],
      priority: ['', Validators.required],
      actionItems: ['', Validators.required],
    };

    this.getFormFields().forEach((field) => {
      fields[field.name] = ['', field.required ? Validators.required : []];
    });

    return this.fb.group(fields);
  }

  private createRecordFromForm(formValue: any): TrackerRecord {
    const baseRecord = {
      id: '',
      status: formValue.status,
      priority: formValue.priority,
      actionItems: formValue.actionItems,
    };

    switch (this.selectedModule) {
      case 'timesheet':
        return {
          ...baseRecord,
          employeeId: formValue.employeeId,
          employeeName: formValue.employeeName,
          date: formValue.date,
          hoursWorked: formValue.hoursWorked,
          projectName: formValue.projectName,
        } as TimeSheetRecord;
      case 'mail':
        return {
          ...baseRecord,
          subject: formValue.subject,
          sender: formValue.sender,
          recipient: formValue.recipient,
          date: formValue.date,
        } as MailRecord;
      case 'task':
        return {
          ...baseRecord,
          taskName: formValue.taskName,
          assignedTo: formValue.assignedTo,
          dueDate: formValue.dueDate,
        } as TaskRecord;
      case 'meeting':
        return {
          ...baseRecord,
          meetingTitle: formValue.meetingTitle,
          attendees: formValue.attendees,
          meetingDate: formValue.meetingDate,
          duration: formValue.duration,
        } as MeetingRecord;
      case 'communication':
        return {
          ...baseRecord,
          id: this.generateId(),
          date: formValue.date,
          day: formValue.day,
          discussionTopic: formValue.discussionTopic,
          teamMembersInvolved: formValue.teamMembersInvolved,
          actionItems: formValue.actionItems,
          deadline: formValue.deadline,
        } as CommunicationRecord;
      case 'project':
        return {
          ...baseRecord,
          projectName: formValue.projectName,
          projectManager: formValue.projectManager,
          startDate: formValue.startDate,
          endDate: formValue.endDate,
          budget: formValue.budget,
        } as ProjectRecord;
      default:
        return baseRecord as unknown as TrackerRecord;
    }
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  onDashboardModuleSelect(module: ModuleType): void {
    this.onModuleSelect(module);
    this.activeTab = 'records';
  }
}
