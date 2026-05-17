using System.ComponentModel.DataAnnotations;

namespace FactoryWebApp.Entity.Models
{
    public class Part
    {
        public int Id { get; set; }

        [Required, MaxLength(150)]
        public string Name { get; set; } = string.Empty;

        [MaxLength(500)]
        public string? Description { get; set; }

        public int Quantity { get; set; }

        public int CategoryId { get; set; }

        public Category? Category { get; set; }
    }
}
