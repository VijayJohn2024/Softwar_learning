namespace TeamLeadTracker.API.Services.Mapper;

using AutoMapper;
using TeamLeadTracker.API.Models.DTOs;

public class TrackerMappingProfile : Profile
{
    public TrackerMappingProfile()
    {
        // Timesheet mappings
        CreateMap<Dictionary<string, string>, TimesheetDto>()
            .ConstructUsing(src => MapToTimesheetDto(src));

        CreateMap<CreateTimesheetRequest, TimesheetDto>()
            .ConstructUsing(src => new TimesheetDto(
                Guid.NewGuid().ToString(),
                src.Date,
                src.ProjectName,
                src.StartTime,
                src.EndTime,
                src.TotalHours,
                src.Status,
                src.Notes
            ));

        // Mail mappings
        CreateMap<Dictionary<string, string>, MailDto>()
            .ConstructUsing(src => MapToMailDto(src));

        CreateMap<CreateMailRequest, MailDto>()
            .ConstructUsing(src => new MailDto(
                Guid.NewGuid().ToString(),
                src.From,
                src.To,
                src.Subject,
                src.Date,
                src.Status,
                src.Priority,
                src.Body
            ));

        // Task mappings
        CreateMap<Dictionary<string, string>, TaskDto>()
            .ConstructUsing(src => MapToTaskDto(src));

        CreateMap<CreateTaskRequest, TaskDto>()
            .ConstructUsing(src => new TaskDto(
                Guid.NewGuid().ToString(),
                src.TaskName,
                src.AssignedTo,
                src.DueDate,
                src.Priority,
                src.Status,
                src.CompletionDate
            ));

        // Meeting mappings
        CreateMap<Dictionary<string, string>, MeetingDto>()
            .ConstructUsing(src => MapToMeetingDto(src));

        CreateMap<CreateMeetingRequest, MeetingDto>()
            .ConstructUsing(src => new MeetingDto(
                Guid.NewGuid().ToString(),
                src.Date,
                src.MeetingTitle,
                src.Attendees,
                src.StartTime,
                src.EndTime,
                src.Location,
                src.Agenda,
                src.Status
            ));

        // Communication mappings
        CreateMap<Dictionary<string, string>, CommunicationDto>()
            .ConstructUsing(src => MapToCommunicationDto(src));

        CreateMap<CreateCommunicationRequest, CommunicationDto>()
            .ConstructUsing(src => new CommunicationDto(
                Guid.NewGuid().ToString(),
                src.Date,
                src.Day,
                src.DiscussionTopic,
                src.TeamMembersInvolved,
                src.Deadline,
                src.Status
            ));

        // Project mappings
        CreateMap<Dictionary<string, string>, ProjectDto>()
            .ConstructUsing(src => MapToProjectDto(src));

        CreateMap<CreateProjectRequest, ProjectDto>()
            .ConstructUsing(src => new ProjectDto(
                Guid.NewGuid().ToString(),
                src.ProjectName,
                src.ProjectManager,
                src.StartDate,
                src.TargetEndDate,
                src.Status,
                src.Progress,
                src.Budget,
                src.ActualCost
            ));
    }

    private static TimesheetDto MapToTimesheetDto(Dictionary<string, string> src)
    {
        var id = src.GetValueOrDefault("Id") ?? Guid.NewGuid().ToString();
        var date = DateTime.TryParse(src.GetValueOrDefault("Date") ?? "", out var dt) ? dt : DateTime.Now;
        var projectName = src.GetValueOrDefault("ProjectName") ?? "";
        var startTime = TimeSpan.TryParse(src.GetValueOrDefault("StartTime") ?? "", out var st) ? st : TimeSpan.Zero;
        var endTime = TimeSpan.TryParse(src.GetValueOrDefault("EndTime") ?? "", out var et) ? et : TimeSpan.Zero;
        var totalHours = decimal.TryParse(src.GetValueOrDefault("TotalHours") ?? "0", out var th) ? th : 0;
        var status = src.GetValueOrDefault("Status") ?? "Pending";
        var notes = src.GetValueOrDefault("Notes") ?? "";
        return new TimesheetDto(id, date, projectName, startTime, endTime, totalHours, status, notes);
    }

