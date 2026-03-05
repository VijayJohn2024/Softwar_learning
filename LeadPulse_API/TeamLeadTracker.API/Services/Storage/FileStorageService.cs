namespace TeamLeadTracker.API.Services.Storage;

using OfficeOpenXml;
using System.Collections.Concurrent;

/// <summary>
/// Service to handle Excel file I/O with file locking to prevent concurrent write corruption.
/// Uses OS-level file locks and a named Mutex for cross-process synchronization.
/// </summary>
public interface IFileStorageService
{
    Task<List<Dictionary<string, string>>> ReadModuleAsync(string moduleName);
    Task AppendRowAsync(string moduleName, List<string> values);
    Task<bool> UpdateRowAsync(string moduleName, int rowIndex, Dictionary<int, string> columnValues);
}

public class FileStorageService : IFileStorageService
{
    private readonly string _filePath;
    private readonly ILogger<FileStorageService> _logger;
    private static readonly ConcurrentDictionary<string, Mutex> FileLocks = new();

    public FileStorageService(IConfiguration configuration, ILogger<FileStorageService> logger)
    {
        // EPPlus requires a license context in v5+. For development, use non-commercial license.
        ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

        _filePath = configuration["StorageSettings:TrackerFilePath"] ?? "Monthly_Responsibility_Tracker.xlsx";
        _logger = logger;
    }

    public async Task<List<Dictionary<string, string>>> ReadModuleAsync(string moduleName)
    {
        try
        {
            if (!File.Exists(_filePath))
            {
                _logger.LogWarning($"Tracker file not found at: {_filePath}");
                return new List<Dictionary<string, string>>();
            }

            var result = new List<Dictionary<string, string>>();

            using (var stream = new FileStream(_filePath, FileMode.Open, FileAccess.Read, FileShare.Read))
            using (var package = new ExcelPackage(stream))
            {
                var worksheet = package.Workbook.Worksheets[moduleName];
                if (worksheet == null)
                {
                    _logger.LogWarning($"Worksheet '{moduleName}' not found");
                    return result;
                }

                if (worksheet.Dimension?.Rows < 2)
                    return result; // Only header, no data

                for (int row = 2; row <= worksheet.Dimension.Rows; row++)
                {
                    var rowData = new Dictionary<string, string>();
                    bool isEmpty = true;

                    for (int col = 1; col <= worksheet.Dimension.End.Column; col++)
                    {
                        var headerCell = worksheet.Cells[1, col];
                        var dataCell = worksheet.Cells[row, col];
                        string key = headerCell.Value?.ToString() ?? $"col{col}";
                        string value = dataCell.Value?.ToString() ?? string.Empty;

                        if (!string.IsNullOrWhiteSpace(value))
                            isEmpty = false;

                        rowData[key] = value;
                    }

                    if (!isEmpty)
                        result.Add(rowData);
                }
            }

            return result;
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error reading module '{moduleName}': {ex.Message}");
            throw;
        }
    }

    public async Task AppendRowAsync(string moduleName, List<string> values)
    {
        var lockKey = $"tracker_{moduleName}";
        var mutex = FileLocks.GetOrAdd(lockKey, _ => new Mutex(false, lockKey));

        try
        {
            if (!mutex.WaitOne(TimeSpan.FromSeconds(10)))
                throw new Exceptions.FileLockedException($"Could not acquire lock on module '{moduleName}' within timeout");

            // Ensure file exists; create if needed
            if (!File.Exists(_filePath))
                CreateDefaultTrackerFile();

            using (var stream = new FileStream(_filePath, FileMode.Open, FileAccess.ReadWrite, FileShare.None))
            using (var package = new ExcelPackage(stream))
            {
                var worksheet = package.Workbook.Worksheets[moduleName];
                if (worksheet == null)
                {
                    worksheet = package.Workbook.Worksheets.Add(moduleName);
                    // Add header row if new sheet
                    for (int col = 1; col <= values.Count; col++)
                        worksheet.Cells[1, col].Value = $"Column{col}";
                }

                int nextRow = (worksheet.Dimension?.Rows ?? 0) + 1;
                if (nextRow == 1) nextRow = 2; // Skip header

                for (int col = 0; col < values.Count; col++)
                {
                    worksheet.Cells[nextRow, col + 1].Value = values[col];
                }

                package.Save();
                _logger.LogInformation($"Row appended to '{moduleName}' at row {nextRow}");
            }
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error appending row to '{moduleName}': {ex.Message}");
            throw;
        }
        finally
        {
            mutex.ReleaseMutex();
        }
    }

    public async Task<bool> UpdateRowAsync(string moduleName, int rowIndex, Dictionary<int, string> columnValues)
    {
        var lockKey = $"tracker_{moduleName}";
        var mutex = FileLocks.GetOrAdd(lockKey, _ => new Mutex(false, lockKey));

        try
        {
            if (!mutex.WaitOne(TimeSpan.FromSeconds(10)))
                throw new Exceptions.FileLockedException($"Could not acquire lock on module '{moduleName}' within timeout");

            if (!File.Exists(_filePath))
                return false;

            using (var stream = new FileStream(_filePath, FileMode.Open, FileAccess.ReadWrite, FileShare.None))
            using (var package = new ExcelPackage(stream))
            {
                var worksheet = package.Workbook.Worksheets[moduleName];
                if (worksheet == null)
                    return false;

                // rowIndex is 1-based from API perspective; convert to Excel row (add 1 for header)
                int excelRow = rowIndex + 1;
                if (excelRow > worksheet.Dimension?.Rows)
                    return false;

                foreach (var kvp in columnValues)
                {
                    worksheet.Cells[excelRow, kvp.Key + 1].Value = kvp.Value;
                }

                package.Save();
                _logger.LogInformation($"Row {rowIndex} updated in '{moduleName}'");
                return true;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error updating row {rowIndex} in '{moduleName}': {ex.Message}");
            throw;
        }
        finally
        {
            mutex.ReleaseMutex();
        }
    }

    private void CreateDefaultTrackerFile()
    {
        using (var package = new ExcelPackage())
        {
            var modules = new[] { "Timesheet", "Mail", "Task", "Meeting", "Communication", "Project" };
            foreach (var module in modules)
            {
                var worksheet = package.Workbook.Worksheets.Add(module);
                // Add default headers
                worksheet.Cells[1, 1].Value = "Id";
                worksheet.Cells[1, 2].Value = "Date";
                worksheet.Cells[1, 3].Value = "Status";
            }
            package.SaveAs(new FileInfo(_filePath));
        }
    }
}
