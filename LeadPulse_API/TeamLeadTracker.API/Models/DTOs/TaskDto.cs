namespace TeamLeadTracker.API.Models.DTOs;

public record TaskDto(
    string Id,
    string TaskName,
    string AssignedTo,
    DateTime DueDate,
    string Priority,
    string Status,
    DateTime? CompletionDate
);
