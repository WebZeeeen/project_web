using FactoryWebApp.Entity.Data;
using FactoryWebApp.Entity.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FactoryWebApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = nameof(UserRole.Admin))]
    public class WarehouseController : ControllerBase
    {
        private readonly FactoryDbContext _db;

        public WarehouseController(FactoryDbContext db)
        {
            _db = db;
        }

        [HttpGet("summary")]
        public async Task<IActionResult> GetSummary()
        {
            var totalPartsTypes = await _db.Parts.CountAsync();
            var totalUnits = await _db.Parts.SumAsync(p => p.Quantity);
            var totalCategories = await _db.Categories.CountAsync();
            var lowStockCount = await _db.Parts.CountAsync(p => p.Quantity <= 100);

            return Ok(new
            {
                totalPartsTypes,
                totalUnits,
                totalCategories,
                lowStockCount
            });
        }
    }
}
