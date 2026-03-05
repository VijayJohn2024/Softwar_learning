namespace TeamLeadTracker.API.Models.DTOs;

public record CreateTimesheetRequest(
    DateTime Date,
    string ProjectName,
    TimeSpan StartTime,
    TimeSpan EndTime,
    decimal TotalHours,
    string Status,
    string Notes
);

public record CreateMailRequest(
    string From,
    string To,
    string Subject,
    DateTime Date,
    string Status,
    string Priority,
    string Body
);

public record CreateTaskRequest(
    string TaskName,
    string AssignedTo,
    DateTime DueDate,
    string Priority,
    string Status,
    DateTime? CompletionDate
);

public record CreateMeetingRequest(
    DateTime Date,
    string MeetingTitle,
    string Attendees,
    TimeSpan StartTime,
    TimeSpan EndTime,
    string Location,
    string Agenda,
    string Status
);

public record CreateCommunicationRequest(
    DateTime Date,
    string Day,
    string DiscussionTopic,
    string TeamMembersInvolved,
    DateTime Deadline,
    string Status
);

public record CreateProjectRequest(
    string ProjectName,
    string ProjectManager,
    DateTime StartDate,
    DateTime TargetEndDate,
    string Status,
    decimal Progress,
    decimal Budget,
    decimal ActualCost
);
