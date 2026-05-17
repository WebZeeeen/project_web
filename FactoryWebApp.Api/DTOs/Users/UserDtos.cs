using FactoryWebApp.Entity.Models;
using System.ComponentModel.DataAnnotations;

namespace FactoryWebApp.Api.DTOs.Users
{
    public class UserDto
    {
        public int Id { get; set; }
        public string UserName { get; set; } = string.Empty;
        public UserRole Role { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class UpdateUserRoleRequest
    {
        [Required]
        public UserRole Role { get; set; }
    }
}
