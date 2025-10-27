INSERT INTO
    device (name, reference)
VALUES (
        'PC 1', 'Simulador de dispositivo'
    ),
    (
        'PC 1', 'Simulador de dispositivo'
    ),
    (
        'PC 2', 'Simulador de dispositivo'
    ),
    (
        'PC 3', 'Simulador de dispositivo'
    ),
    (
        'PC 4', 'Simulador de dispositivo'
    ),
    (
        'PC 5', 'Simulador de dispositivo'
    ),
    (
        'PC 6', 'Simulador de dispositivo'
    ),
    (
        'PC 7', 'Simulador de dispositivo'
    ),
    (
        'PC 8', 'Simulador de dispositivo'
    ),
    (
        'PC 9', 'Simulador de dispositivo'
    ),
    (
        'PC 10', 'Simulador de dispositivo'
    ),
    (
        'PC 11', 'Simulador de dispositivo'
    ),
    (
        'PC 12', 'Simulador de dispositivo'
    ),
    (
        'PC 13', 'Simulador de dispositivo'
    ),
    (
        'PC 14', 'Simulador de dispositivo'
    ),
    (
        'PC 15', 'Simulador de dispositivo'
    ),
    (
        'PC 16', 'Simulador de dispositivo'
    ),
    (
        'PC 17', 'Simulador de dispositivo'
    ),
    (
        'PC 18', 'Simulador de dispositivo'
    ),
    (
        'PC 19', 'Simulador de dispositivo'
    ),
    (
        'PC 20', 'Simulador de dispositivo'
    ),
    (
        'PC 21', 'Simulador de dispositivo'
    ),
    (
        'PC 22', 'Simulador de dispositivo'
    ),
    (
        'PC 23', 'Simulador de dispositivo'
    ),
    (
        'PC 24', 'Simulador de dispositivo'
    ),
    (
        'PC 25', 'Simulador de dispositivo'
    ),
    (
        'PC 26', 'Simulador de dispositivo'
    ),
    (
        'PC 27', 'Simulador de dispositivo'
    ),
    (
        'PC 28', 'Simulador de dispositivo'
    ),
    (
        'PC 29', 'Simulador de dispositivo'
    ),
    (
        'PC 30', 'Simulador de dispositivo'
    ),
    (
        'PC 31', 'Simulador de dispositivo'
    ),
    (
        'PC 32', 'Simulador de dispositivo'
    ),
    (
        'PC 33', 'Simulador de dispositivo'
    ),
    (
        'PC 34', 'Simulador de dispositivo'
    ),
    (
        'PC 35', 'Simulador de dispositivo'
    ),
    (
        'PC 36', 'Simulador de dispositivo'
    ),
    (
        'PC 37', 'Simulador de dispositivo'
    ),
    (
        'PC 38', 'Simulador de dispositivo'
    ),
    (
        'PC 39', 'Simulador de dispositivo'
    ),
    (
        'PC 40', 'Simulador de dispositivo'
    );

INSERT INTO
    location (name, description)
VALUES (
        'Waira', 'Computadora - ML612'
    );

INSERT INTO
    phenomenon (unit, name, description)
VALUES (
        '°C', 'Temperatura', 'Temperatura en grados centigrados de sensores DHT11'
    ),
    (
        '%', 'Humedad', 'Humedad en porcentaje de sensores DHT11'
    );

INSERT INTO
    sensor (
        name, reference, "deviceId", "locationId"
    )
VALUES ('D1-S1', 'DHT11', 1, 1),
    ('D2-S1', 'DHT11', 2, 1),
    ('D3-S1', 'DHT11', 3, 1),
    ('D4-S1', 'DHT11', 4, 1),
    ('D5-S1', 'DHT11', 5, 1),
    ('D6-S1', 'DHT11', 6, 1),
    ('D7-S1', 'DHT11', 7, 1),
    ('D8-S1', 'DHT11', 8, 1),
    ('D9-S1', 'DHT11', 9, 1),
    ('D10-S1', 'DHT11', 10, 1),
    ('D11-S1', 'DHT11', 11, 1),
    ('D12-S1', 'DHT11', 12, 1),
    ('D13-S1', 'DHT11', 13, 1),
    ('D14-S1', 'DHT11', 14, 1),
    ('D15-S1', 'DHT11', 15, 1),
    ('D16-S1', 'DHT11', 16, 1),
    ('D17-S1', 'DHT11', 17, 1),
    ('D18-S1', 'DHT11', 18, 1),
    ('D19-S1', 'DHT11', 19, 1),
    ('D20-S1', 'DHT11', 20, 1),
    ('D21-S1', 'DHT11', 21, 1),
    ('D22-S1', 'DHT11', 22, 1),
    ('D23-S1', 'DHT11', 23, 1),
    ('D24-S1', 'DHT11', 24, 1),
    ('D25-S1', 'DHT11', 25, 1),
    ('D26-S1', 'DHT11', 26, 1),
    ('D27-S1', 'DHT11', 27, 1),
    ('D28-S1', 'DHT11', 28, 1),
    ('D29-S1', 'DHT11', 29, 1),
    ('D30-S1', 'DHT11', 30, 1),
    ('D31-S1', 'DHT11', 31, 1),
    ('D32-S1', 'DHT11', 32, 1),
    ('D33-S1', 'DHT11', 33, 1),
    ('D34-S1', 'DHT11', 34, 1),
    ('D35-S1', 'DHT11', 35, 1),
    ('D36-S1', 'DHT11', 36, 1),
    ('D37-S1', 'DHT11', 37, 1),
    ('D38-S1', 'DHT11', 38, 1),
    ('D39-S1', 'DHT11', 39, 1),
    ('D40-S1', 'DHT11', 40, 1);

INSERT INTO
    sensor_phenomena_phenomenon ("sensorId", "phenomenonId")
VALUES (1, 1),
    (1, 2),
    (2, 1),
    (2, 2),
    (3, 1),
    (3, 2),
    (4, 1),
    (4, 2),
    (5, 1),
    (5, 2),
    (6, 1),
    (6, 2),
    (7, 1),
    (7, 2),
    (8, 1),
    (8, 2),
    (9, 1),
    (9, 2),
    (10, 1),
    (10, 2),
    (11, 1),
    (11, 2),
    (12, 1),
    (12, 2),
    (13, 1),
    (13, 2),
    (14, 1),
    (14, 2),
    (15, 1),
    (15, 2),
    (16, 1),
    (16, 2),
    (17, 1),
    (17, 2),
    (18, 1),
    (18, 2),
    (19, 1),
    (29, 2),
    (20, 1),
    (20, 2),
    (21, 1),
    (21, 2),
    (22, 1),
    (22, 2),
    (23, 1),
    (23, 2),
    (24, 1),
    (24, 2),
    (25, 1),
    (25, 2),
    (26, 1),
    (26, 2),
    (27, 1),
    (27, 2),
    (28, 1),
    (28, 2),
    (29, 1),
    (29, 2),
    (30, 1),
    (30, 2),
    (31, 1),
    (31, 2),
    (32, 1),
    (32, 2),
    (33, 1),
    (33, 2),
    (34, 1),
    (34, 2),
    (35, 1),
    (35, 2),
    (36, 1),
    (36, 2),
    (37, 1),
    (37, 2),
    (38, 1),
    (38, 2),
    (39, 1),
    (39, 2),
    (40, 1),
    (40, 2);