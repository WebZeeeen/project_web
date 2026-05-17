using FactoryWebApp.Api.DTOs.Auth;
using FactoryWebApp.Api.Services;
using FactoryWebApp.Entity.Data;
using FactoryWebApp.Entity.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace FactoryWebApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly FactoryDbContext _db;
        private readonly IJwtTokenService _jwtTokenService;

        public AuthController(FactoryDbContext db, IJwtTokenService jwtTokenService)
        {
            _db = db;
            _jwtTokenService = jwtTokenService;
        }

        [HttpPost("register")]
        public async Task<ActionResult<AuthResponse>> Register(RegisterRequest request)
        {
            var normalized = request.UserName.Trim().ToLowerInvariant();
            var exists = await _db.Users.AnyAsync(x => x.UserName.ToLower() == normalized);
            if (exists)
            {
                return BadRequest("Пользователь с таким логином уже существует.");
            }

            var user = new AppUser
            {
                UserName = request.UserName.Trim(),
                PasswordHash = PasswordHasher.HashPassword(request.Password),
                Role = UserRole.Employee
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            var token = _jwtTokenService.GenerateToken(user);
            return Ok(new AuthResponse
            {
                Token = token,
                UserName = user.UserName,
                Role = user.Role.ToString()
            });
        }

        [HttpPost("login")]
        public async Task<ActionResult<AuthResponse>> Login(LoginRequest request)
        {
            var user = await _db.Users.FirstOrDefaultAsync(x => x.UserName == request.UserName.Trim());
            if (user is null || !PasswordHasher.VerifyPassword(request.Password, user.PasswordHash))
            {
                return Unauthorized("Неверный логин или пароль.");
            }

            var token = _jwtTokenService.GenerateToken(user);
            return Ok(new AuthResponse
            {
                Token = token,
                UserName = user.UserName,
                Role = user.Role.ToString()
            });
        }
    }
}
