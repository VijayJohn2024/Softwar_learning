using OfficeOpenXml;
using TeamLeadTracker.API.Middleware;
using TeamLeadTracker.API.Services.Mapper;
using TeamLeadTracker.API.Services.Storage;
using TeamLeadTracker.API.Services.Tracker;

var builder = WebApplication.CreateBuilder(args);

// License context for EPPlus
ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// AutoMapper
builder.Services.AddAutoMapper(typeof(TrackerMappingProfile));

// Core services
builder.Services.AddScoped<IFileStorageService, FileStorageService>();
builder.Services.AddScoped<ITrackerService, TrackerService>();

// CORS for Angular frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularApp", policy =>
    {
        policy.WithOrigins("http://localhost:4200", "http://localhost:3000")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

var app = builder.Build();

// Use CORS
app.UseCors("AllowAngularApp");

// Exception middleware
app.UseMiddleware<GlobalExceptionMiddleware>();

// Swagger
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
