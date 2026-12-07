
using API.DTOs;
using API.Models;
using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using API.Data;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);

// ==========================================
// CONFIGURACION CORS PARA IONIC
// ==========================================

builder.Services.AddCors(options =>
{
        options.AddPolicy("AKDAVPolicy", policy =>
    {
        policy
            .SetIsOriginAllowed(origin =>
                origin == "http://localhost:8100" ||
                origin == "https://akdav-frontend.onrender.com" ||
                origin == "https://localhost" ||
                origin == "http://localhost" ||
                origin == "capacitor://localhost"
            )
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});



// ==========================================
// CONEXION CON SUPABASE (POSTGRESQL)
// ==========================================

var connectionString =
    builder.Configuration.GetConnectionString("AKDAVConnection");

if (string.IsNullOrWhiteSpace(connectionString))
{
    throw new InvalidOperationException(
        "No se encontró la cadena de conexión de Supabase."
    );
}

builder.Services.AddDbContext<AKDAVDB>(options =>
    options.UseNpgsql(connectionString)
);


// ==========================================
// SERVICIO PARA CONTRASEÑAS
// ==========================================

builder.Services.AddScoped<IPasswordHasher<Usuario>,
    PasswordHasher<Usuario>>();

// ==========================================
// CONFIGURACION JWT
// ==========================================

var jwtKey = builder.Configuration["Jwt:Key"];

if (string.IsNullOrWhiteSpace(jwtKey))
{
    throw new InvalidOperationException(
        "No se encontró la llave JWT."
    );
}
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme =
        JwtBearerDefaults.AuthenticationScheme;

    options.DefaultChallengeScheme =
        JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,

        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],

        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(jwtKey)
        ),

        ClockSkew = TimeSpan.Zero
    };
});

// ==========================================
// AUTORIZACION
// ==========================================

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("SoloAdministradorGeneral", policy =>
        policy.RequireRole("Administrador general"));

    options.AddPolicy("AdministradoresCafeteria", policy =>
        policy.RequireRole(
            "Administrador general",
            "Administrador de cafeteria"
        ));

    options.AddPolicy("UsuariosRegistrados", policy =>
        policy.RequireRole(
            "Administrador general",
            "Administrador de cafeteria",
            "Estudiante",
            "Profesor",
            "Personal"
        ));
});

builder.Services.AddOpenApi();

var app = builder.Build();

// ==========================================
// MIDDLEWARE
// ==========================================

app.UseHttpsRedirection();

app.UseCors("AKDAVPolicy");

app.UseAuthentication();
app.UseAuthorization();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

// ==========================================
// CONSULTAR ROLES
// ==========================================

app.MapGet("/api/roles", async (AKDAVDB db) =>
{
    var roles = await db.Roles
        .OrderBy(r => r.RolID)
        .Select(r => new
        {
            r.RolID,
            r.NombreRol,
            r.Descripcion
        })
        .ToListAsync();

    return Results.Ok(roles);
});

// ==========================================
// CONSULTAR CAFETERIAS
// ==========================================

app.MapGet("/api/cafeterias", async (AKDAVDB db) =>
{
    var cafeterias = await db.Cafeterias
        .Select(c => new
        {
            c.CafeteriaID,
            c.Nombre,
            c.Ubicacion,
            c.Activa
        })
        .ToListAsync();

    return Results.Ok(cafeterias);
});

// ==========================================
// CONSULTAR PRODUCTOS
// ==========================================

app.MapGet("/api/productos", async (AKDAVDB db) =>
{
    var productos = await db.Productos
        .Include(p => p.Categoria)
        .Include(p => p.Cafeteria)
        .Select(p => new
        {
            p.ProductoID,
            p.Nombre,
            p.Descripcion,
            p.Precio,
            p.Disponible,
            Categoria = p.Categoria!.Nombre,
            Cafeteria = p.Cafeteria!.Nombre
        })
        .ToListAsync();

    return Results.Ok(productos);
});

// ==========================================
// PROBAR CONEXION CON SQL SERVER
// ==========================================



