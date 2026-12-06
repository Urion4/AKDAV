using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using API.Models;

namespace API.Models;

[Table("Opiniones")]
public class Opinion
{
    [Key]
    public int OpinionID { get; set; }

    [Required]
    public int PedidoID { get; set; }

    [Required]
    public int UsuarioID { get; set; }

    [Required]
    [Range(1, 5)]
    public byte Calificacion { get; set; }

    [StringLength(1000)]
    public string? Comentario { get; set; }

    public DateTime FechaOpinion { get; set; }

    // Relaciones
    [ForeignKey(nameof(PedidoID))]
    public Pedido Pedido { get; set; } = null!;

    [ForeignKey(nameof(UsuarioID))]
    public Usuario Usuario { get; set; } = null!;
}
