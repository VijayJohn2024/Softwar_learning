namespace TeamLeadTracker.API.Services.Tracker;

using AutoMapper;
using TeamLeadTracker.API.Models.DTOs;
using TeamLeadTracker.API.Services.Storage;

public interface ITrackerService
{
    Task<List<TimesheetDto>> GetAllTimesheetsAsync();
    Task<TimesheetDto> CreateTimesheetAsync(CreateTimesheetRequest request);
    Task<bool> UpdateTimesheetAsync(int rowIndex, CreateTimesheetRequest request);

    Task<List<MailDto>> GetAllMailsAsync();
    Task<MailDto> CreateMailAsync(CreateMailRequest request);
    Task<bool> UpdateMailAsync(int rowIndex, CreateMailRequest request);

    Task<List<TaskDto>> GetAllTasksAsync();
    Task<TaskDto> CreateTaskAsync(CreateTaskRequest request);
    Task<bool> UpdateTaskAsync(int rowIndex, CreateTaskRequest request);

    Task<List<MeetingDto>> GetAllMeetingsAsync();
    Task<MeetingDto> CreateMeetingAsync(CreateMeetingRequest request);
    Task<bool> UpdateMeetingAsync(int rowIndex, CreateMeetingRequest request);

    Task<List<CommunicationDto>> GetAllCommunicationsAsync();
    Task<CommunicationDto> CreateCommunicationAsync(CreateCommunicationRequest request);
    Task<bool> UpdateCommunicationAsync(int rowIndex, CreateCommunicationRequest request);

    Task<List<ProjectDto>> GetAllProjectsAsync();
    Task<ProjectDto> CreateProjectAsync(CreateProjectRequest request);
    Task<bool> UpdateProjectAsync(int rowIndex, CreateProjectRequest request);
}

public class TrackerService : ITrackerService
{
    private readonly IFileStorageService _fileStorageService;
    private readonly IMapper _mapper;
    private readonly ILogger<TrackerService> _logger;

    public TrackerService(IFileStorageService fileStorageService, IMapper mapper, ILogger<TrackerService> logger)
    {
        _fileStorageService = fileStorageService;
        _mapper = mapper;
        _logger = logger;
    }

    // Timesheet operations
    public async Task<List<TimesheetDto>> GetAllTimesheetsAsync()
    {
        var rows = await _fileStorageService.ReadModuleAsync("Timesheet");
        return _mapper.Map<List<TimesheetDto>>(rows);
    }

    public async Task<TimesheetDto> CreateTimesheetAsync(CreateTimesheetRequest request)
    {
        var dto = _mapper.Map<TimesheetDto>(request);
        var values = new List<string>
        {
            dto.Id, dto.Date.ToString("yyyy-MM-dd"), dto.ProjectName,
            dto.StartTime.ToString(), dto.EndTime.ToString(),
            dto.TotalHours.ToString(), dto.Status, dto.Notes
        };
        await _fileStorageService.AppendRowAsync("Timesheet", values);
        return dto;
    }

    public async Task<bool> UpdateTimesheetAsync(int rowIndex, CreateTimesheetRequest request)
    {
        var dto = _mapper.Map<TimesheetDto>(request);
        var columnValues = new Dictionary<int, string>
        {
            { 0, dto.Id },
            { 1, dto.Date.ToString("yyyy-MM-dd") },
            { 2, dto.ProjectName },
            { 3, dto.StartTime.ToString() },
            { 4, dto.EndTime.ToString() },
            { 5, dto.TotalHours.ToString() },
            { 6, dto.Status },
            { 7, dto.Notes }
        };
        return await _fileStorageService.UpdateRowAsync("Timesheet", rowIndex, columnValues);
    }

    // Mail operations
    public async Task<List<MailDto>> GetAllMailsAsync()
    {
        var rows = await _fileStorageService.ReadModuleAsync("Mail");
        return _mapper.Map<List<MailDto>>(rows);
    }

    public async Task<MailDto> CreateMailAsync(CreateMailRequest request)
    {
        var dto = _mapper.Map<MailDto>(request);
        var values = new List<string>
        {
            dto.Id, dto.From, dto.To, dto.Subject,
            dto.Date.ToString("yyyy-MM-dd"), dto.Status, dto.Priority, dto.Body
        };
        await _fileStorageService.AppendRowAsync("Mail", values);
        return dto;
    }

    public async Task<bool> UpdateMailAsync(int rowIndex, CreateMailRequest request)
    {
        var dto = _mapper.Map<MailDto>(request);
        var columnValues = new Dictionary<int, string>
        {
            { 0, dto.Id },
            { 1, dto.From },
            { 2, dto.To },
            { 3, dto.Subject },
            { 4, dto.Date.ToString("yyyy-MM-dd") },
            { 5, dto.Status },
            { 6, dto.Priority },
            { 7, dto.Body }
        };
        return await _fileStorageService.UpdateRowAsync("Mail", rowIndex, columnValues);
    }

    // Task operations
    public async Task<List<TaskDto>> GetAllTasksAsync()
    {
        var rows = await _fileStorageService.ReadModuleAsync("Task");
        return _mapper.Map<List<TaskDto>>(rows);
    }

    public async Task<TaskDto> CreateTaskAsync(CreateTaskRequest request)
    {
        var dto = _mapper.Map<TaskDto>(request);
        var values = new List<string>
        {
            dto.Id, dto.TaskName, dto.AssignedTo,
            dto.DueDate.ToString("yyyy-MM-dd"), dto.Priority,
            dto.Status, dto.CompletionDate?.ToString("yyyy-MM-dd") ?? ""
        };
        await _fileStorageService.AppendRowAsync("Task", values);
        return dto;
    }

