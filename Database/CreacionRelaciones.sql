/* =====================================================
            Relaciones entre las tablas
===================================================== */

USE AKDAV_DB;
GO

-- 1. ROLES - USUARIOS
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_Usuarios_Roles'
)
BEGIN
    ALTER TABLE dbo.Usuarios
    ADD CONSTRAINT FK_Usuarios_Roles
    FOREIGN KEY (RolID)
    REFERENCES dbo.Roles(RolID);
END;
GO

-- 2. CATEGORIAS - PRODUCTOS
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_Productos_Categorias'
)
BEGIN
    ALTER TABLE dbo.Productos
    ADD CONSTRAINT FK_Productos_Categorias
    FOREIGN KEY (CategoriaID)
    REFERENCES dbo.Categorias(CategoriaID);
END;
GO

-- 3. CAFETERIAS - PRODUCTOS
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_Productos_Cafeterias'
)
BEGIN
    ALTER TABLE dbo.Productos
    ADD CONSTRAINT FK_Productos_Cafeterias
    FOREIGN KEY (CafeteriaID)
    REFERENCES dbo.Cafeterias(CafeteriaID);
END;
GO

-- 4. USUARIOS - PEDIDOS
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_Pedidos_Usuarios'
)
BEGIN
    ALTER TABLE dbo.Pedidos
    ADD CONSTRAINT FK_Pedidos_Usuarios
    FOREIGN KEY (UsuarioID)
    REFERENCES dbo.Usuarios(UsuarioID);
END;
GO

-- 5. CAFETERIAS - PEDIDOS
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_Pedidos_Cafeterias'
)
BEGIN
    ALTER TABLE dbo.Pedidos
    ADD CONSTRAINT FK_Pedidos_Cafeterias
    FOREIGN KEY (CafeteriaID)
    REFERENCES dbo.Cafeterias(CafeteriaID);
END;
GO

-- 6. ESTADOS - PEDIDOS
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_Pedidos_EstadosPedido'
)
BEGIN
    ALTER TABLE dbo.Pedidos
    ADD CONSTRAINT FK_Pedidos_EstadosPedido
    FOREIGN KEY (EstadoPedidoID)
    REFERENCES dbo.EstadosPedido(EstadoPedidoID);
END;
GO

-- 7. PEDIDOS - DETALLE PEDIDO
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_DetallePedido_Pedidos'
)
BEGIN
    ALTER TABLE dbo.DetallePedido
    ADD CONSTRAINT FK_DetallePedido_Pedidos
    FOREIGN KEY (PedidoID)
    REFERENCES dbo.Pedidos(PedidoID);
END;
GO

-- 8. PRODUCTOS - DETALLE PEDIDO
IF NOT EXISTS (
    SELECT 1 FROM sys.foreign_keys
    WHERE name = 'FK_DetallePedido_Productos'
)
BEGIN
    ALTER TABLE dbo.DetallePedido
    ADD CONSTRAINT FK_DetallePedido_Productos
    FOREIGN KEY (ProductoID)
    REFERENCES dbo.Productos(ProductoID);
END;
GO

PRINT 'Relaciones creadas correctamente.';
GO