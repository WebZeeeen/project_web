using System.ComponentModel.DataAnnotations;

namespace FactoryWebApp.Api.DTOs.Parts
{
    public class PartListItemDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public string? Description { get; set; }
        public int CategoryId { get; set; }
        public string CategoryName { get; set; } = string.Empty;
    }

    public class PartDetailDto : PartListItemDto
    {
    }

    public class CreatePartRequest
    {
        [Required, MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Description { get; set; }

        [Range(0, int.MaxValue)]
        public int Quantity { get; set; }

        [Required]
        public int CategoryId { get; set; }
    }

    public class UpdatePartRequest
    {
        [Required, MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Description { get; set; }

        [Range(0, int.MaxValue)]
        public int Quantity { get; set; }

        [Required]
        public int CategoryId { get; set; }
    }

    public class UpdateQuantityRequest
    {
        [Range(0, int.MaxValue)]
        public int Quantity { get; set; }
    }
}