app.MapGet("/api/health/database", async (AKDAVDB db) =>
{
    try
    {
        await db.Database.OpenConnectionAsync();

        await db.Database.CloseConnectionAsync();

        return Results.Ok(new
        {
            mensaje = "Conexion con Supabase PostgreSQL exitosa",
            estado = "Conectado"
        });
    }
    catch (Exception ex)
    {
        Console.WriteLine("ERROR REAL DE POSTGRESQL:");
        Console.WriteLine(ex.ToString());

        return Results.Problem(
            "No fue posible conectar con Supabase PostgreSQL."
        );
    }
});

// ==========================================
// REGISTRO DE USUARIOS
// ==========================================


app.MapPost("/api/usuarios/registro", async (
    RegistroUsuarioDto datos,
    AKDAVDB db,
    IPasswordHasher<Usuario> passwordHasher) =>
{
    var contextoValidacion = new ValidationContext(datos);
    var errores = new List<ValidationResult>();

    bool datosValidos = Validator.TryValidateObject(
        datos,
        contextoValidacion,
        errores,
        validateAllProperties: true
    );

    if (!datosValidos)
    {
        return Results.BadRequest(new
        {
            mensaje = "Los datos proporcionados no son válidos.",
            errores = errores.Select(e => e.ErrorMessage)
        });
    }

    string nombreUsuario = datos.NombreUsuario.Trim();

    bool usuarioExiste = await db.Usuarios
        .AnyAsync(u => u.NombreUsuario == nombreUsuario);

    if (usuarioExiste)
    {
        return Results.Conflict(new
        {
            mensaje = "El nombre de usuario ya está registrado."
        });
    }

    var rolEstudiante = await db.Roles
        .FirstOrDefaultAsync(r => r.NombreRol == "Estudiante");

    if (rolEstudiante == null)
    {
        return Results.Problem(
            "No se encontró el rol de Estudiante en la base de datos."
        );
    }

    var nuevoUsuario = new Usuario
    {
        RolID = rolEstudiante.RolID,
        CafeteriaID = null,
        Nombre = null,
        Apellido = null,
        NombreUsuario = nombreUsuario,
        Correo = null,
        Matricula = null,
        Activo = true,
        FechaRegistro = DateTime.SpecifyKind(
            DateTime.UtcNow,
            DateTimeKind.Unspecified
        )
    };

    nuevoUsuario.ContrasenaHash =
        passwordHasher.HashPassword(
            nuevoUsuario,
            datos.Contrasena
        );

    db.Usuarios.Add(nuevoUsuario);

    await db.SaveChangesAsync();

    return Results.Created(
        $"/api/usuarios/{nuevoUsuario.UsuarioID}",
        new
        {
            mensaje = "Usuario registrado correctamente.",
            usuario = new
            {
                nuevoUsuario.UsuarioID,
                nuevoUsuario.NombreUsuario,
                nuevoUsuario.RolID
            }
        }
    );
});


// ==========================================
// INICIO DE SESION CON JWT
// ==========================================

app.MapPost("/api/usuarios/login", async (
    LoginUsuarioDto datos,
    AKDAVDB db,
    IPasswordHasher<Usuario> passwordHasher,
    IConfiguration configuration) =>
{
    var usuario = await db.Usuarios
        .Include(u => u.Rol)
        .FirstOrDefaultAsync(u =>
            u.NombreUsuario == datos.NombreUsuario.Trim());

    if (usuario == null || !usuario.Activo)
    {
        return Results.Unauthorized();
    }

    var resultado = passwordHasher.VerifyHashedPassword(
        usuario,
        usuario.ContrasenaHash,
        datos.Contrasena
    );

    if (resultado == PasswordVerificationResult.Failed)
    {
        return Results.Unauthorized();
    }

    var jwtKey = configuration["Jwt:Key"]!;
    var issuer = configuration["Jwt:Issuer"]!;
    var audience = configuration["Jwt:Audience"]!;

    var expirationMinutes = int.Parse(
        configuration["Jwt:ExpirationMinutes"] ?? "60"
    );

    var claims = new List<Claim>
    {
        new Claim(
            ClaimTypes.NameIdentifier,
            usuario.UsuarioID.ToString()
        ),

        new Claim(
            ClaimTypes.Name,
            usuario.NombreUsuario
        ),

        new Claim(
            ClaimTypes.Role,
            usuario.Rol!.NombreRol
        ),

        new Claim(
            "CafeteriaID",
            usuario.CafeteriaID?.ToString() ?? ""
        )
    };

    var key = new SymmetricSecurityKey(
        Encoding.UTF8.GetBytes(jwtKey)
    );

    var credentials = new SigningCredentials(
        key,
        SecurityAlgorithms.HmacSha256
    );

    var fechaExpiracion = DateTime.UtcNow.AddMinutes(
        expirationMinutes
    );

    var token = new JwtSecurityToken(
        issuer: issuer,
        audience: audience,
        claims: claims,
        expires: fechaExpiracion,
        signingCredentials: credentials
    );

    var tokenGenerado = new JwtSecurityTokenHandler()
        .WriteToken(token);

    return Results.Ok(new
    {
        mensaje = "Inicio de sesión exitoso.",
        token = tokenGenerado,
        expiracion = fechaExpiracion,
        usuario = new
        {
            usuario.UsuarioID,
            usuario.Nombre,
            usuario.Apellido,
            usuario.NombreUsuario,
            usuario.Correo,
            usuario.RolID,
            Rol = usuario.Rol.NombreRol,
            usuario.CafeteriaID
        }
    });
});

