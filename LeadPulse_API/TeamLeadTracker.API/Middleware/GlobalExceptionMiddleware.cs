namespace TeamLeadTracker.API.Middleware;

using System.Net;
using System.Text.Json;
using TeamLeadTracker.API.Exceptions;

public class GlobalExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<GlobalExceptionMiddleware> _logger;

    public GlobalExceptionMiddleware(RequestDelegate next, ILogger<GlobalExceptionMiddleware> logger)
    {
        _next = next;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _next(context);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Unhandled exception occurred");
            await HandleExceptionAsync(context, ex);
        }
    }

    private static Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        context.Response.ContentType = "application/json";

        var response = new
        {
            message = exception.Message,
            timestamp = DateTime.UtcNow,
            path = context.Request.Path
        };

        return exception switch
        {
            FileLockedException fle => HandleFileLockedException(context, fle, response),
            IOException ioe => HandleIOException(context, ioe, response),
            _ => HandleGeneralException(context, exception, response)
        };
    }

    private static Task HandleFileLockedException(HttpContext context, FileLockedException ex, object response)
    {
        context.Response.StatusCode = StatusCodes.Status409Conflict;
        return context.Response.WriteAsJsonAsync(new { error = "File is locked", details = ex.Message });
    }

    private static Task HandleIOException(HttpContext context, IOException ex, object response)
    {
        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        return context.Response.WriteAsJsonAsync(new { error = "IO error", details = ex.Message });
    }

    private static Task HandleGeneralException(HttpContext context, Exception ex, object response)
    {
        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        return context.Response.WriteAsJsonAsync(new { error = "Internal server error", details = ex.Message });
    }
}
