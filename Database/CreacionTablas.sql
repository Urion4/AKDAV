/* =====================================================
               CREACION DE TABLAS
===================================================== */

USE AKDAV_DB;
GO

-- 1. TABLA ROLES
IF OBJECT_ID('dbo.Roles', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Roles (
        RolID INT IDENTITY(1,1) PRIMARY KEY,
        NombreRol NVARCHAR(30) NOT NULL UNIQUE,
        Descripcion NVARCHAR(150) NULL
    );
END;
GO

-- 2. TABLA USUARIOS
IF OBJECT_ID('dbo.Usuarios', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Usuarios (
        UsuarioID INT IDENTITY(1,1) PRIMARY KEY,
        RolID INT NOT NULL,
        Nombre NVARCHAR(80) NOT NULL,
        Apellido NVARCHAR(100) NOT NULL,
        Correo NVARCHAR(150) NOT NULL UNIQUE,
        ContrasenaHash NVARCHAR(255) NOT NULL,
        Matricula NVARCHAR(30) NULL,
        Activo BIT NOT NULL DEFAULT 1,
        FechaRegistro DATETIME2 NOT NULL DEFAULT SYSDATETIME()
    );
END;
GO

-- 3. TABLA CATEGORIAS
IF OBJECT_ID('dbo.Categorias', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Categorias (
        CategoriaID INT IDENTITY(1,1) PRIMARY KEY,
        Nombre NVARCHAR(60) NOT NULL UNIQUE,
        Descripcion NVARCHAR(150) NULL,
        Activa BIT NOT NULL DEFAULT 1
    );
END;
GO

-- 4. TABLA CAFETERIAS
IF OBJECT_ID('dbo.Cafeterias', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Cafeterias (
        CafeteriaID INT IDENTITY(1,1) PRIMARY KEY,
        Nombre NVARCHAR(100) NOT NULL,
        Ubicacion NVARCHAR(150) NOT NULL,
        Activa BIT NOT NULL DEFAULT 1
    );
END;
GO

-- 5. TABLA PRODUCTOS
IF OBJECT_ID('dbo.Productos', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Productos (
        ProductoID INT IDENTITY(1,1) PRIMARY KEY,
        CategoriaID INT NOT NULL,
        CafeteriaID INT NOT NULL,
        Nombre NVARCHAR(100) NOT NULL,
        Descripcion NVARCHAR(250) NULL,
        Precio DECIMAL(10,2) NOT NULL,
        ImagenURL NVARCHAR(500) NULL,
        Disponible BIT NOT NULL DEFAULT 1,

        CONSTRAINT CK_Productos_Precio
        CHECK (Precio >= 0)
    );
END;
GO

-- 6. TABLA ESTADOS PEDIDO
IF OBJECT_ID('dbo.EstadosPedido', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.EstadosPedido (
        EstadoPedidoID INT IDENTITY(1,1) PRIMARY KEY,
        NombreEstado NVARCHAR(40) NOT NULL UNIQUE,
        Descripcion NVARCHAR(150) NULL
    );
END;
GO

-- 7. TABLA PEDIDOS
IF OBJECT_ID('dbo.Pedidos', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.Pedidos (
        PedidoID INT IDENTITY(1,1) PRIMARY KEY,
        UsuarioID INT NOT NULL,
        CafeteriaID INT NOT NULL,
        EstadoPedidoID INT NOT NULL,
        FechaPedido DATETIME2 NOT NULL DEFAULT SYSDATETIME(),
        Total DECIMAL(10,2) NOT NULL DEFAULT 0,

        CONSTRAINT CK_Pedidos_Total
        CHECK (Total >= 0)
    );
END;
GO

-- 8. TABLA DETALLE PEDIDO
IF OBJECT_ID('dbo.DetallePedido', 'U') IS NULL
BEGIN
    CREATE TABLE dbo.DetallePedido (
        DetalleID INT IDENTITY(1,1) PRIMARY KEY,
        PedidoID INT NOT NULL,
        ProductoID INT NOT NULL,
        Cantidad INT NOT NULL,
        PrecioUnitario DECIMAL(10,2) NOT NULL,

        Subtotal AS
        (CONVERT(DECIMAL(10,2), Cantidad * PrecioUnitario)) PERSISTED,

        CONSTRAINT CK_Detalle_Cantidad
        CHECK (Cantidad > 0),

        CONSTRAINT CK_Detalle_Precio
        CHECK (PrecioUnitario >= 0)
    );
END;
GO

PRINT 'Proceso de creacion de tablas finalizado.';
GO
