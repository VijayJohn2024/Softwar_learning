namespace TeamLeadTracker.API.Models.DTOs;

public record TimesheetDto(
    string Id,
    DateTime Date,
    string ProjectName,
    TimeSpan StartTime,
    TimeSpan EndTime,
    decimal TotalHours,
    string Status,
    string Notes
);
