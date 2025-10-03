-- Datos de ejemplo para GYM360 Dashboard
USE gym360_db;

-- Insertar usuarios del sistema con nuevos roles y estructura
-- Super Admin (dueño del sistema) - password: superadmin123 en Base64
INSERT INTO usuarios_sistema (email, password_hash, nombre, apellido, rol, sucursal_id) VALUES
('dueno@gym360.com', 'c3VwZXJhZG1pbjEyMw==', 'Propietario', 'Sistema', 'super_admin', NULL);

-- Insertar sucursales
INSERT INTO sucursales (nombre, direccion, telefono, email, capacidad_maxima, fecha_apertura) VALUES
('Sucursal Centro', 'Av. Principal 123, Centro', '555-0101', 'centro@gym360.com', 200, '2020-01-15'),
('Sucursal Norte', 'Calle Norte 456, Zona Norte', '555-0102', 'norte@gym360.com', 150, '2020-06-20'),
('Sucursal Sur', 'Av. Sur 789, Zona Sur', '555-0103', 'sur@gym360.com', 180, '2021-03-10'),
('Sucursal Este', 'Blvd. Este 321, Zona Este', '555-0104', 'este@gym360.com', 120, '2021-09-05');

-- Administradores de sucursal específicas - password: admin123 en Base64
INSERT INTO usuarios_sistema (email, password_hash, nombre, apellido, rol, sucursal_id) VALUES
('admin.centro@gym360.com', 'YWRtaW4xMjM=', 'Carlos', 'Administrador', 'admin_sucursal', 1),
('admin.norte@gym360.com', 'YWRtaW4xMjM=', 'María', 'Gestora', 'admin_sucursal', 2),
('admin.sur@gym360.com', 'YWRtaW4xMjM=', 'Roberto', 'Manager', 'admin_sucursal', 3),
('admin.este@gym360.com', 'YWRtaW4xMjM=', 'Ana', 'Coordinadora', 'admin_sucursal', 4);

-- Insertar planes de membresía
INSERT INTO planes_membresia (nombre, descripcion, precio_mensual, duracion_meses) VALUES
('Plan Básico', 'Acceso a equipos básicos', 29.99, 1),
('Plan Premium', 'Acceso completo + clases grupales', 49.99, 1),
('Plan VIP', 'Acceso completo + entrenador personal', 79.99, 1),
('Plan Anual Básico', 'Plan básico con descuento anual', 25.99, 12),
('Plan Anual Premium', 'Plan premium con descuento anual', 42.99, 12);

-- Insertar entrenadores
INSERT INTO entrenadores (nombre, apellido, email, telefono, especialidades, fecha_contratacion, salario_base, sucursal_id) VALUES
('Juan', 'Pérez', 'juan.perez@gym360.com', '555-1001', 'CrossFit, Funcional', '2020-02-01', 2500.00, 1),
('María', 'García', 'maria.garcia@gym360.com', '555-1002', 'Yoga, Pilates', '2020-03-15', 2300.00, 1),
('Carlos', 'López', 'carlos.lopez@gym360.com', '555-1003', 'Spinning, Cardio', '2020-05-20', 2400.00, 2),
('Ana', 'Martínez', 'ana.martinez@gym360.com', '555-1004', 'Zumba, Baile', '2020-07-10', 2200.00, 2),
('Roberto', 'Silva', 'roberto.silva@gym360.com', '555-1005', 'Musculación, Powerlifting', '2021-01-05', 2600.00, 3),
('Laura', 'Rodríguez', 'laura.rodriguez@gym360.com', '555-1006', 'Aqua Aeróbicos, Natación', '2021-04-12', 2350.00, 3);

-- Insertar tipos de clases
INSERT INTO tipos_clases (nombre, descripcion, duracion_minutos, capacidad_maxima) VALUES
('Yoga', 'Clase de yoga para todos los niveles', 60, 20),
('CrossFit', 'Entrenamiento funcional de alta intensidad', 45, 15),
('Pilates', 'Fortalecimiento del core y flexibilidad', 50, 18),
('Spinning', 'Ciclismo indoor con música', 45, 25),
('Zumba', 'Baile fitness con ritmos latinos', 60, 30),
('Funcional', 'Entrenamiento funcional grupal', 50, 20);

