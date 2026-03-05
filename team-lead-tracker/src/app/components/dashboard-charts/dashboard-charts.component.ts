import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TrackerService } from '../../services/tracker.service';
import { TrackerRecord, ModuleType } from '../../models/tracker.model';

@Component({
  selector: 'app-dashboard-charts',
  standalone: true,
  imports: [CommonModule, NgChartsModule],
  template: `
    <div class="charts-container">
      <!-- Summary Cards -->
      <div class="summary-cards">
        <div class="card stat-card" (click)="onStatCardClick('timesheet')">
          <div class="stat-icon" style="background: linear-gradient(135deg, #27ae60, #229954);">📋</div>
          <div class="stat-content">
            <div class="stat-value">{{ getModuleCount('timesheet') }}</div>
            <div class="stat-label">Timesheets</div>
          </div>
        </div>

        <div class="card stat-card" (click)="onStatCardClick('mail')">
          <div class="stat-icon" style="background: linear-gradient(135deg, #e74c3c, #c0392b);">✉️</div>
          <div class="stat-content">
            <div class="stat-value">{{ getModuleCount('mail') }}</div>
            <div class="stat-label">Mails</div>
          </div>
        </div>

        <div class="card stat-card" (click)="onStatCardClick('task')">
          <div class="stat-icon" style="background: linear-gradient(135deg, #3498db, #2980b9);">✅</div>
          <div class="stat-content">
            <div class="stat-value">{{ getModuleCount('task') }}</div>
            <div class="stat-label">Tasks</div>
          </div>
        </div>

        <div class="card stat-card" (click)="onStatCardClick('meeting')">
          <div class="stat-icon" style="background: linear-gradient(135deg, #9b59b6, #8e44ad);">👥</div>
          <div class="stat-content">
            <div class="stat-value">{{ getModuleCount('meeting') }}</div>
            <div class="stat-label">Meetings</div>
          </div>
        </div>

        <div class="card stat-card" (click)="onStatCardClick('communication')">
          <div class="stat-icon" style="background: linear-gradient(135deg, #16a085, #138d75);">💬</div>
          <div class="stat-content">
            <div class="stat-value">{{ getModuleCount('communication') }}</div>
            <div class="stat-label">Communication</div>
          </div>
        </div>

        <div class="card stat-card" (click)="onStatCardClick('project')">
          <div class="stat-icon" style="background: linear-gradient(135deg, #f39c12, #e67e22);">📊</div>
          <div class="stat-content">
            <div class="stat-value">{{ getModuleCount('project') }}</div>
            <div class="stat-label">Projects</div>
          </div>
        </div>
      </div>

      <!-- Charts Grid -->
      <div class="charts-grid">
        <!-- Status Distribution Chart -->
        <div class="card chart-card">
          <h3>Status Distribution</h3>
          <canvas
            baseChart
            [data]="statusChartData"
            [options]="chartOptions"
            type="doughnut"
          ></canvas>
        </div>

        <!-- Priority Distribution Chart -->
        <div class="card chart-card">
          <h3>Priority Breakdown</h3>
          <canvas
            baseChart
            [data]="priorityChartData"
            [options]="chartOptions"
            type="doughnut"
          ></canvas>
        </div>

        <!-- Module Activity Chart -->
        <div class="card chart-card full-width">
          <h3>Activity by Module</h3>
          <canvas
            baseChart
            [data]="moduleChartData"
            [options]="barChartOptions"
            type="bar"
          ></canvas>
        </div>

        <!-- Status Timeline Chart -->
        <div class="card chart-card full-width">
          <h3>Records Overview</h3>
          <canvas
            baseChart
            [data]="moduleDistributionData"
            [options]="barChartOptions"
            type="bar"
          ></canvas>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .charts-container {
      padding: var(--spacing-lg);
      background-color: var(--bg-secondary);
      min-height: 100vh;
    }

    .summary-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: var(--spacing-lg);
      margin-bottom: var(--spacing-2xl);
    }

    .stat-card {
      display: flex;
      align-items: center;
      gap: var(--spacing-lg);
      padding: var(--spacing-lg);
      background: linear-gradient(135deg, var(--bg-primary), var(--bg-secondary));
      border: none;
      border-top: 3px solid var(--color-accent);
      cursor: pointer;
      transition: all var(--transition-base);

      &:hover {
        transform: translateY(-4px);
        box-shadow: var(--shadow-lg);
        border-top-color: var(--color-accent);
      }

      &:active {
        transform: translateY(-2px);
      }
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 32px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    }

    .stat-content {
      flex: 1;
    }

    .stat-value {
      font-size: var(--font-size-2xl);
      font-weight: 700;
      color: var(--color-primary);
    }

    .stat-label {
      font-size: var(--font-size-sm);
      color: var(--text-secondary);
      margin-top: var(--spacing-xs);
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: var(--spacing-lg);
    }

    .chart-card {
      padding: var(--spacing-lg);
      background: white;
      border: none;
      box-shadow: var(--shadow-md);

      h3 {
        margin: 0 0 var(--spacing-lg) 0;
        font-size: var(--font-size-lg);
        color: var(--color-primary);
        font-weight: 700;
        border-bottom: 2px solid var(--color-accent);
        padding-bottom: var(--spacing-md);
      }

      canvas {
        max-height: 300px;
      }

      &.full-width {
        grid-column: 1 / -1;
      }
    }

    @media (max-width: 1280px) {
      .summary-cards {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: var(--spacing-md);
      }

      .charts-grid {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      }
    }

    @media (max-width: 1024px) {
      .charts-container {
        padding: var(--spacing-md);
      }

      .summary-cards {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-md);
        margin-bottom: var(--spacing-lg);
      }

      .stat-card {
        padding: var(--spacing-md);
      }

      .stat-icon {
        width: 50px;
        height: 50px;
        font-size: 24px;
      }

      .stat-value {
        font-size: var(--font-size-xl);
      }

      .charts-grid {
        grid-template-columns: 1fr;
      }

      .chart-card h3 {
        font-size: var(--font-size-md);
      }
    }

    @media (max-width: 768px) {
      .charts-container {
        padding: var(--spacing-md);
      }

      .summary-cards {
        grid-template-columns: repeat(2, 1fr);
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-lg);
      }

      .stat-card {
        padding: var(--spacing-sm);
        flex-direction: column;
        text-align: center;
        gap: var(--spacing-sm);
      }

      .stat-icon {
        width: 45px;
        height: 45px;
        font-size: 20px;
      }

      .stat-value {
        font-size: var(--font-size-lg);
      }

      .stat-label {
        font-size: var(--font-size-xs);
      }

      .charts-grid {
        grid-template-columns: 1fr;
        gap: var(--spacing-md);
      }

      .chart-card {
        padding: var(--spacing-md);

        h3 {
          font-size: var(--font-size-md);
          margin-bottom: var(--spacing-md);
        }

        canvas {
          max-height: 250px;
        }
      }
    }

    @media (max-width: 640px) {
      .charts-container {
        padding: var(--spacing-sm);
      }

      .summary-cards {
        grid-template-columns: 1fr;
        gap: var(--spacing-sm);
        margin-bottom: var(--spacing-md);
      }

      .stat-card {
        padding: var(--spacing-sm);
        flex-direction: row;
      }

      .stat-icon {
        width: 40px;
        height: 40px;
        font-size: 18px;
        min-width: 40px;
      }

      .stat-content {
        flex: 1;
        text-align: left;
      }

      .stat-value {
        font-size: var(--font-size-lg);
      }

      .stat-label {
        font-size: var(--font-size-xs);
      }

      .charts-grid {
        grid-template-columns: 1fr;
        gap: var(--spacing-sm);
      }

      .chart-card {
        padding: var(--spacing-sm);
        border-radius: var(--radius-md);

        h3 {
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-sm);
          padding-bottom: var(--spacing-xs);
        }

        canvas {
          max-height: 200px;
        }
      }
    }
  `]
})
export class DashboardChartsComponent implements OnInit, OnDestroy {
  @Output() onModuleSelect = new EventEmitter<ModuleType>();

