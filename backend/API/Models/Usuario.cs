
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("Usuarios")]
public class Usuario
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int UsuarioID { get; set; }

    [Required]
    public int RolID { get; set; }

    public int? CafeteriaID { get; set; }

    [StringLength(80)]
    public string? Nombre { get; set; }

    [StringLength(100)]
    public string? Apellido { get; set; }

    [Required]
    [StringLength(50)]
    public string NombreUsuario { get; set; } = string.Empty;

    [StringLength(150)]
    public string? Correo { get; set; }

    [Required]
    [StringLength(255)]
    public string ContrasenaHash { get; set; } = string.Empty;

    [StringLength(30)]
    public string? Matricula { get; set; }

    public bool Activo { get; set; } = true;

    public DateTime FechaRegistro { get; set; }

    [ForeignKey(nameof(RolID))]
    public Rol? Rol { get; set; }
}
