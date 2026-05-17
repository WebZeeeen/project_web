using FactoryWebApp.Entity.Models;

namespace FactoryWebApp.Api.Services
{
    public interface IJwtTokenService
    {
        string GenerateToken(AppUser user);
    }
}
