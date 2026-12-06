
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("Productos")]
public class Producto
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int ProductoID { get; set; }

    [Required]
    public int CategoriaID { get; set; }

    [Required]
    public int CafeteriaID { get; set; }

    [Required]
    public string Nombre { get; set; } = string.Empty;

    public string? Descripcion { get; set; }

    [Column(TypeName = "decimal(10,2)")]
    public decimal Precio { get; set; }

    public string? ImagenURL { get; set; }

    public bool Disponible { get; set; } = true;

    // Relaciones
    [ForeignKey(nameof(CategoriaID))]
    public Categoria? Categoria { get; set; }

    [ForeignKey(nameof(CafeteriaID))]
    public Cafeteria? Cafeteria { get; set; }

    public ICollection<DetallePedido> DetallesPedido { get; set; } = new List<DetallePedido>();
}
