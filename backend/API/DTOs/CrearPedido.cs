using System.ComponentModel.DataAnnotations;

namespace API.DTOs;

public class CrearPedidoDto
{
    [Required]
    [MinLength(1, ErrorMessage = "El pedido debe contener al menos un producto.")]
    public List<ProductoPedidoDto> Productos { get; set; } = new();
}

public class ProductoPedidoDto
{
    [Required]
    [Range(1, int.MaxValue)]
    public int ProductoID { get; set; }

    [Required]
    [Range(1, 100)]
    public int Cantidad { get; set; }
}
