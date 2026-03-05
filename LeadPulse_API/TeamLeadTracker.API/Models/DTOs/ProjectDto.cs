namespace TeamLeadTracker.API.Models.DTOs;

public record ProjectDto(
    string Id,
    string ProjectName,
    string ProjectManager,
    DateTime StartDate,
    DateTime TargetEndDate,
    string Status,
    decimal Progress,
    decimal Budget,
    decimal ActualCost
);
