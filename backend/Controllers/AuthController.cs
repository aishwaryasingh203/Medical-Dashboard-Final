using Microsoft.AspNetCore.Mvc;
using backend.Data;
using backend.Models;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

[HttpPost("signup")]
public async Task<IActionResult> Signup([FromForm] UserProfile model, IFormFile? ProfilePic)
{
    if (ProfilePic != null)
    {
        var uploads = Path.Combine(Directory.GetCurrentDirectory(), "Uploads");
        if (!Directory.Exists(uploads)) Directory.CreateDirectory(uploads);
        
        var fileName = Guid.NewGuid().ToString() + Path.GetExtension(ProfilePic.FileName);
        var filePath = Path.Combine(uploads, fileName);
        
        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await ProfilePic.CopyToAsync(stream);
        }
        model.ProfilePicPath = fileName;
    }

    _context.UserProfiles.Add(model);
    await _context.SaveChangesAsync();
    return Ok(new { message = "User Registered!" });
}
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto loginData)
        {
            try
            {
                var user = await _context.UserProfiles
                    .FirstOrDefaultAsync(u => u.Email == loginData.Email && u.Password == loginData.Password);

                if (user == null)
                {
                    return Unauthorized("Invalid Email or Password!");
                }

                return Ok(new
                {
                    message = "Login Successful",
                    user = new
                    {
                        name = user.FullName,
                        email = user.Email,
                        phone = user.Phone,
                        gender = user.Gender
                    }
                });
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Login Error: {ex.Message}");
            }
        }
    }

    public class LoginDto
    {
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }
}