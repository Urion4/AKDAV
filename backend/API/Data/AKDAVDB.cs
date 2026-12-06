
using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class AKDAVDB : DbContext
{
    public AKDAVDB(DbContextOptions<AKDAVDB> options)
        : base(options)
    {
    }

    // Tablas de AKDAV
    public DbSet<Rol> Roles => Set<Rol>();
    public DbSet<Opinion> Opiniones { get; set; }
    public DbSet<Usuario> Usuarios => Set<Usuario>();
    public DbSet<Categoria> Categorias => Set<Categoria>();
    public DbSet<Cafeteria> Cafeterias => Set<Cafeteria>();
    public DbSet<Producto> Productos => Set<Producto>();
    public DbSet<EstadoPedido> EstadosPedido => Set<EstadoPedido>();
    public DbSet<Pedido> Pedidos => Set<Pedido>();
    public DbSet<DetallePedido> DetallesPedido => Set<DetallePedido>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ROLES
        modelBuilder.Entity<Rol>()
            .HasIndex(r => r.NombreRol)
            .IsUnique();

        // USUARIOS
        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.NombreUsuario)
            .IsUnique();

        modelBuilder.Entity<Usuario>()
            .HasIndex(u => u.Correo)
            .IsUnique();

        modelBuilder.Entity<Usuario>()
            .HasOne(u => u.Rol)
            .WithMany()
            .HasForeignKey(u => u.RolID);

        modelBuilder.Entity<Usuario>()
            .HasOne<Cafeteria>()
            .WithMany(c => c.Usuarios)
            .HasForeignKey(u => u.CafeteriaID)
            .IsRequired(false);

        // PRODUCTOS
        modelBuilder.Entity<Producto>()
            .HasOne(p => p.Categoria)
            .WithMany()
            .HasForeignKey(p => p.CategoriaID);

        modelBuilder.Entity<Producto>()
            .HasOne(p => p.Cafeteria)
            .WithMany(c => c.Productos)
            .HasForeignKey(p => p.CafeteriaID);

        // PEDIDOS
        modelBuilder.Entity<Pedido>()
            .HasOne(p => p.Usuario)
            .WithMany()
            .HasForeignKey(p => p.UsuarioID);

        modelBuilder.Entity<Pedido>()
            .HasOne(p => p.Cafeteria)
            .WithMany(c => c.Pedidos)
            .HasForeignKey(p => p.CafeteriaID);

        modelBuilder.Entity<Pedido>()
            .HasOne(p => p.EstadoPedido)
            .WithMany(e => e.Pedidos)
            .HasForeignKey(p => p.EstadoPedidoID);

        // DETALLE DE PEDIDO
        modelBuilder.Entity<DetallePedido>()
            .HasOne(d => d.Pedido)
            .WithMany(p => p.Detalles)
            .HasForeignKey(d => d.PedidoID);

        modelBuilder.Entity<DetallePedido>()
            .HasOne(d => d.Producto)
            .WithMany(p => p.DetallesPedido)
            .HasForeignKey(d => d.ProductoID);

        // PRECISION DE PRECIOS
        modelBuilder.Entity<Producto>()
            .Property(p => p.Precio)
            .HasColumnType("decimal(10,2)");

        modelBuilder.Entity<Pedido>()
            .Property(p => p.Total)
            .HasColumnType("decimal(10,2)");

        modelBuilder.Entity<DetallePedido>()
            .Property(d => d.PrecioUnitario)
            .HasColumnType("decimal(10,2)");
            // RELACIONES DE OPINIONES
        modelBuilder.Entity<Opinion>()
         .HasOne(o => o.Pedido)
         .WithOne()
         .HasForeignKey<Opinion>(o => o.PedidoID)
         .OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Opinion>()
         .HasOne(o => o.Usuario)
         .WithMany()
         .HasForeignKey(o => o.UsuarioID)
         .OnDelete(DeleteBehavior.Restrict);

        // CONFIGURACIÓN PARA POSTGRESQL (SUPABASE)

        // PRECISIÓN DE PRECIOS
        modelBuilder.Entity<Producto>()
            .Property(p => p.Precio)
            .HasPrecision(10, 2);

        modelBuilder.Entity<Pedido>()
            .Property(p => p.Total)
            .HasPrecision(10, 2);

        modelBuilder.Entity<DetallePedido>()
            .Property(d => d.PrecioUnitario)
            .HasPrecision(10, 2);

        // SUBTOTAL: COLUMNA CALCULADA EN POSTGRESQL
        modelBuilder.Entity<DetallePedido>()
            .Property(d => d.Subtotal)
            .HasColumnType("numeric(10,2)")
            .HasComputedColumnSql(
                "\"Cantidad\" * \"PrecioUnitario\"",
                stored: true
            );

        // CALIFICACIÓN: BYTE EN C# Y SMALLINT EN POSTGRESQL
        modelBuilder.Entity<Opinion>()
            .Property(o => o.Calificacion)
            .HasColumnType("smallint");

        // FECHAS: LAS TABLAS DE SUPABASE UTILIZAN
        // TIMESTAMP SIN ZONA HORARIA
        modelBuilder.Entity<Usuario>()
            .Property(u => u.FechaRegistro)
            .HasColumnType("timestamp without time zone");

        modelBuilder.Entity<Pedido>()
            .Property(p => p.FechaPedido)
            .HasColumnType("timestamp without time zone");

        modelBuilder.Entity<Opinion>()
            .Property(o => o.FechaOpinion)
            .HasColumnType("timestamp without time zone");

    }
}
