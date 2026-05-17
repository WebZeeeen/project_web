using FactoryWebApp.Entity.Models;
using Microsoft.EntityFrameworkCore;

namespace FactoryWebApp.Entity.Data
{
    public static class DataSeeder
    {
        public static async Task EnsureSeededAsync(FactoryDbContext db)
        {
            await db.Database.EnsureCreatedAsync();

            if (await db.Users.AnyAsync())
            {
                return;
            }

            var admin = new AppUser
            {
                UserName = "admin",
                PasswordHash = PasswordHasher.HashPassword("Admin123!"),
                Role = UserRole.Admin
            };

            var employee = new AppUser
            {
                UserName = "employee",
                PasswordHash = PasswordHasher.HashPassword("Employee123!"),
                Role = UserRole.Employee
            };

            var categories = new List<Category>
            {
                new() { Name = "Буксы", Description = "Буксовые узлы и корпуса" },
                new() { Name = "Крепеж", Description = "Болты, гайки, шпильки" },
                new() { Name = "Подшипники", Description = "Роликовые и шариковые" }
            };

            var parts = new List<Part>
            {
                new() { Name = "Букса типа 100", Description = "Для грузовых вагонов", Quantity = 120, Category = categories[0] },
                new() { Name = "Корпус буксы 200", Description = "Литой корпус", Quantity = 45, Category = categories[0] },
                new() { Name = "Гайка М20", Description = "Высокопрочная", Quantity = 780, Category = categories[1] },
                new() { Name = "Болт М24", Description = "Класс прочности 10.9", Quantity = 640, Category = categories[1] },
                new() { Name = "Подшипник 302", Description = "Роликовый", Quantity = 320, Category = categories[2] }
            };

            await db.Users.AddRangeAsync(admin, employee);
            await db.Categories.AddRangeAsync(categories);
            await db.Parts.AddRangeAsync(parts);
            await db.SaveChangesAsync();
        }
    }
}
