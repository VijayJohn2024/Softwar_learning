namespace TeamLeadTracker.API.Models.DTOs;

public record MeetingDto(
    string Id,
    DateTime Date,
    string MeetingTitle,
    string Attendees,
    TimeSpan StartTime,
    TimeSpan EndTime,
    string Location,
    string Agenda,
    string Status
);
