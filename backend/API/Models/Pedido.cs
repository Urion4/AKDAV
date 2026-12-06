
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("Pedidos")]
public class Pedido
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int PedidoID { get; set; }

    [Required]
    public int UsuarioID { get; set; }

    [Required]
    public int CafeteriaID { get; set; }

    [Required]
    public int EstadoPedidoID { get; set; }

    public DateTime FechaPedido { get; set; }

    [Column(TypeName = "decimal(10,2)")]
    public decimal Total { get; set; }

    // Relaciones
    [ForeignKey(nameof(UsuarioID))]
    public Usuario? Usuario { get; set; }

    [ForeignKey(nameof(CafeteriaID))]
    public Cafeteria? Cafeteria { get; set; }

    [ForeignKey(nameof(EstadoPedidoID))]
    public EstadoPedido? EstadoPedido { get; set; }

    public ICollection<DetallePedido> Detalles { get; set; } = new List<DetallePedido>();
}
