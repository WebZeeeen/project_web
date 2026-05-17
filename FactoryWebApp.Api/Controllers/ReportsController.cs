using FactoryWebApp.Api.DTOs.Reports;
using FactoryWebApp.Entity.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FactoryWebApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ReportsController : ControllerBase
    {
        private readonly FactoryDbContext _db;

        public ReportsController(FactoryDbContext db)
        {
            _db = db;
        }

        [HttpGet("stock")]
        public async Task<ActionResult<IEnumerable<WarehouseReportItemDto>>> GetStockReport([FromQuery] int? categoryId, [FromQuery] int? minQuantity, [FromQuery] int? maxQuantity)
        {
            var query = _db.Parts
                .AsNoTracking()
                .Include(p => p.Category)
                .AsQueryable();

            if (categoryId.HasValue)
            {
                query = query.Where(p => p.CategoryId == categoryId.Value);
            }

            if (minQuantity.HasValue)
            {
                query = query.Where(p => p.Quantity >= minQuantity.Value);
            }

            if (maxQuantity.HasValue)
            {
                query = query.Where(p => p.Quantity <= maxQuantity.Value);
            }

            var report = await query
                .OrderBy(p => p.Name)
                .Select(p => new WarehouseReportItemDto
                {
                    PartId = p.Id,
                    PartName = p.Name,
                    CategoryName = p.Category != null ? p.Category.Name : string.Empty,
                    Quantity = p.Quantity,
                    Status = p.Quantity <= 20
                        ? "Критический остаток"
                        : p.Quantity <= 100
                            ? "Низкий запас"
                            : "Нормальный запас"
                })
                .ToListAsync();

            return Ok(report);
        }
    }
}