// ==========================================
// PERFIL PROTEGIDO
// ==========================================

app.MapGet("/api/usuarios/perfil", (ClaimsPrincipal usuario) =>
{
    return Results.Ok(new
    {
        mensaje = "Acceso autorizado.",
        usuarioID = usuario.FindFirst(
            ClaimTypes.NameIdentifier)?.Value,
        nombreUsuario = usuario.Identity?.Name,
        rol = usuario.FindFirst(ClaimTypes.Role)?.Value,
        cafeteriaID = usuario.FindFirst("CafeteriaID")?.Value
    });
})
.RequireAuthorization();

// ==========================================
// PRUEBA DE ACCESO ADMINISTRADOR GENERAL
// ==========================================

app.MapGet("/api/admin/prueba", () =>
{
    return Results.Ok(new
    {
        mensaje = "Acceso permitido. Eres administrador general."
    });
})
.RequireAuthorization("SoloAdministradorGeneral");

// ==========================================
// CREAR UN PEDIDO
// ==========================================

app.MapPost("/api/pedidos", async (
    CrearPedidoDto datos,
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var usuarioIDTexto = usuarioAutenticado
        .FindFirst(ClaimTypes.NameIdentifier)?.Value;

    if (!int.TryParse(usuarioIDTexto, out int usuarioID))
    {
        return Results.Unauthorized();
    }

    if (datos.Productos == null || datos.Productos.Count == 0)
    {
        return Results.BadRequest(new
        {
            mensaje = "El pedido debe contener al menos un producto."
        });
    }

    var idsProductos = datos.Productos
        .Select(p => p.ProductoID)
        .ToList();

    if (idsProductos.Distinct().Count() != idsProductos.Count)
    {
        return Results.BadRequest(new
        {
            mensaje = "No debes enviar productos repetidos. Agrupa sus cantidades."
        });
    }

    var productosBD = await db.Productos
        .Where(p => idsProductos.Contains(p.ProductoID))
        .ToListAsync();

    if (productosBD.Count != idsProductos.Count)
    {
        return Results.BadRequest(new
        {
            mensaje = "Uno o más productos no existen."
        });
    }

    if (productosBD.Any(p => !p.Disponible))
    {
        return Results.BadRequest(new
        {
            mensaje = "Uno o más productos ya no están disponibles."
        });
    }

    var cafeterias = productosBD
        .Select(p => p.CafeteriaID)
        .Distinct()
        .ToList();

    if (cafeterias.Count != 1)
    {
        return Results.BadRequest(new
        {
            mensaje = "Todos los productos deben pertenecer a la misma cafetería."
        });
    }

    var estadoPendiente = await db.EstadosPedido
        .FirstOrDefaultAsync(e => e.NombreEstado == "Pendiente");

    if (estadoPendiente == null)
    {
        return Results.Problem(
            "No se encontró el estado Pendiente en la base de datos."
        );
    }

    decimal total = 0;

    foreach (var item in datos.Productos)
    {
        var producto = productosBD.First(
            p => p.ProductoID == item.ProductoID
        );

        total += producto.Precio * item.Cantidad;
    }

    var nuevoPedido = new Pedido
    {
        UsuarioID = usuarioID,
        CafeteriaID = cafeterias[0],
        EstadoPedidoID = estadoPendiente.EstadoPedidoID,
        FechaPedido = DateTime.UtcNow,
        Total = total
    };

    foreach (var item in datos.Productos)
    {
        var producto = productosBD.First(
            p => p.ProductoID == item.ProductoID
        );

        nuevoPedido.Detalles.Add(new DetallePedido
        {
            ProductoID = producto.ProductoID,
            Cantidad = item.Cantidad,
            PrecioUnitario = producto.Precio
        });
    }

    db.Pedidos.Add(nuevoPedido);

    await db.SaveChangesAsync();

    return Results.Created(
        $"/api/pedidos/{nuevoPedido.PedidoID}",
        new
        {
            mensaje = "Pedido registrado correctamente.",
            pedidoID = nuevoPedido.PedidoID,
            usuarioID = nuevoPedido.UsuarioID,
            cafeteriaID = nuevoPedido.CafeteriaID,
            estado = estadoPendiente.NombreEstado,
            fechaPedido = nuevoPedido.FechaPedido,
            total = nuevoPedido.Total,
            productos = datos.Productos.Select(item =>
            {
                var producto = productosBD.First(
                    p => p.ProductoID == item.ProductoID
                );

                return new
                {
                    productoID = producto.ProductoID,
                    nombre = producto.Nombre,
                    cantidad = item.Cantidad,
                    precioUnitario = producto.Precio,
                    subtotal = producto.Precio * item.Cantidad
                };
            })
        }
    );
})
.RequireAuthorization("UsuariosRegistrados");

