namespace TeamLeadTracker.API.Controllers;

using Microsoft.AspNetCore.Mvc;
using TeamLeadTracker.API.Models.DTOs;
using TeamLeadTracker.API.Services.Tracker;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class MailController : ControllerBase
{
    private readonly ITrackerService _trackerService;
    private readonly ILogger<MailController> _logger;

    public MailController(ITrackerService trackerService, ILogger<MailController> logger)
    {
        _trackerService = trackerService;
        _logger = logger;
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<MailDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll()
    {
        var result = await _trackerService.GetAllMailsAsync();
        return Ok(result);
    }

    [HttpPost]
    [ProducesResponseType(typeof(MailDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create([FromBody] CreateMailRequest request)
    {
        var result = await _trackerService.CreateMailAsync(request);
        return CreatedAtAction(nameof(GetAll), result);
    }

    [HttpPut("{rowIndex}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int rowIndex, [FromBody] CreateMailRequest request)
    {
        var success = await _trackerService.UpdateMailAsync(rowIndex, request);
        if (!success)
            return NotFound();
        return NoContent();
    }
}
