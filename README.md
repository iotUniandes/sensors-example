# sensors-example

Este es un ejemplo simple de cómo implementar un broker MQTT utilizando docker y un script de simulación para publicar datos de sensores en python.

## Requisitos

- Docker
- Python 3.x

## Instrucciones para desplegar el broker MQTT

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

## Instrucciones para ejecutar la simulación

1. Asegúrate de tener Python 3.x instalado en tu máquina.

2. Navega al directorio del proyecto si no lo has hecho ya:

   ```bash
   cd sensors-example
   ```

3. Navega al directorio `simulation`:

   ```bash
   cd simulation
   ```

4. Instala las dependencias necesarias para la ejecución del script, usaremos pip para esto (si lo prefieres puedes usar un entorno virtual ):

   ```bash
   pip install -r requirements.txt
   ```

5. Crea un archivo `.env` siguiendo el formato del archivo .env.example y asegúrate de configurar la variable SERVIDOR_MQTT con la dirección IP de la máquina donde está corriendo el broker MQTT.

6. Ejecuta el script de simulación para publicar datos de sensores:
   ```bash
   python3 sensor_mock.py
   ```
