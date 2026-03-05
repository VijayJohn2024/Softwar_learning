// Tracker Models for all 5 modules

export interface TimeSheetRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  hoursWorked: number;
  projectName: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  priority: 'High' | 'Medium' | 'Low';
  actionItems: string;
  notes?: string;
}

export interface MailRecord {
  id: string;
  subject: string;
  sender: string;
  recipient: string;
  date: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  priority: 'High' | 'Medium' | 'Low';
  actionItems: string;
  description?: string;
}

export interface TaskRecord {
  id: string;
  taskName: string;
  assignedTo: string;
  dueDate: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  priority: 'High' | 'Medium' | 'Low';
  actionItems: string;
  description?: string;
}

export interface MeetingRecord {
  id: string;
  meetingTitle: string;
  attendees: string;
  meetingDate: string;
  duration: number;
  status: 'Completed' | 'Pending' | 'In Progress';
  priority: 'High' | 'Medium' | 'Low';
  actionItems: string;
  notes?: string;
}

export interface ProjectRecord {
  id: string;
  projectName: string;
  projectManager: string;
  startDate: string;
  endDate: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  priority: 'High' | 'Medium' | 'Low';
  actionItems: string;
  budget?: number;
}

export interface CommunicationRecord {
  id: string;
  date: string;
  day: string;
  discussionTopic: string;
  teamMembersInvolved: string;
  actionItems: string;
  deadline: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  priority?: 'High' | 'Medium' | 'Low';
  notes?: string;
}

export type TrackerRecord = TimeSheetRecord | MailRecord | TaskRecord | MeetingRecord | ProjectRecord | CommunicationRecord;

export type ModuleType = 'timesheet' | 'mail' | 'task' | 'meeting' | 'project' | 'communication';

export interface TrackerModule {
  name: ModuleType;
  displayName: string;
  icon: string;
  records: TrackerRecord[];
}
