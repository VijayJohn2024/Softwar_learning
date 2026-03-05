namespace TeamLeadTracker.API.Controllers;

using Microsoft.AspNetCore.Mvc;
using TeamLeadTracker.API.Models.DTOs;
using TeamLeadTracker.API.Services.Tracker;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class TimesheetController : ControllerBase
{
    private readonly ITrackerService _trackerService;
    private readonly ILogger<TimesheetController> _logger;

    public TimesheetController(ITrackerService trackerService, ILogger<TimesheetController> logger)
    {
        _trackerService = trackerService;
        _logger = logger;
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<TimesheetDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var result = await _trackerService.GetAllTimesheetsAsync();
        return Ok(result);
    }

    [HttpPost]
    [ProducesResponseType(typeof(TimesheetDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create([FromBody] CreateTimesheetRequest request)
    {
        var result = await _trackerService.CreateTimesheetAsync(request);
        return CreatedAtAction(nameof(GetAll), result);
    }

    [HttpPut("{rowIndex}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int rowIndex, [FromBody] CreateTimesheetRequest request)
    {
        var success = await _trackerService.UpdateTimesheetAsync(rowIndex, request);
        if (!success)
            return NotFound();
        return NoContent();
    }
}
