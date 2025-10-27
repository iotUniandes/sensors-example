# sensors-example

Este es un ejemplo simple de cómo implementar un broker MQTT utilizando docker y un script de simulación para publicar datos de sensores en python.

## Requisitos

- [Docker](https://www.docker.com/get-started/)
- [Python 3.x](https://www.python.org/downloads/)

## Clonar repositorio

1. Clona este repositorio:
   ```bash
   git clone https://github.com/iotUniandes/sensors-example.git
   ```
2. Acceder al directorio del proyecto:
   ```bash
   cd sensors-example
   ```
3. Abra el repositorio en Visual Studio:
   ```bash
   code .
   ```

## Despliegue de la arquitectura

> **_IMPORTANTE:_** Docker debe estar corriendo antes de ejecutar los comandos

1. Actualice el nombre del archivo [example.env](example.env) por solamente `.env` y defina las variables de entorno importante para el despliegue de la arquitectura.

2. Construye y levanta los contenedores Docker que contiene la arquitectura:
   ```bash
   docker compose up -d
   ```

## Acceso a Grafana

1. Ingrese al siguiente enlace, donde debe estar corriendo el [dashboard de Grafana](http://localhost/login)

2. Ingrese como usuario administrador con las credenciales por default
   ```bash
   username = admin
   password = Laboratorio_MQTT
   ```

> **_IMPORTANTE:_** Cambie la contraseña por defecto por otra más segura. Puede actualizar la contraseña desde el [panel de configuración](http://localhost/admin/users/edit/u000000001)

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
