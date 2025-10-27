from dotenv import load_dotenv
import paho.mqtt.client as mqtt
import os
import json
import random
import time
from os.path import join, dirname


# Generar un ID de cliente aleatorio para que el broker no rechace la conexión
id_cliente = f'publicar-{random.randint(0, 1000)}'

# Definir el topico al que se va a publicar
# En este caso se publica en el topico del laboratorio MQTT, 1 se refiere al ID de la unidad de medida (temperatura)
topico = "/laboratorio-mqtt/1"

'''
Función para conectarse al broker MQTT
obtiene la información de conexión desde las variables de entorno definidas en el archivo .env
'''


def conectar_a_mqtt():
    # Cargar variables de entorno desde el archivo .env
    load_dotenv(join(dirname(__file__), '.env'))
    direccion_servidor = os.environ.get("SERVIDOR_MQTT")
    puerto_servidor = os.environ.get("PUERTO_MQTT")
    if puerto_servidor == None:
        puerto_servidor = 1883
    else:
        # Paho MQTT espera que el puerto sea un entero
        puerto_servidor = int(puerto_servidor)

    # Función que se ejecuta cuando se conecta al broker
    # Imprime un mensaje dependiendo del resultado de la conexión

    def on_connect(cliente, info_usuario, banderas, rc):
        if rc == 0:
            print("Se ha conectado al Broker MQTT!!!")
        else:
            print("Conexión fallida, código %d\n", rc)

    cliente = mqtt.Client(id_cliente)
    cliente.on_connect = on_connect
    print(f"Conectando al broker {direccion_servidor}:{puerto_servidor}")
    cliente.connect(direccion_servidor, puerto_servidor)
    return cliente


'''
Este método se encarga de publicar un mensaje al broker MQTT.
'''


def publicar(cliente):
    while True:
        valor = random.randint(1, 25)  # Valor de temperatura en Celsius
        # Deberían ponerse de acuerdo con sus compañeros para no repetir IDs
        id_sensor =  # Id del sensor, cambiar por su ID único
        id_unidad_de_medida = 1  # 1: temperatura

        # Crear el mensaje en formato JSON
        mensaje = json.dumps(
            {"sensorId": id_sensor, "phenomenonId": id_unidad_de_medida, "value": valor})
        # Publicar el mensaje en el topico definido
        result = cliente.publish(topico, mensaje)
        status = result[0]
        if status == 0:
            print(f"Mensaje: `{mensaje}` enviado al topico `{topico}`")
        else:
            print(f"Error al enviar mensaje al topico {topico}")
        # Enviamos mensajes cada 10 segundos
        time.sleep(10)


if __name__ == '__main__':
    cliente = conectar_a_mqtt()
    cliente.loop_start()
    publicar(cliente)
