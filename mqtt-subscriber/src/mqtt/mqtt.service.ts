import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Measurement } from 'src/entities/measurement.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MqttService {
  constructor(
    @InjectRepository(Measurement)
    private measurementRepo: Repository<Measurement>,
  ) {}

  async createSenseMeasurement(
    value: string,
    sensorId: string,
    phenomenonId: string,
  ) {
    try {
      const newMeasurement = new Measurement();
      newMeasurement.value = Number(value);
      const date = new Date();
      date.toLocaleString('es-CO', { timeZone: 'America/Bogota' });
      newMeasurement.time = date;
      newMeasurement.sensorId = Number(sensorId);
      newMeasurement.phenomenonId = Number(phenomenonId);
      return await this.measurementRepo.save(newMeasurement);
    } catch (error) {
      console.error(`Error trying to save measurement: ${error}`);
    }
  }
}
