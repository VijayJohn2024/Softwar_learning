import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { STATUS_COLORS, PRIORITY_COLORS } from '../../constants/tracker.constants';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span 
      [class]="'badge ' + getCssClass()"
      [style.backgroundColor]="getBackgroundColor()"
      [style.color]="getForegroundColor()">
      {{ value }}
    </span>
  `,
  styles: [`
    .badge {
      display: inline-block;
      padding: var(--spacing-xs, 4px) var(--spacing-sm, 8px);
      border-radius: var(--radius-md, 8px);
      font-size: var(--font-size-sm, 14px);
      font-weight: 600;
      text-align: center;
      border: 1px solid;
    }
  `]
})
export class StatusBadgeComponent {
  @Input() value: string = '';
  @Input() type: 'status' | 'priority' = 'status';

  getCssClass(): string {
    if (this.type === 'status') {
      return `status-${this.value.toLowerCase().replace(' ', '-')}`;
    } else {
      return `priority-${this.value.toLowerCase()}`;
    }
  }

  getBackgroundColor(): string {
    const color = this.type === 'status' ? STATUS_COLORS[this.value] : PRIORITY_COLORS[this.value];
    if (color) {
      const rgb = this.hexToRgb(color);
      return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1)`;
    }
    return '#f3f4f6';
  }

  getForegroundColor(): string {
    return this.type === 'status' ? STATUS_COLORS[this.value] || '#6b7280' : PRIORITY_COLORS[this.value] || '#6b7280';
  }

  private hexToRgb(hex: string): { r: number; g: number; b: number } {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 0, g: 0, b: 0 };
  }
}
