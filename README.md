# sensors-example

Este es un ejemplo simple de cómo implementar un broker MQTT utilizando docker y un script de simulación para publicar datos de sensores en python.

## Requisitos

- Docker
- Python 3.x

## Instrucciones

1. Clona este repositorio:
   ```bash
   git clone https://github.com/iotUniandes/sensors-example.git
   ```
2. Navega al directorio del proyecto:
   ```bash
   cd sensors-example
   ```
3. Construye y levanta el contenedor Docker que contiene el broker MQTT:
   ```bash
   docker compose up -d
   ```
4. Conecta los clientes MQTT a tu dirección IP local y al puerto 1883. Puedes usar cualquier cliente de MQTT (mosquitto_sub, mqttx, pahoMQTT (python), etc.).
