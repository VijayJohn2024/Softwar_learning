namespace TeamLeadTracker.API.Models.DTOs;

public record MailDto(
    string Id,
    string From,
    string To,
    string Subject,
    DateTime Date,
    string Status,
    string Priority,
    string Body
);
