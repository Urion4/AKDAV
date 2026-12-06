
using System.ComponentModel.DataAnnotations;

namespace API.DTOs;

public class CrearOpinionDto
{
    [Required]
    [Range(1, int.MaxValue)]
    public int PedidoID { get; set; }

    [Required]
    [Range(1, 5, ErrorMessage = "La calificación debe estar entre 1 y 5 estrellas.")]
    public byte Calificacion { get; set; }

    [StringLength(1000, ErrorMessage = "El comentario no puede superar los 1000 caracteres.")]
    public string? Comentario { get; set; }
}
