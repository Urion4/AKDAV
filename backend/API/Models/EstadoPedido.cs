
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace API.Models;

[Table("EstadosPedido")]
public class EstadoPedido
{
    [Key]
    [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
    public int EstadoPedidoID { get; set; }

    [Required]
    public string NombreEstado { get; set; } = string.Empty;

    public string? Descripcion { get; set; }

    // Relaciones
    public ICollection<Pedido> Pedidos { get; set; } = new List<Pedido>();
}
