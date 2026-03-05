import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TrackerRecord } from '../../models/tracker.model';
import { StatusBadgeComponent } from '../status-badge/status-badge.component';

@Component({
  selector: 'app-generic-table',
  standalone: true,
  imports: [CommonModule, StatusBadgeComponent],
  template: `
    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th *ngFor="let column of columns">{{ column }}</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let record of records">
            <td *ngFor="let column of columns">
              <ng-container [ngSwitch]="column">
                <ng-container *ngSwitchCase="'Status'">
                  <app-status-badge [value]="getColumnValue(record, column)" [type]="'status'"></app-status-badge>
                </ng-container>
                <ng-container *ngSwitchCase="'Priority'">
                  <app-status-badge [value]="getColumnValue(record, column)" [type]="'priority'"></app-status-badge>
                </ng-container>
                <ng-container *ngSwitchDefault>
                  {{ getColumnValue(record, column) }}
                </ng-container>
              </ng-container>
            </td>
            <td class="actions-cell">
              <button class="btn-small" (click)="onEdit.emit(record)" title="Edit">✏️</button>
              <button class="btn-small btn-danger" (click)="onDelete.emit(record.id)" title="Delete">🗑️</button>
            </td>
          </tr>
          <tr *ngIf="!records || records.length === 0">
            <td [attr.colspan]="columns.length + 1" class="text-center empty-state">
              No records found
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .table-container {
      width: 100%;
      overflow-x: auto;
      background-color: var(--bg-primary, white);
      border-radius: var(--radius-lg, 12px);
      box-shadow: var(--shadow-sm, 0 1px 2px rgba(0,0,0,0.05));
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: var(--font-size-sm, 14px);
    }

    thead {
      background-color: var(--bg-tertiary, #f3f4f6);
      border-bottom: 1px solid var(--border-color, #e5e7eb);
    }

    th {
      padding: var(--spacing-md, 16px);
      text-align: left;
      font-weight: 600;
      color: var(--text-secondary, #6b7280);
    }

    tbody tr {
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      transition: background-color var(--transition-fast, 150ms);
    }

    tbody tr:hover {
      background-color: var(--bg-secondary, #f9fafb);
    }

    td {
      padding: var(--spacing-md, 16px);
      color: var(--text-primary, #111827);
    }

    .actions-cell {
      display: flex;
      gap: var(--spacing-sm, 8px);
    }

    .btn-small {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 16px;
      padding: var(--spacing-xs, 4px) var(--spacing-sm, 8px);
      border-radius: var(--radius-sm, 4px);
      transition: background-color var(--transition-fast, 150ms);

      &:hover {
        background-color: var(--color-gray-100, #f3f4f6);
      }
    }

    .btn-danger:hover {
      background-color: rgba(239, 68, 68, 0.1);
    }

    .empty-state {
      text-align: center;
      color: var(--text-tertiary, #9ca3af);
      padding: var(--spacing-lg, 24px);
    }

    @media (max-width: 1024px) {
      .table-container {
        border-radius: var(--radius-md);
      }

      th {
        padding: var(--spacing-md);
        font-size: var(--font-size-xs);
      }

      td {
        padding: var(--spacing-sm);
        font-size: var(--font-size-xs);
      }

      .actions-cell {
        gap: var(--spacing-xs);
      }
    }

    @media (max-width: 768px) {
      .table-container {
        border-radius: var(--radius-md);
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      table {
        font-size: var(--font-size-xs);
        min-width: 600px;
      }

      th {
        padding: var(--spacing-sm);
        font-size: var(--font-size-xs);
        white-space: nowrap;
      }

      td {
        padding: var(--spacing-sm);
        font-size: var(--font-size-xs);
      }

      .btn-small {
        font-size: 14px;
        padding: var(--spacing-xs);
      }
    }

    @media (max-width: 640px) {
      .table-container {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        border-radius: var(--radius-sm);
      }

      table {
        font-size: 12px;
        min-width: 500px;
      }

      thead {
        background-color: var(--bg-tertiary);
      }

      th {
        padding: var(--spacing-xs) var(--spacing-sm);
        font-size: 11px;
        font-weight: 600;
        white-space: nowrap;
      }

      td {
        padding: var(--spacing-xs) var(--spacing-sm);
        font-size: 11px;
        word-break: break-word;
      }

      .actions-cell {
        gap: 4px;
        white-space: nowrap;
      }

      .btn-small {
        font-size: 12px;
        padding: 2px 4px;
      }

      .empty-state {
        padding: var(--spacing-lg);
        font-size: var(--font-size-xs);
      }
    }
  `]
})
export class GenericTableComponent {
  @Input() records: TrackerRecord[] = [];
  @Input() columns: string[] = [];
  @Output() onEdit = new EventEmitter<TrackerRecord>();
  @Output() onDelete = new EventEmitter<string>();

  getColumnValue(record: any, column: string): any {
    const key = this.convertColumnToKey(column);
    return record[key] ?? '-';
  }

  private convertColumnToKey(column: string): string {
    // Convert "Project Name" to "projectName"
    return column
      .split(' ')
      .map((word, index) => {
        if (index === 0) return word.toLowerCase();
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join('');
  }
}
