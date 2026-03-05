namespace TeamLeadTracker.API.Controllers;

using Microsoft.AspNetCore.Mvc;
using TeamLeadTracker.API.Models.DTOs;
using TeamLeadTracker.API.Services.Tracker;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class MeetingController : ControllerBase
{
    private readonly ITrackerService _trackerService;
    private readonly ILogger<MeetingController> _logger;

    public MeetingController(ITrackerService trackerService, ILogger<MeetingController> logger)
    {
        _trackerService = trackerService;
        _logger = logger;
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<MeetingDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var result = await _trackerService.GetAllMeetingsAsync();
        return Ok(result);
    }

    [HttpPost]
    [ProducesResponseType(typeof(MeetingDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create([FromBody] CreateMeetingRequest request)
    {
        var result = await _trackerService.CreateMeetingAsync(request);
        return CreatedAtAction(nameof(GetAll), result);
    }

    [HttpPut("{rowIndex}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int rowIndex, [FromBody] CreateMeetingRequest request)
    {
        var success = await _trackerService.UpdateMeetingAsync(rowIndex, request);
        if (!success)
            return NotFound();
        return NoContent();
    }
}
