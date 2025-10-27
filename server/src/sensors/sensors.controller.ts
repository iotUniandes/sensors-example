import { Body, Controller, Get, Post } from '@nestjs/common';
import { SensorsService } from './sensors.service';

@Controller('api/sensors')
export class SensorsController {
  constructor(private sensorsService: SensorsService) {}

  @Get()
  getSensors() {
    return this.sensorsService.getSensors();
  }

  @Post()
  async createSensor(@Body() createSensorDto) {
    const { name, reference, deviceId } = createSensorDto;
    return this.sensorsService.createSensor(name, reference, deviceId);
  }
}