-- Insertar miembros (ejemplo de 10 miembros distribuidos en sucursales)
INSERT INTO miembros (numero_miembro, nombre, apellido, email, telefono, fecha_nacimiento, genero, fecha_registro, sucursal_id) VALUES
('GYM001', 'Pedro', 'González', 'pedro.gonzalez@email.com', '555-2001', '1985-03-15', 'M', '2023-01-10', 1),
('GYM002', 'Lucía', 'Fernández', 'lucia.fernandez@email.com', '555-2002', '1990-07-22', 'F', '2023-01-15', 1),
('GYM003', 'Miguel', 'Torres', 'miguel.torres@email.com', '555-2003', '1988-11-08', 'M', '2023-02-01', 1),
('GYM004', 'Carmen', 'Ruiz', 'carmen.ruiz@email.com', '555-2004', '1992-05-30', 'F', '2023-02-10', 2),
('GYM005', 'Andrés', 'Morales', 'andres.morales@email.com', '555-2005', '1987-09-12', 'M', '2023-02-15', 2),
('GYM006', 'Isabel', 'Jiménez', 'isabel.jimenez@email.com', '555-2006', '1991-12-03', 'F', '2023-03-01', 2),
('GYM007', 'Francisco', 'Herrera', 'francisco.herrera@email.com', '555-2007', '1989-04-18', 'M', '2023-03-10', 3),
('GYM008', 'Elena', 'Vargas', 'elena.vargas@email.com', '555-2008', '1993-08-25', 'F', '2023-03-15', 3),
('GYM009', 'Javier', 'Castro', 'javier.castro@email.com', '555-2009', '1986-01-14', 'M', '2023-04-01', 3),
('GYM010', 'Natalia', 'Ortega', 'natalia.ortega@email.com', '555-2010', '1994-06-07', 'F', '2023-04-10', 4);

-- Insertar usuarios de miembros para login de clientes - password: cliente123 en Base64
INSERT INTO usuarios_miembros (miembro_id, email, password_hash) VALUES
(1, 'pedro.gonzalez@email.com', 'Y2xpZW50ZTEyMw=='),
(2, 'lucia.fernandez@email.com', 'Y2xpZW50ZTEyMw=='),
(3, 'miguel.torres@email.com', 'Y2xpZW50ZTEyMw=='),
(4, 'carmen.ruiz@email.com', 'Y2xpZW50ZTEyMw=='),
(5, 'andres.morales@email.com', 'Y2xpZW50ZTEyMw=='),
(6, 'isabel.jimenez@email.com', 'Y2xpZW50ZTEyMw=='),
(7, 'francisco.herrera@email.com', 'Y2xpZW50ZTEyMw=='),
(8, 'elena.vargas@email.com', 'Y2xpZW50ZTEyMw=='),
(9, 'javier.castro@email.com', 'Y2xpZW50ZTEyMw=='),
(10, 'natalia.ortega@email.com', 'Y2xpZW50ZTEyMw==');

-- Insertar membresías activas
INSERT INTO membresias (miembro_id, plan_id, sucursal_id, fecha_inicio, fecha_fin, precio_pagado, estado) VALUES
(1, 2, 1, '2024-01-01', '2024-12-31', 49.99, 'activa'),
(2, 1, 1, '2024-02-01', '2024-02-28', 29.99, 'activa'),
(3, 3, 1, '2024-01-15', '2025-01-15', 79.99, 'activa'),
(4, 2, 2, '2024-03-01', '2024-03-31', 49.99, 'activa'),
(5, 1, 2, '2024-02-15', '2024-02-29', 29.99, 'vencida'),
(6, 2, 2, '2024-04-01', '2024-04-30', 49.99, 'activa'),
(7, 3, 3, '2024-01-20', '2025-01-20', 79.99, 'activa'),
(8, 1, 3, '2024-03-15', '2024-03-31', 29.99, 'activa'),
(9, 2, 3, '2024-02-01', '2024-02-28', 49.99, 'activa'),
(10, 1, 4, '2024-04-05', '2024-04-30', 29.99, 'activa');

