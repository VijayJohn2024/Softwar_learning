namespace TeamLeadTracker.API.Exceptions;

public class FileLockedException : Exception
{
    public FileLockedException() : base() { }

    public FileLockedException(string? message) : base(message) { }

    public FileLockedException(string? message, Exception? innerException) : base(message, innerException) { }
}
