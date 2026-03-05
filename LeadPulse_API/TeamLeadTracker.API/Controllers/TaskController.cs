namespace TeamLeadTracker.API.Controllers;

using Microsoft.AspNetCore.Mvc;
using TeamLeadTracker.API.Models.DTOs;
using TeamLeadTracker.API.Services.Tracker;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class TaskController : ControllerBase
{
    private readonly ITrackerService _trackerService;
    private readonly ILogger<TaskController> _logger;

    public TaskController(ITrackerService trackerService, ILogger<TaskController> logger)
    {
        _trackerService = trackerService;
        _logger = logger;
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<TaskDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var result = await _trackerService.GetAllTasksAsync();
        return Ok(result);
    }

    [HttpPost]
    [ProducesResponseType(typeof(TaskDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create([FromBody] CreateTaskRequest request)
    {
        var result = await _trackerService.CreateTaskAsync(request);
        return CreatedAtAction(nameof(GetAll), result);
    }

    [HttpPut("{rowIndex}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int rowIndex, [FromBody] CreateTaskRequest request)
    {
        var success = await _trackerService.UpdateTaskAsync(rowIndex, request);
        if (!success)
            return NotFound();
        return NoContent();
    }
}