-- Insertar clases programadas para la semana actual
INSERT INTO clases (tipo_clase_id, entrenador_id, sucursal_id, fecha, hora_inicio, hora_fin, capacidad_maxima, inscritos_actuales) VALUES
(1, 2, 1, CURDATE(), '08:00:00', '09:00:00', 20, 15),
(2, 1, 1, CURDATE(), '18:00:00', '18:45:00', 15, 12),
(3, 2, 1, CURDATE() + INTERVAL 1 DAY, '10:00:00', '10:50:00', 18, 14),
(4, 3, 2, CURDATE(), '19:00:00', '19:45:00', 25, 22),
(5, 4, 2, CURDATE() + INTERVAL 1 DAY, '17:00:00', '18:00:00', 30, 28),
(6, 5, 3, CURDATE(), '07:00:00', '07:50:00', 20, 16),
(1, 6, 3, CURDATE() + INTERVAL 2 DAY, '09:00:00', '10:00:00', 20, 18);

-- Insertar inscripciones a clases
INSERT INTO inscripciones_clases (clase_id, miembro_id, asistio) VALUES
(1, 1, TRUE),
(1, 2, TRUE),
(1, 3, FALSE),
(2, 1, TRUE),
(2, 3, TRUE),
(3, 2, FALSE),
(4, 4, TRUE),
(4, 5, TRUE),
(4, 6, FALSE),
(5, 4, TRUE),
(5, 6, TRUE),
(6, 7, TRUE),
(6, 8, FALSE),
(6, 9, TRUE),
(7, 7, FALSE),
(7, 8, TRUE);

-- Insertar pagos (algunos pendientes para mostrar morosidad)
INSERT INTO pagos (membresia_id, monto, fecha_pago, fecha_vencimiento, metodo_pago, estado) VALUES
(1, 49.99, '2024-01-01', '2024-01-31', 'tarjeta', 'pagado'),
(2, 29.99, '2024-02-01', '2024-02-28', 'efectivo', 'pagado'),
(3, 79.99, '2024-01-15', '2024-02-15', 'debito_automatico', 'pagado'),
(4, 49.99, '2024-03-01', '2024-03-31', 'tarjeta', 'pagado'),
(5, 29.99, '2024-02-15', '2024-03-15', 'efectivo', 'vencido'),
(6, 49.99, '2024-04-01', '2024-04-30', 'transferencia', 'pendiente'),
(7, 79.99, '2024-01-20', '2024-02-20', 'debito_automatico', 'pagado'),
(8, 29.99, '2024-03-15', '2024-04-15', 'efectivo', 'pendiente'),
(9, 49.99, '2024-02-01', '2024-03-01', 'tarjeta', 'vencido'),
(10, 29.99, '2024-04-05', '2024-05-05', 'efectivo', 'pendiente');

-- Insertar registros de asistencia
INSERT INTO asistencias (miembro_id, sucursal_id, fecha_entrada, fecha_salida, duracion_minutos) VALUES
(1, 1, '2024-06-01 08:30:00', '2024-06-01 10:00:00', 90),
(2, 1, '2024-06-01 18:00:00', '2024-06-01 19:30:00', 90),
(3, 1, '2024-06-01 07:00:00', '2024-06-01 08:30:00', 90),
(4, 2, '2024-06-01 19:00:00', '2024-06-01 20:15:00', 75),
(5, 2, '2024-06-01 17:30:00', '2024-06-01 18:45:00', 75),
(6, 2, '2024-06-01 09:00:00', '2024-06-01 10:30:00', 90),
(7, 3, '2024-06-01 07:00:00', '2024-06-01 08:30:00', 90),
(8, 3, '2024-06-01 16:00:00', '2024-06-01 17:30:00', 90),
(9, 3, '2024-06-01 18:30:00', '2024-06-01 20:00:00', 90),
(10, 4, '2024-06-01 08:00:00', '2024-06-01 09:15:00', 75);
