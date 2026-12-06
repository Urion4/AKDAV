
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("Cafeterias")]
public class Cafeteria
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int CafeteriaID { get; set; }

    [Required]
    public string Nombre { get; set; } = string.Empty;

    public string? Ubicacion { get; set; }

    public bool Activa { get; set; } = true;

    // Relaciones
    public ICollection<Usuario> Usuarios { get; set; } = new List<Usuario>();
    public ICollection<Producto> Productos { get; set; } = new List<Producto>();
    public ICollection<Pedido> Pedidos { get; set; } = new List<Pedido>();
}