    public async Task<bool> UpdateTaskAsync(int rowIndex, CreateTaskRequest request)
    {
        var dto = _mapper.Map<TaskDto>(request);
        var columnValues = new Dictionary<int, string>
        {
            { 0, dto.Id },
            { 1, dto.TaskName },
            { 2, dto.AssignedTo },
            { 3, dto.DueDate.ToString("yyyy-MM-dd") },
            { 4, dto.Priority },
            { 5, dto.Status },
            { 6, dto.CompletionDate?.ToString("yyyy-MM-dd") ?? "" }
        };
        return await _fileStorageService.UpdateRowAsync("Task", rowIndex, columnValues);
    }

    // Meeting operations
    public async Task<List<MeetingDto>> GetAllMeetingsAsync()
    {
        var rows = await _fileStorageService.ReadModuleAsync("Meeting");
        return _mapper.Map<List<MeetingDto>>(rows);
    }

    public async Task<MeetingDto> CreateMeetingAsync(CreateMeetingRequest request)
    {
        var dto = _mapper.Map<MeetingDto>(request);
        var values = new List<string>
        {
            dto.Id, dto.Date.ToString("yyyy-MM-dd"), dto.MeetingTitle,
            dto.Attendees, dto.StartTime.ToString(), dto.EndTime.ToString(),
            dto.Location, dto.Agenda, dto.Status
        };
        await _fileStorageService.AppendRowAsync("Meeting", values);
        return dto;
    }

    public async Task<bool> UpdateMeetingAsync(int rowIndex, CreateMeetingRequest request)
    {
        var dto = _mapper.Map<MeetingDto>(request);
        var columnValues = new Dictionary<int, string>
        {
            { 0, dto.Id },
            { 1, dto.Date.ToString("yyyy-MM-dd") },
            { 2, dto.MeetingTitle },
            { 3, dto.Attendees },
            { 4, dto.StartTime.ToString() },
            { 5, dto.EndTime.ToString() },
            { 6, dto.Location },
            { 7, dto.Agenda },
            { 8, dto.Status }
        };
        return await _fileStorageService.UpdateRowAsync("Meeting", rowIndex, columnValues);
    }

    // Communication operations
    public async Task<List<CommunicationDto>> GetAllCommunicationsAsync()
    {
        var rows = await _fileStorageService.ReadModuleAsync("Communication");
        return _mapper.Map<List<CommunicationDto>>(rows);
    }

    public async Task<CommunicationDto> CreateCommunicationAsync(CreateCommunicationRequest request)
    {
        var dto = _mapper.Map<CommunicationDto>(request);
        var values = new List<string>
        {
            dto.Id, dto.Date.ToString("yyyy-MM-dd"), dto.Day,
            dto.DiscussionTopic, dto.TeamMembersInvolved,
            dto.Deadline.ToString("yyyy-MM-dd"), dto.Status
        };
        await _fileStorageService.AppendRowAsync("Communication", values);
        return dto;
    }

    public async Task<bool> UpdateCommunicationAsync(int rowIndex, CreateCommunicationRequest request)
    {
        var dto = _mapper.Map<CommunicationDto>(request);
        var columnValues = new Dictionary<int, string>
        {
            { 0, dto.Id },
            { 1, dto.Date.ToString("yyyy-MM-dd") },
            { 2, dto.Day },
            { 3, dto.DiscussionTopic },
            { 4, dto.TeamMembersInvolved },
            { 5, dto.Deadline.ToString("yyyy-MM-dd") },
            { 6, dto.Status }
        };
        return await _fileStorageService.UpdateRowAsync("Communication", rowIndex, columnValues);
    }

    // Project operations
    public async Task<List<ProjectDto>> GetAllProjectsAsync()
    {
        var rows = await _fileStorageService.ReadModuleAsync("Project");
        return _mapper.Map<List<ProjectDto>>(rows);
    }

    public async Task<ProjectDto> CreateProjectAsync(CreateProjectRequest request)
    {
        var dto = _mapper.Map<ProjectDto>(request);
        var values = new List<string>
        {
            dto.Id, dto.ProjectName, dto.ProjectManager,
            dto.StartDate.ToString("yyyy-MM-dd"), dto.TargetEndDate.ToString("yyyy-MM-dd"),
            dto.Status, dto.Progress.ToString(), dto.Budget.ToString(), dto.ActualCost.ToString()
        };
        await _fileStorageService.AppendRowAsync("Project", values);
        return dto;
    }

    public async Task<bool> UpdateProjectAsync(int rowIndex, CreateProjectRequest request)
    {
        var dto = _mapper.Map<ProjectDto>(request);
        var columnValues = new Dictionary<int, string>
        {
            { 0, dto.Id },
            { 1, dto.ProjectName },
            { 2, dto.ProjectManager },
            { 3, dto.StartDate.ToString("yyyy-MM-dd") },
            { 4, dto.TargetEndDate.ToString("yyyy-MM-dd") },
            { 5, dto.Status },
            { 6, dto.Progress.ToString() },
            { 7, dto.Budget.ToString() },
            { 8, dto.ActualCost.ToString() }
        };
        return await _fileStorageService.UpdateRowAsync("Project", rowIndex, columnValues);
    }
}
