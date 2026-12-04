/* =====================================================
             Datos iniciales del sistema
 ===================================================== */

USE AKDAV_DB;
GO

-- 1. ROLES DE USUARIO
IF NOT EXISTS (SELECT 1 FROM dbo.Roles WHERE NombreRol = 'Administrador')
    INSERT INTO dbo.Roles (NombreRol, Descripcion)
    VALUES ('Administrador', 'Administra el sistema');

IF NOT EXISTS (SELECT 1 FROM dbo.Roles WHERE NombreRol = 'Estudiante')
    INSERT INTO dbo.Roles (NombreRol, Descripcion)
    VALUES ('Estudiante', 'Usuario estudiante');

IF NOT EXISTS (SELECT 1 FROM dbo.Roles WHERE NombreRol = 'Profesor')
    INSERT INTO dbo.Roles (NombreRol, Descripcion)
    VALUES ('Profesor', 'Usuario profesor');

IF NOT EXISTS (SELECT 1 FROM dbo.Roles WHERE NombreRol = 'Personal')
    INSERT INTO dbo.Roles (NombreRol, Descripcion)
    VALUES ('Personal', 'Personal de la institucion');
GO

-- 2. ESTADOS DE PEDIDOS
IF NOT EXISTS (SELECT 1 FROM dbo.EstadosPedido WHERE NombreEstado = 'Pendiente')
    INSERT INTO dbo.EstadosPedido (NombreEstado, Descripcion)
    VALUES ('Pendiente', 'Pedido recibido');

IF NOT EXISTS (SELECT 1 FROM dbo.EstadosPedido WHERE NombreEstado = 'Aceptado')
    INSERT INTO dbo.EstadosPedido (NombreEstado, Descripcion)
    VALUES ('Aceptado', 'Pedido aceptado por la cafeteria');

IF NOT EXISTS (SELECT 1 FROM dbo.EstadosPedido WHERE NombreEstado = 'En preparacion')
    INSERT INTO dbo.EstadosPedido (NombreEstado, Descripcion)
    VALUES ('En preparacion', 'El pedido se esta preparando');

IF NOT EXISTS (SELECT 1 FROM dbo.EstadosPedido WHERE NombreEstado = 'Listo para recoger')
    INSERT INTO dbo.EstadosPedido (NombreEstado, Descripcion)
    VALUES ('Listo para recoger', 'El pedido puede recogerse');

IF NOT EXISTS (SELECT 1 FROM dbo.EstadosPedido WHERE NombreEstado = 'Entregado')
    INSERT INTO dbo.EstadosPedido (NombreEstado, Descripcion)
    VALUES ('Entregado', 'El pedido fue entregado');

IF NOT EXISTS (SELECT 1 FROM dbo.EstadosPedido WHERE NombreEstado = 'Cancelado')
    INSERT INTO dbo.EstadosPedido (NombreEstado, Descripcion)
    VALUES ('Cancelado', 'El pedido fue cancelado');
GO

-- 3. CATEGORIAS DE ALIMENTOS
IF NOT EXISTS (SELECT 1 FROM dbo.Categorias WHERE Nombre = 'Desayunos')
    INSERT INTO dbo.Categorias (Nombre, Descripcion)
    VALUES ('Desayunos', 'Alimentos para el desayuno');

IF NOT EXISTS (SELECT 1 FROM dbo.Categorias WHERE Nombre = 'Comidas')
    INSERT INTO dbo.Categorias (Nombre, Descripcion)
    VALUES ('Comidas', 'Comidas principales');

IF NOT EXISTS (SELECT 1 FROM dbo.Categorias WHERE Nombre = 'Bebidas')
    INSERT INTO dbo.Categorias (Nombre, Descripcion)
    VALUES ('Bebidas', 'Bebidas frias y calientes');

IF NOT EXISTS (SELECT 1 FROM dbo.Categorias WHERE Nombre = 'Snacks')
    INSERT INTO dbo.Categorias (Nombre, Descripcion)
    VALUES ('Snacks', 'Botanas y aperitivos');

IF NOT EXISTS (SELECT 1 FROM dbo.Categorias WHERE Nombre = 'Postres')
    INSERT INTO dbo.Categorias (Nombre, Descripcion)
    VALUES ('Postres', 'Alimentos dulces y postres');
GO

-- 4. CAFETERIAS DE EJEMPLO
-- Sustituir estos nombres por los reales de la escuela.

IF NOT EXISTS (SELECT 1 FROM dbo.Cafeterias WHERE Nombre = 'Cafeteria 1')
    INSERT INTO dbo.Cafeterias (Nombre, Ubicacion)
    VALUES ('Cafeteria 1', 'Ubicacion pendiente');

IF NOT EXISTS (SELECT 1 FROM dbo.Cafeterias WHERE Nombre = 'Cafeteria 2')
    INSERT INTO dbo.Cafeterias (Nombre, Ubicacion)
    VALUES ('Cafeteria 2', 'Ubicacion pendiente');
GO

PRINT 'Datos iniciales insertados correctamente.';
GO