  private destroy$ = new Subject<void>();
  private allData: Record<ModuleType, TrackerRecord[]> = {
    timesheet: [],
    mail: [],
    task: [],
    meeting: [],
    communication: [],
    project: [],
  };

  statusChartData: any = {};
  priorityChartData: any = {};
  moduleChartData: any = {};
  moduleDistributionData: any = {};

  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: { size: 13, weight: 'bold' },
          color: '#1a252f',
        },
      },
    },
  };

  barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: 'x' as const,
    plugins: {
      legend: {
        display: true,
        position: 'bottom' as const,
        labels: {
          font: { size: 13, weight: 'bold' },
          color: '#1a252f',
          padding: 15,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(0,0,0,0.05)' },
        ticks: { color: '#7f8c8d', font: { size: 12 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#7f8c8d', font: { size: 12 } },
      },
    },
  };

  constructor(private trackerService: TrackerService) {}

  ngOnInit(): void {
    this.loadAllData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadAllData(): void {
    const modules: ModuleType[] = ['timesheet', 'mail', 'task', 'meeting', 'communication', 'project'];
    let loadedCount = 0;

    modules.forEach((module) => {
      this.trackerService
        .getRecords(module)
        .pipe(takeUntil(this.destroy$))
        .subscribe((records: any) => {
          this.allData[module] = records;
          loadedCount++;

          if (loadedCount === modules.length) {
            this.initializeCharts();
          }
        });
    });
  }

  private initializeCharts(): void {
    this.updateStatusChart();
    this.updatePriorityChart();
    this.updateModuleChart();
    this.updateModuleDistribution();
  }

  private updateStatusChart(): void {
    const statusCounts = {
      Completed: 0,
      Pending: 0,
      'In Progress': 0,
    };

    Object.values(this.allData).forEach((records) => {
      records.forEach((record) => {
        if (record.status in statusCounts) {
          statusCounts[record.status as keyof typeof statusCounts]++;
        }
      });
    });

    this.statusChartData = {
      labels: ['Completed', 'Pending', 'In Progress'],
      datasets: [
        {
          data: [statusCounts.Completed, statusCounts.Pending, statusCounts['In Progress']],
          backgroundColor: ['#27ae60', '#e74c3c', '#f39c12'],
          borderColor: ['#229954', '#c0392b', '#e67e22'],
          borderWidth: 2,
        },
      ],
    };
  }

  private updatePriorityChart(): void {
    const priorityCounts = { High: 0, Medium: 0, Low: 0 };

    Object.values(this.allData).forEach((records) => {
      records.forEach((record) => {
        if (record.priority && record.priority in priorityCounts) {
          priorityCounts[record.priority as keyof typeof priorityCounts]++;
        }
      });
    });

    this.priorityChartData = {
      labels: ['High', 'Medium', 'Low'],
      datasets: [
        {
          data: [priorityCounts.High, priorityCounts.Medium, priorityCounts.Low],
          backgroundColor: ['#c0392b', '#e67e22', '#7f8c8d'],
          borderColor: ['#a93226', '#d68910', '#616770'],
          borderWidth: 2,
        },
      ],
    };
  }

  private updateModuleChart(): void {
    const modules: ModuleType[] = ['timesheet', 'mail', 'task', 'meeting', 'communication', 'project'];
    const counts = modules.map((module) => this.allData[module].length);

    this.moduleChartData = {
      labels: ['TimeSheet', 'Mail', 'Task', 'Meeting', 'Communication', 'Project'],
      datasets: [
        {
          label: 'Records Count',
          data: counts,
          backgroundColor: ['#27ae60', '#e74c3c', '#3498db', '#9b59b6', '#16a085', '#f39c12'],
          borderColor: ['#229954', '#c0392b', '#2980b9', '#8e44ad', '#138d75', '#e67e22'],
          borderWidth: 2,
          borderRadius: 6,
        },
      ],
    };
  }

  private updateModuleDistribution(): void {
    const modules: ModuleType[] = ['timesheet', 'mail', 'task', 'meeting', 'communication', 'project'];
    const completedCounts = modules.map((module) =>
      this.allData[module].filter((r) => r.status === 'Completed').length
    );
    const pendingCounts = modules.map((module) =>
      this.allData[module].filter((r) => r.status === 'Pending').length
    );
    const inProgressCounts = modules.map((module) =>
      this.allData[module].filter((r) => r.status === 'In Progress').length
    );

    this.moduleDistributionData = {
      labels: ['TimeSheet', 'Mail', 'Task', 'Meeting', 'Communication', 'Project'],
      datasets: [
        {
          label: 'Completed',
          data: completedCounts,
          backgroundColor: '#27ae60',
          borderColor: '#229954',
          borderWidth: 1,
        },
        {
          label: 'Pending',
          data: pendingCounts,
          backgroundColor: '#e74c3c',
          borderColor: '#c0392b',
          borderWidth: 1,
        },
        {
          label: 'In Progress',
          data: inProgressCounts,
          backgroundColor: '#f39c12',
          borderColor: '#e67e22',
          borderWidth: 1,
        },
      ],
    };
  }

  getModuleCount(module: ModuleType): number {
    return this.allData[module]?.length || 0;
  }

  onStatCardClick(module: ModuleType): void {
    this.onModuleSelect.emit(module);
  }
}