// ==========================================
// CONSULTAR PEDIDOS DEL USUARIO AUTENTICADO
// ==========================================

app.MapGet("/api/pedidos/mis-pedidos", async (
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var usuarioIDTexto = usuarioAutenticado
        .FindFirst(ClaimTypes.NameIdentifier)?.Value;

    if (!int.TryParse(usuarioIDTexto, out int usuarioID))
        return Results.Unauthorized();

#pragma warning disable CS8602
    var pedidos = await db.Pedidos
        .Where(p => p.UsuarioID == usuarioID)
        .Include(p => p.EstadoPedido)
        .Include(p => p.Cafeteria)
        .Include(p => p.Detalles)
            .ThenInclude(d => d.Producto)
        .OrderByDescending(p => p.FechaPedido)
        .Select(p => new
        {
            pedidoID = p.PedidoID,
            cafeteriaID = p.CafeteriaID,
            estado = p.EstadoPedido.NombreEstado,
            fechaPedido = p.FechaPedido,
            total = p.Total,

            tieneOpinion = db.Opiniones.Any(
                o => o.PedidoID == p.PedidoID
            ),

            productos = p.Detalles.Select(d => new
            {
                productoID = d.ProductoID,
                nombre = d.Producto.Nombre,
                cantidad = d.Cantidad,
                precioUnitario = d.PrecioUnitario,
                subtotal = d.PrecioUnitario * d.Cantidad
            })
        })
        .ToListAsync();
#pragma warning restore CS8602

    return Results.Ok(pedidos);
})
.RequireAuthorization("UsuariosRegistrados");

// ==========================================
// REGISTRAR OPINION DE UN PEDIDO
// ==========================================

