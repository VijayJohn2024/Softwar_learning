namespace TeamLeadTracker.API.Controllers;

using Microsoft.AspNetCore.Mvc;
using TeamLeadTracker.API.Models.DTOs;
using TeamLeadTracker.API.Services.Tracker;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class CommunicationController : ControllerBase
{
    private readonly ITrackerService _trackerService;
    private readonly ILogger<CommunicationController> _logger;

    public CommunicationController(ITrackerService trackerService, ILogger<CommunicationController> logger)
    {
        _trackerService = trackerService;
        _logger = logger;
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<CommunicationDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var result = await _trackerService.GetAllCommunicationsAsync();
        return Ok(result);
    }

    [HttpPost]
    [ProducesResponseType(typeof(CommunicationDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create([FromBody] CreateCommunicationRequest request)
    {
        var result = await _trackerService.CreateCommunicationAsync(request);
        return CreatedAtAction(nameof(GetAll), result);
    }

    [HttpPut("{rowIndex}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int rowIndex, [FromBody] CreateCommunicationRequest request)
    {
        var success = await _trackerService.UpdateCommunicationAsync(rowIndex, request);
        if (!success)
            return NotFound();
        return NoContent();
    }
}
