import { Controller } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { MqttService } from './mqtt.service';

@Controller()
export class MqttController {
  constructor(private mqttService: MqttService) {}

  @MessagePattern('/redes-measurements/#')
  getNotification(data: any) {
    this.mqttService.createSenseMeasurement(
      data.value,
      data.sensorId,
      data.phenomenonId,
    );
  }
}
