import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.MQTT,
      options: {
        url: process.env.MQTT_URL || 'mqtt://mqtt',
        port: Number(process.env.MQTT_PORT) || 1883,
        clientId: process.env.SUBSCRIBER_MQTT_ID || 'subscriber',
      },
    },
  );
  app.get(ConfigService);
  await app.listen();
}
bootstrap();
