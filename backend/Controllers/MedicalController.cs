using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.IO;
using backend.Data;
using backend.Models;
using System.Net;
using System.Net.Mail;

namespace backend.Controllers
{
    public class ForgotPasswordRequest
    {
        public string Email { get; set; }
    }

    [Route("api/[controller]")]
    [ApiController]
    public class MedicalController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public MedicalController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        [HttpGet("get-profile")]
        public async Task<IActionResult> GetProfile()
        {
            var profile = await _context.UserProfiles.OrderByDescending(u => u.Id).FirstOrDefaultAsync();

            if (profile == null) return NotFound("No profile found");

            string fullImagePath = string.IsNullOrEmpty(profile.ProfilePicPath)
                ? "https://via.placeholder.com/150"
                : $"http://localhost:5139/Uploads/{profile.ProfilePicPath}";

            return Ok(new
            {
                name = profile.FullName,
                email = profile.Email,
                phone = profile.Phone,
                gender = profile.Gender,
                profilePic = fullImagePath
            });
        }

        [HttpPost("upload")]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> UploadRecord(
            IFormFile file,
            [FromForm] string fileName,
            [FromForm] string fileType)
        {
            if (file == null || file.Length == 0) return BadRequest("No file uploaded.");

            var uploadsFolder = Path.Combine(_env.ContentRootPath, "Uploads");
            if (!Directory.Exists(uploadsFolder)) Directory.CreateDirectory(uploadsFolder);

            var uniqueFileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
            var filePath = Path.Combine(uploadsFolder, uniqueFileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var record = new MedicalRecord
            {
                FileName = fileName,
                FileType = fileType,
                FilePath = uniqueFileName
            };

            _context.MedicalRecords.Add(record);
            await _context.SaveChangesAsync();

            return Ok(record);
        }

        [HttpGet("records")]
        public async Task<IActionResult> GetRecords()
        {
            return Ok(await _context.MedicalRecords.ToListAsync());
        }

        [HttpDelete("delete/{id}")]
        public async Task<IActionResult> DeleteRecord(int id)
        {
            var record = await _context.MedicalRecords.FindAsync(id);
            if (record == null) return NotFound();

            var filePath = Path.Combine(_env.ContentRootPath, "Uploads", record.FilePath ?? string.Empty);
            if (System.IO.File.Exists(filePath)) System.IO.File.Delete(filePath);

            _context.MedicalRecords.Remove(record);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Deleted!" });
        }

        [HttpPost("forgot-password")]
        public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordRequest request)
        {
            var user = await _context.UserProfiles.FirstOrDefaultAsync(u => u.Email == request.Email);

            if (user == null)
            {
                return Ok(new { message = "If the email exists, a reset link has been sent." });
            }

            try
            {
                var mail = new MailMessage();
                var smtpServer = new SmtpClient("smtp.gmail.com");

                mail.From = new MailAddress("your-email@gmail.com");
                mail.To.Add(request.Email);
                mail.Subject = "Password Reset Request";
                mail.Body = $"Hello {user.FullName}, click here to reset your password: http://localhost:3000/reset-password";

                smtpServer.Port = 587;
                smtpServer.Credentials = new NetworkCredential("your-email@gmail.com", "your-app-password");
                smtpServer.EnableSsl = true;

                await smtpServer.SendMailAsync(mail);

                return Ok(new { message = "Reset link sent successfully to your email!" });
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "Error sending email: " + ex.Message });
            }
        }
    }
}