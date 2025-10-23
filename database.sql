-- Crear la base de datos
CREATE DATABASE IF NOT EXISTS software_analyzer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE software_analyzer;

-- Tabla de especificaciones (para guardar el texto original)
CREATE TABLE IF NOT EXISTS especificaciones (
    id_especificacion INT AUTO_INCREMENT PRIMARY KEY,
    especificacion_original TEXT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_fecha (fecha_creacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: proceso
CREATE TABLE IF NOT EXISTS proceso (
    id_proceso INT AUTO_INCREMENT PRIMARY KEY,
    id_especificacion INT,
    nombre NVARCHAR(150) NOT NULL,
    descripcion TEXT,
    FOREIGN KEY (id_especificacion) REFERENCES especificaciones(id_especificacion) ON DELETE CASCADE,
    INDEX idx_especificacion (id_especificacion)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: subproceso
CREATE TABLE IF NOT EXISTS subproceso (
    id_subproceso INT AUTO_INCREMENT PRIMARY KEY,
    id_proceso INT NOT NULL,
    nombre NVARCHAR(150) NOT NULL,
    descripcion TEXT,
    FOREIGN KEY (id_proceso) REFERENCES proceso(id_proceso) ON DELETE CASCADE,
    INDEX idx_proceso (id_proceso)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: caso_uso
CREATE TABLE IF NOT EXISTS caso_uso (
    id_caso_uso INT AUTO_INCREMENT PRIMARY KEY,
    id_subproceso INT NOT NULL,
    nombre NVARCHAR(150) NOT NULL,
    descripcion TEXT,
    actor_principal NVARCHAR(150),
    tipo_caso_uso SMALLINT CHECK (tipo_caso_uso IN (1, 2, 3)),
    -- 1=Funcional, 2=No Funcional, 3=Sistema
    precondiciones TEXT,
    postcondiciones TEXT,
    criterios_de_aceptacion TEXT,
    FOREIGN KEY (id_subproceso) REFERENCES subproceso(id_subproceso) ON DELETE CASCADE,
    INDEX idx_subproceso (id_subproceso)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