    private static MailDto MapToMailDto(Dictionary<string, string> src)
    {
        var id = src.GetValueOrDefault("Id") ?? Guid.NewGuid().ToString();
        var from = src.GetValueOrDefault("From") ?? "";
        var to = src.GetValueOrDefault("To") ?? "";
        var subject = src.GetValueOrDefault("Subject") ?? "";
        var date = DateTime.TryParse(src.GetValueOrDefault("Date") ?? "", out var dt) ? dt : DateTime.Now;
        var status = src.GetValueOrDefault("Status") ?? "Pending";
        var priority = src.GetValueOrDefault("Priority") ?? "Medium";
        var body = src.GetValueOrDefault("Body") ?? "";
        return new MailDto(id, from, to, subject, date, status, priority, body);
    }

    private static TaskDto MapToTaskDto(Dictionary<string, string> src)
    {
        var id = src.GetValueOrDefault("Id") ?? Guid.NewGuid().ToString();
        var taskName = src.GetValueOrDefault("TaskName") ?? "";
        var assignedTo = src.GetValueOrDefault("AssignedTo") ?? "";
        var dueDate = DateTime.TryParse(src.GetValueOrDefault("DueDate") ?? "", out var dt) ? dt : DateTime.Now;
        var priority = src.GetValueOrDefault("Priority") ?? "Medium";
        var status = src.GetValueOrDefault("Status") ?? "Pending";
        var completionDate = DateTime.TryParse(src.GetValueOrDefault("CompletionDate") ?? "", out var cd) ? (DateTime?)cd : null;
        return new TaskDto(id, taskName, assignedTo, dueDate, priority, status, completionDate);
    }

    private static MeetingDto MapToMeetingDto(Dictionary<string, string> src)
    {
        var id = src.GetValueOrDefault("Id") ?? Guid.NewGuid().ToString();
        var date = DateTime.TryParse(src.GetValueOrDefault("Date") ?? "", out var dt) ? dt : DateTime.Now;
        var meetingTitle = src.GetValueOrDefault("MeetingTitle") ?? "";
        var attendees = src.GetValueOrDefault("Attendees") ?? "";
        var startTime = TimeSpan.TryParse(src.GetValueOrDefault("StartTime") ?? "", out var st) ? st : TimeSpan.Zero;
        var endTime = TimeSpan.TryParse(src.GetValueOrDefault("EndTime") ?? "", out var et) ? et : TimeSpan.Zero;
        var location = src.GetValueOrDefault("Location") ?? "";
        var agenda = src.GetValueOrDefault("Agenda") ?? "";
        var status = src.GetValueOrDefault("Status") ?? "Pending";
        return new MeetingDto(id, date, meetingTitle, attendees, startTime, endTime, location, agenda, status);
    }

    private static CommunicationDto MapToCommunicationDto(Dictionary<string, string> src)
    {
        var id = src.GetValueOrDefault("Id") ?? Guid.NewGuid().ToString();
        var date = DateTime.TryParse(src.GetValueOrDefault("Date") ?? "", out var dt) ? dt : DateTime.Now;
        var day = src.GetValueOrDefault("Day") ?? "";
        var discussionTopic = src.GetValueOrDefault("DiscussionTopic") ?? "";
        var teamMembersInvolved = src.GetValueOrDefault("TeamMembersInvolved") ?? "";
        var deadline = DateTime.TryParse(src.GetValueOrDefault("Deadline") ?? "", out var dl) ? dl : DateTime.Now;
        var status = src.GetValueOrDefault("Status") ?? "Pending";
        return new CommunicationDto(id, date, day, discussionTopic, teamMembersInvolved, deadline, status);
    }

    private static ProjectDto MapToProjectDto(Dictionary<string, string> src)
    {
        var id = src.GetValueOrDefault("Id") ?? Guid.NewGuid().ToString();
        var projectName = src.GetValueOrDefault("ProjectName") ?? "";
        var projectManager = src.GetValueOrDefault("ProjectManager") ?? "";
        var startDate = DateTime.TryParse(src.GetValueOrDefault("StartDate") ?? "", out var sd) ? sd : DateTime.Now;
        var targetEndDate = DateTime.TryParse(src.GetValueOrDefault("TargetEndDate") ?? "", out var ed) ? ed : DateTime.Now;
        var status = src.GetValueOrDefault("Status") ?? "Pending";
        var progress = decimal.TryParse(src.GetValueOrDefault("Progress") ?? "0", out var pr) ? pr : 0;
        var budget = decimal.TryParse(src.GetValueOrDefault("Budget") ?? "0", out var bg) ? bg : 0;
        var actualCost = decimal.TryParse(src.GetValueOrDefault("ActualCost") ?? "0", out var ac) ? ac : 0;
        return new ProjectDto(id, projectName, projectManager, startDate, targetEndDate, status, progress, budget, actualCost);
    }
}