app.MapPost("/api/opiniones", async (
    CrearOpinionDto datos,
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var usuarioIDTexto = usuarioAutenticado
        .FindFirst(ClaimTypes.NameIdentifier)?.Value;

    if (!int.TryParse(usuarioIDTexto, out int usuarioID))
        return Results.Unauthorized();

    if (datos.Calificacion < 1 || datos.Calificacion > 5)
    {
        return Results.BadRequest(new
        {
            mensaje = "La calificación debe estar entre 1 y 5 estrellas."
        });
    }

    if (datos.Comentario?.Length > 1000)
    {
        return Results.BadRequest(new
        {
            mensaje = "El comentario no puede superar los 1000 caracteres."
        });
    }

    var pedido = await db.Pedidos
        .Include(p => p.EstadoPedido)
        .FirstOrDefaultAsync(p =>
            p.PedidoID == datos.PedidoID &&
            p.UsuarioID == usuarioID);

    if (pedido == null)
    {
        return Results.NotFound(new
        {
            mensaje = "No se encontró el pedido o no te pertenece."
        });
    }

    if (!string.Equals(
        pedido.EstadoPedido?.NombreEstado,
        "Entregado",
        StringComparison.OrdinalIgnoreCase))
    {
        return Results.BadRequest(new
        {
            mensaje = "Solo puedes opinar sobre pedidos entregados."
        });
    }

    bool yaTieneOpinion = await db.Opiniones
        .AnyAsync(o => o.PedidoID == datos.PedidoID);

    if (yaTieneOpinion)
    {
        return Results.Conflict(new
        {
            mensaje = "Este pedido ya tiene una opinión registrada."
        });
    }

    var opinion = new Opinion
    {
        PedidoID = datos.PedidoID,
        UsuarioID = usuarioID,
        Calificacion = datos.Calificacion,
        Comentario = string.IsNullOrWhiteSpace(datos.Comentario)
            ? null
            : datos.Comentario.Trim(),
        FechaOpinion = DateTime.Now
    };

    db.Opiniones.Add(opinion);

    await db.SaveChangesAsync();

    return Results.Created(
        $"/api/opiniones/{opinion.OpinionID}",
        new
        {
            mensaje = "Tu opinión se registró correctamente.",
            opinionID = opinion.OpinionID,
            pedidoID = opinion.PedidoID,
            calificacion = opinion.Calificacion,
            comentario = opinion.Comentario,
            fechaOpinion = opinion.FechaOpinion
        }
    );
})
.RequireAuthorization("UsuariosRegistrados");

// ==========================================
// CONSULTAR TODOS LOS PEDIDOS DE LA CAFETERIA
// ==========================================

app.MapGet("/api/admin/pedidos", async (
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var cafeteriaIDTexto = usuarioAutenticado
        .FindFirst("CafeteriaID")?.Value;

    if (!int.TryParse(cafeteriaIDTexto, out int cafeteriaID))
        return Results.Unauthorized();

#pragma warning disable CS8602
    var pedidos = await db.Pedidos
        .Where(p => p.CafeteriaID == cafeteriaID)
        .Include(p => p.EstadoPedido)
        .Include(p => p.Detalles)
            .ThenInclude(d => d.Producto)
        .OrderByDescending(p => p.FechaPedido)
        .Select(p => new
        {
            pedidoID = p.PedidoID,
            fechaPedido = p.FechaPedido,
            estado = p.EstadoPedido.NombreEstado,
            total = p.Total,

            productos = p.Detalles.Select(d => new
            {
                productoID = d.ProductoID,
                nombre = d.Producto.Nombre,
                cantidad = d.Cantidad,
                precioUnitario = d.PrecioUnitario,
                subtotal = d.PrecioUnitario * d.Cantidad
            })
        })
        .ToListAsync();
#pragma warning restore CS8602

    return Results.Ok(pedidos);
})
.RequireAuthorization("AdministradoresCafeteria");

// ==========================================
// CONSULTAR UN PEDIDO INDIVIDUAL
// ==========================================

app.MapGet("/api/admin/pedidos/{pedidoID:int}", async (
    int pedidoID,
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var cafeteriaIDTexto = usuarioAutenticado
        .FindFirst("CafeteriaID")?.Value;

    if (!int.TryParse(cafeteriaIDTexto, out int cafeteriaID))
        return Results.Unauthorized();

#pragma warning disable CS8602
    var pedido = await db.Pedidos
        .Where(p =>
            p.PedidoID == pedidoID &&
            p.CafeteriaID == cafeteriaID)
        .Select(p => new
        {
            pedidoID = p.PedidoID,
            fechaPedido = p.FechaPedido,
            estado = p.EstadoPedido.NombreEstado,
            total = p.Total,

            productos = p.Detalles.Select(d => new
            {
                productoID = d.ProductoID,
                nombre = d.Producto.Nombre,
                cantidad = d.Cantidad,
                precioUnitario = d.PrecioUnitario,
                subtotal = d.PrecioUnitario * d.Cantidad
            })
        })
        .FirstOrDefaultAsync();
#pragma warning restore CS8602

    if (pedido == null)
    {
        return Results.NotFound(new
        {
            mensaje = "No se encontró el pedido en tu cafetería."
        });
    }

    return Results.Ok(pedido);
})
.RequireAuthorization("AdministradoresCafeteria");

// ==========================================
// ACTUALIZAR EL ESTADO DE UN PEDIDO
// ==========================================

