/*==========================================
           PROYECTO: AKDAV
       BASE DE DATOS: AKDAV_DB
==========================================*/

USE master;
GO

IF DB_ID('AKDAV_DB') IS NULL
BEGIN
    CREATE DATABASE AKDAV_DB;
    PRINT 'Base de datos AKDAV_DB creada correctamente.';
END
ELSE
BEGIN
    PRINT 'La base de datos AKDAV_DB ya existe.';
END
GO

USE AKDAV_DB;
GO
