import { Body, Controller, Get, Post } from '@nestjs/common';
import { MeasurementsService } from './measurements.service';

@Controller('api/measurements')
export class MeasurementsController {
  constructor(private measurementsService: MeasurementsService) {}

  @Get()
  async getMeasurements() {
    return await this.measurementsService.getMeasurements();
  }

  @Post()
  async createMeasurement(@Body() createMeasurementDto) {
    const { value, timestamp, sensorId } = createMeasurementDto;
    return await this.measurementsService.createManualMeasurement(
      value,
      timestamp,
      sensorId,
    );
  }

  @Post('/mqtt')
  async createMeasurementFromMqtt(@Body() createMeasurementDto) {
    const { value, timestamp, sensorId } = createMeasurementDto;
    return await this.measurementsService.createSenseMeasurement(
      value,
      timestamp,
      sensorId,
    );
  }
}
