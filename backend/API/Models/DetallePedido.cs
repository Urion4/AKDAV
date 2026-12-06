
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("DetallePedido")]
public class DetallePedido
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int DetalleID { get; set; }

    [Required]
    public int PedidoID { get; set; }

    [Required]
    public int ProductoID { get; set; }

    public int Cantidad { get; set; }

    [Column(TypeName = "decimal(10,2)")]
    public decimal PrecioUnitario { get; set; }

    [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
    [Column(TypeName = "decimal(21,2)")]
    public decimal Subtotal { get; private set; }

    // Relaciones
    [ForeignKey(nameof(PedidoID))]
    public Pedido? Pedido { get; set; }

    [ForeignKey(nameof(ProductoID))]
    public Producto? Producto { get; set; }
}
