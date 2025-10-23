-- Archivo SQL con datos de ejemplo para pruebas
-- NOTA: Este archivo es opcional. Solo úsalo si quieres probar la aplicación con datos de ejemplo.

USE software_analyzer;

-- Insertar una especificación de ejemplo
INSERT INTO especificaciones (especificacion_original, fecha_creacion) VALUES 
('Sistema de gestión de biblioteca que permita a los usuarios buscar libros, realizar préstamos y gestionar devoluciones', NOW());

-- Obtener el ID de la especificación (asumiendo que es 1 si es la primera)
SET @id_espec = LAST_INSERT_ID();

-- Insertar proceso
INSERT INTO proceso (id_especificacion, nombre, descripcion) VALUES 
(@id_espec, 'Gestión de Préstamos', 'Proceso principal para administrar el ciclo completo de préstamos de libros');

SET @id_proceso = LAST_INSERT_ID();

-- Insertar subprocesos
INSERT INTO subproceso (id_proceso, nombre, descripcion) VALUES 
(@id_proceso, 'Registro de Préstamo', 'Subproceso para registrar un nuevo préstamo de libro'),
(@id_proceso, 'Devolución de Libro', 'Subproceso para procesar la devolución de un libro prestado');

-- Obtener IDs de subprocesos
SET @id_subproc_1 = LAST_INSERT_ID();
SET @id_subproc_2 = @id_subproc_1 + 1;

-- Insertar casos de uso para el primer subproceso
INSERT INTO caso_uso (id_subproceso, nombre, descripcion, actor_principal, tipo_caso_uso, precondiciones, postcondiciones, criterios_de_aceptacion) VALUES 
(
    @id_subproc_1, 
    'Realizar Préstamo de Libro', 
    'El usuario solicita un libro y el sistema registra el préstamo',
    'Usuario/Bibliotecario',
    1,
    'El libro debe estar disponible y el usuario debe tener una cuenta activa',
    'El préstamo queda registrado en el sistema con fecha de vencimiento',
    'El sistema muestra confirmación del préstamo con fecha de devolución'
);

-- Insertar casos de uso para el segundo subproceso
INSERT INTO caso_uso (id_subproceso, nombre, descripcion, actor_principal, tipo_caso_uso, precondiciones, postcondiciones, criterios_de_aceptacion) VALUES 
(
    @id_subproc_2, 
    'Procesar Devolución', 
    'El usuario devuelve un libro y el sistema actualiza el estado',
    'Usuario/Bibliotecario',
    1,
    'Debe existir un préstamo activo del libro',
    'El libro queda disponible nuevamente y el préstamo se marca como devuelto',
    'El sistema confirma la devolución y calcula multas si aplica'
);

SELECT 'Datos de ejemplo insertados correctamente' as mensaje;

