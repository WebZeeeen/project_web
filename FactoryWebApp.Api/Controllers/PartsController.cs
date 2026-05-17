using FactoryWebApp.Api.DTOs.Parts;
using FactoryWebApp.Entity.Data;
using FactoryWebApp.Entity.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FactoryWebApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class PartsController : ControllerBase
    {
        private readonly FactoryDbContext _db;

        public PartsController(FactoryDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<PartListItemDto>>> GetParts([FromQuery] string? search, [FromQuery] int? categoryId)
        {
            var query = _db.Parts
                .AsNoTracking()
                .Include(p => p.Category)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(search))
            {
                query = query.Where(p => p.Name.Contains(search) || (p.Description != null && p.Description.Contains(search)));
            }

            if (categoryId.HasValue)
            {
                query = query.Where(p => p.CategoryId == categoryId.Value);
            }

            var parts = await query
                .OrderBy(p => p.Name)
                .Select(p => new PartListItemDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    Quantity = p.Quantity,
                    CategoryId = p.CategoryId,
                    CategoryName = p.Category != null ? p.Category.Name : string.Empty
                })
                .ToListAsync();

            return Ok(parts);
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<PartDetailDto>> GetPart(int id)
        {
            var part = await _db.Parts
                .AsNoTracking()
                .Include(p => p.Category)
                .Where(p => p.Id == id)
                .Select(p => new PartDetailDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    Quantity = p.Quantity,
                    CategoryId = p.CategoryId,
                    CategoryName = p.Category != null ? p.Category.Name : string.Empty
                })
                .FirstOrDefaultAsync();

            if (part is null)
            {
                return NotFound();
            }

            return Ok(part);
        }

        [HttpPatch("{id:int}/quantity")]
        public async Task<IActionResult> UpdateQuantity(int id, UpdateQuantityRequest request)
        {
            var part = await _db.Parts.FirstOrDefaultAsync(p => p.Id == id);
            if (part is null)
            {
                return NotFound();
            }

            part.Quantity = request.Quantity;
            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost]
        [Authorize(Roles = nameof(UserRole.Admin))]
        public async Task<ActionResult<PartDetailDto>> CreatePart(CreatePartRequest request)
        {
            var categoryExists = await _db.Categories.AnyAsync(c => c.Id == request.CategoryId);
            if (!categoryExists)
            {
                return BadRequest("Категория не найдена.");
            }

            var part = new Part
            {
                Name = request.Name.Trim(),
                Description = request.Description?.Trim(),
                Quantity = request.Quantity,
                CategoryId = request.CategoryId
            };

            _db.Parts.Add(part);
            await _db.SaveChangesAsync();

            var created = await GetPart(part.Id);
            return CreatedAtAction(nameof(GetPart), new { id = part.Id }, created.Value);
        }

        [HttpPut("{id:int}")]
        [Authorize(Roles = nameof(UserRole.Admin))]
        public async Task<IActionResult> UpdatePart(int id, UpdatePartRequest request)
        {
            var part = await _db.Parts.FirstOrDefaultAsync(p => p.Id == id);
            if (part is null)
            {
                return NotFound();
            }

            var categoryExists = await _db.Categories.AnyAsync(c => c.Id == request.CategoryId);
            if (!categoryExists)
            {
                return BadRequest("Категория не найдена.");
            }

            part.Name = request.Name.Trim();
            part.Description = request.Description?.Trim();
            part.Quantity = request.Quantity;
            part.CategoryId = request.CategoryId;

            await _db.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{id:int}")]
        [Authorize(Roles = nameof(UserRole.Admin))]
        public async Task<IActionResult> DeletePart(int id)
        {
            var part = await _db.Parts.FirstOrDefaultAsync(p => p.Id == id);
            if (part is null)
            {
                return NotFound();
            }

            _db.Parts.Remove(part);
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
