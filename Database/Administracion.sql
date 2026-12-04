
/* =====================================================
          Administracion independiente
              para cada cafeteria
===================================================== */

USE AKDAV_DB;
GO

-- 1. AGREGAR NUEVO ROL
IF NOT EXISTS (
    SELECT 1
    FROM dbo.Roles
    WHERE NombreRol = 'Administrador de cafeteria'
)
BEGIN
    INSERT INTO dbo.Roles (NombreRol, Descripcion)
    VALUES (
        'Administrador de cafeteria',
        'Administra los productos y operaciones de su cafeteria'
    );
END;
GO

-- 2. AGREGAR COLUMNA CAFETERIAID A USUARIOS
IF COL_LENGTH('dbo.Usuarios', 'CafeteriaID') IS NULL
BEGIN
    ALTER TABLE dbo.Usuarios
    ADD CafeteriaID INT NULL;
END;
GO

-- 3. CREAR RELACION ENTRE USUARIOS Y CAFETERIAS
IF NOT EXISTS (
    SELECT 1
    FROM sys.foreign_keys
    WHERE name = 'FK_Usuarios_Cafeterias'
)
BEGIN
    ALTER TABLE dbo.Usuarios
    ADD CONSTRAINT FK_Usuarios_Cafeterias
    FOREIGN KEY (CafeteriaID)
    REFERENCES dbo.Cafeterias(CafeteriaID);
END;
GO

PRINT 'Administracion de cafeterias configurada correctamente.';
GO

-- Comprobar los roles
SELECT * FROM dbo.Roles;

-- Comprobar la nueva columna
SELECT
    COLUMN_NAME,
    DATA_TYPE,
    IS_NULLABLE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'Usuarios'
AND COLUMN_NAME = 'CafeteriaID';

-- Comprobar la nueva relacion
SELECT name
FROM sys.foreign_keys
WHERE name = 'FK_Usuarios_Cafeterias';
GO
