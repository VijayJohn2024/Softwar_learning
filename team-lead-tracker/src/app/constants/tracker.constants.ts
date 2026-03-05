export const TRACKER_CONSTANTS = {
  MODULES: {
    TIMESHEET: 'timesheet',
    MAIL: 'mail',
    TASK: 'task',
    MEETING: 'meeting',
    PROJECT: 'project',
    COMMUNICATION: 'communication',
  },
  STATUS: {
    COMPLETED: 'Completed',
    PENDING: 'Pending',
    IN_PROGRESS: 'In Progress',
  },
  PRIORITY: {
    HIGH: 'High',
    MEDIUM: 'Medium',
    LOW: 'Low',
  },
};

export const STATUS_COLORS: Record<string, string> = {
  Completed: '#10B981', // Green
  Pending: '#EF4444',   // Red
  'In Progress': '#F59E0B', // Amber
};

export const PRIORITY_COLORS: Record<string, string> = {
  High: '#DC2626',    // Dark Red
  Medium: '#F59E0B',  // Amber
  Low: '#6B7280',     // Gray
};

export const MODULE_DISPLAY_NAMES: Record<string, string> = {
  timesheet: 'TimeSheet',
  mail: 'Mail',
  task: 'Task',
  meeting: 'Meeting',
  project: 'Project',
  communication: 'Communication',
};

export const MODULE_ICONS: Record<string, string> = {
  timesheet: '📋',
  mail: '✉️',
  task: '✅',
  meeting: '👥',
  project: '📊',
  communication: '💬',
};