app.MapPut("/api/admin/pedidos/{pedidoID:int}/estado", async (
    int pedidoID,
    ActualizarEstadoRequest solicitud,
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var cafeteriaIDTexto = usuarioAutenticado
        .FindFirst("CafeteriaID")?.Value;

    if (!int.TryParse(cafeteriaIDTexto, out int cafeteriaID))
        return Results.Unauthorized();

    var pedido = await db.Pedidos
        .Include(p => p.EstadoPedido)
        .FirstOrDefaultAsync(p =>
            p.PedidoID == pedidoID &&
            p.CafeteriaID == cafeteriaID);

    if (pedido == null)
    {
        return Results.NotFound(new
        {
            mensaje = "No se encontró el pedido en tu cafetería."
        });
    }

    var estadosPermitidos = new[]
    {
        "Pendiente",
        "Aceptado",
        "En preparación",
        "Listo para recoger"
    };

    if (string.IsNullOrWhiteSpace(solicitud.Estado) ||
        !estadosPermitidos.Contains(
            solicitud.Estado.Trim(),
            StringComparer.OrdinalIgnoreCase))
    {
        return Results.BadRequest(new
        {
            mensaje = "El estado seleccionado no es válido."
        });
    }

#pragma warning disable CS8602
    var estadoActual = pedido.EstadoPedido.NombreEstado;
#pragma warning restore CS8602

    if (estadoActual == "Entregado" || estadoActual == "Cancelado")
    {
        return Results.BadRequest(new
        {
            mensaje = "No se puede modificar un pedido entregado o cancelado."
        });
    }

    var nuevoEstado = await db.EstadosPedido
        .FirstOrDefaultAsync(e =>
            e.NombreEstado == solicitud.Estado.Trim());

    if (nuevoEstado == null)
    {
        return Results.NotFound(new
        {
            mensaje = "El estado seleccionado no existe en la base de datos."
        });
    }

    pedido.EstadoPedidoID = nuevoEstado.EstadoPedidoID;

    await db.SaveChangesAsync();

    return Results.Ok(new
    {
        mensaje = "El estado del pedido se actualizó correctamente.",
        pedidoID = pedido.PedidoID,
        estado = nuevoEstado.NombreEstado
    });
})
.RequireAuthorization("AdministradoresCafeteria");

// ==========================================
// MARCAR PEDIDO COMO ENTREGADO
// ==========================================

app.MapPut("/api/admin/pedidos/{pedidoID:int}/entregado", async (
    int pedidoID,
    AKDAVDB db,
    ClaimsPrincipal usuarioAutenticado) =>
{
    var cafeteriaIDTexto = usuarioAutenticado
        .FindFirst("CafeteriaID")?.Value;

    if (!int.TryParse(cafeteriaIDTexto, out int cafeteriaID))
        return Results.Unauthorized();

    var pedido = await db.Pedidos
        .Include(p => p.EstadoPedido)
        .FirstOrDefaultAsync(p =>
            p.PedidoID == pedidoID &&
            p.CafeteriaID == cafeteriaID);

    if (pedido == null)
    {
        return Results.NotFound(new
        {
            mensaje = "No se encontró el pedido en tu cafetería."
        });
    }

#pragma warning disable CS8602
    var estadoActual = pedido.EstadoPedido.NombreEstado;
#pragma warning restore CS8602

    if (estadoActual != "Listo para recoger")
    {
        return Results.BadRequest(new
        {
            mensaje = "Solo puedes marcar como entregados los pedidos listos para recoger."
        });
    }

    var estadoEntregado = await db.EstadosPedido
        .FirstOrDefaultAsync(e => e.NombreEstado == "Entregado");

    if (estadoEntregado == null)
    {
        return Results.Problem(
            "No se encontró el estado Entregado en la base de datos."
        );
    }

    pedido.EstadoPedidoID = estadoEntregado.EstadoPedidoID;

    await db.SaveChangesAsync();

    return Results.Ok(new
    {
        mensaje = "El pedido se marcó como entregado correctamente.",
        pedidoID = pedido.PedidoID,
        estado = estadoEntregado.NombreEstado
    });
})
.RequireAuthorization("AdministradoresCafeteria");

app.Run();

// ==========================================
// MODELOS DE SOLICITUD
// ==========================================

public record ActualizarEstadoRequest(string Estado);
