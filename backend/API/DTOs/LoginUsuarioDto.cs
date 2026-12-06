
using System.ComponentModel.DataAnnotations;

namespace API.DTOs;

public class LoginUsuarioDto
{
    [Required]
    [StringLength(50)]
    public string NombreUsuario { get; set; } = string.Empty;

    [Required]
    public string Contrasena { get; set; } = string.Empty;
}
