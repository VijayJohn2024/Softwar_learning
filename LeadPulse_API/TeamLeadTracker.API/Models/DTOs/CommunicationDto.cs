namespace TeamLeadTracker.API.Models.DTOs;

public record CommunicationDto(
    string Id,
    DateTime Date,
    string Day,
    string DiscussionTopic,
    string TeamMembersInvolved,
    DateTime Deadline,
    string Status
);
