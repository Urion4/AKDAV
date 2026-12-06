
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("Roles")]
public class Rol
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int RolID { get; set; }

    [Required]
    [StringLength(30)]
    public string NombreRol { get; set; } = string.Empty;

    [StringLength(150)]
    public string? Descripcion { get; set; }
}
