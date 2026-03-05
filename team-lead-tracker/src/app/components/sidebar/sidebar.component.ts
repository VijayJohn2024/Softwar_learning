import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MODULE_DISPLAY_NAMES, MODULE_ICONS } from '../../constants/tracker.constants';
import { ModuleType } from '../../models/tracker.model';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="sidebar" [class.collapsed]="isCollapsed" (mouseenter)="expandSidebar()" (mouseleave)="collapseSidebar()">
      <div class="sidebar-header">
        <div class="logo" [class.collapsed]="isCollapsed">
          <span class="logo-icon">📊</span>
          <span class="logo-text" *ngIf="!isCollapsed">LeadPulse</span>
        </div>
      </div>
      
      <nav class="sidebar-nav">
        <button 
          *ngFor="let module of modules"
          class="nav-item"
          [class.active]="selectedModule === module"
          (click)="onModuleSelect.emit(module)">
          <span class="icon">{{ getIcon(module) }}</span>
          <span class="label">{{ getDisplayName(module) }}</span>
          <span class="indicator" *ngIf="selectedModule === module"></span>
        </button>
      </nav>

      <div class="sidebar-footer">
        <div class="footer-badge">
          <span class="version">LP v1.0</span>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 260px;
      height: 100vh;
      background: linear-gradient(135deg, var(--bg-dark) 0%, var(--color-primary) 100%);
      color: white;
      display: flex;
      flex-direction: column;
      box-shadow: var(--shadow-xl);
      position: fixed;
      left: 0;
      top: 0;
      z-index: 1000;
      transition: width var(--transition-base);
      overflow: hidden;

      &.collapsed {
        width: 70px;
      }
      overflow-y: auto;
    }

    .sidebar-header {
      padding: var(--spacing-lg);
      border-bottom: 2px solid var(--color-accent);
      background: rgba(0, 0, 0, 0.1);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      margin: 0;
    }

    .logo-icon {
      font-size: 28px;
    }

    .logo-text {
      font-size: var(--font-size-xl);
      font-weight: 700;
      letter-spacing: 1px;
      color: var(--color-accent);
    }

    .sidebar-nav {
      flex: 1;
      padding: var(--spacing-md) 0;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: none;

      &::-webkit-scrollbar {
        width: 6px;
      }

      &::-webkit-scrollbar-track {
        background: transparent;
      }

      &::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0);
        border-radius: 3px;
        transition: background var(--transition-base);
      }

      &:hover::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.4);
      }

      &:hover::-webkit-scrollbar-thumb:hover {
        background: rgba(255, 255, 255, 0.6);
      }

      @supports (scrollbar-width: thin) {
        scrollbar-color: rgba(255, 255, 255, 0.4) transparent;
        scrollbar-width: thin;

        &:hover {
          scrollbar-color: rgba(255, 255, 255, 0.6) transparent;
        }
      }
    }

    .nav-item {
      width: 100%;
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-md) var(--spacing-lg);
      background: none;
      border: none;
      color: rgba(255, 255, 255, 0.7);
      cursor: pointer;
      transition: all var(--transition-base);
      font-size: var(--font-size-sm);
      font-weight: 600;
      text-align: left;
      position: relative;
      margin: var(--spacing-xs) var(--spacing-sm);
      border-radius: var(--radius-md);

      &:hover {
        background-color: rgba(255, 255, 255, 0.12);
        color: white;
      }

      &.active {
        background: linear-gradient(90deg, var(--color-accent) 0%, transparent 100%);
        color: var(--text-primary);
        box-shadow: inset -3px 0 0 var(--color-accent);
      }
    }

    .icon {
      font-size: 20px;
      min-width: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .label {
      flex: 1;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
      transition: opacity var(--transition-base);
    }

    .sidebar.collapsed .label {
      display: none;
    }

    .indicator {
      width: 8px;
      height: 8px;
      background-color: var(--color-accent);
      border-radius: 50%;
      opacity: 1;
      display: none;

      .active & {
        display: block;
      }
    }

    .sidebar-footer {
      padding: var(--spacing-lg);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(0, 0, 0, 0.1);
    }

    .footer-badge {
      background: rgba(212, 175, 55, 0.2);
      border: 1px solid var(--color-accent);
      border-radius: var(--radius-md);
      padding: var(--spacing-sm) var(--spacing-md);
      text-align: center;
    }

    .version {
      font-size: var(--font-size-xs);
      color: var(--color-accent);
      font-weight: 700;
    }

    @media (max-width: 1024px) {
      .sidebar {
        width: 70px;
      }

      .sidebar:hover {
        width: 260px;
      }

      .logo.collapsed {
        justify-content: center;
      }
    }

    @media (max-width: 640px) {
      .sidebar {
        width: 70px;
        height: auto;
        min-height: 60px;
        position: relative;
        box-shadow: none;
        border-right: 1px solid rgba(255, 255, 255, 0.1);
      }

      .sidebar-nav {
        display: flex;
        flex-direction: row;
        overflow-x: auto;
      }

      .nav-item {
        width: 60px;
        min-width: 60px;
        height: 60px;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .sidebar-footer {
        display: none;
      }
    }
  `]
})
export class SidebarComponent {
  @Input() selectedModule: ModuleType = 'timesheet';
  @Output() onModuleSelect = new EventEmitter<ModuleType>();

  modules: ModuleType[] = ['timesheet', 'mail', 'task', 'meeting', 'communication', 'project'];
  isCollapsed = true;

  expandSidebar(): void {
    this.isCollapsed = false;
  }

  collapseSidebar(): void {
    this.isCollapsed = true;
  }

  getDisplayName(module: ModuleType): string {
    return MODULE_DISPLAY_NAMES[module] || module;
  }

  getIcon(module: ModuleType): string {
    return MODULE_ICONS[module] || '📌';
  }
}

