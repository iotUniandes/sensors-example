import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Sensor } from 'src/entities/sensor.entity';
import { Measurement } from '../entities/measurement.entity';

@Injectable()
export class MeasurementsService {
  constructor(
    @InjectRepository(Measurement)
    private measurementRepo: Repository<Measurement>,
    @InjectRepository(Sensor) private sensorRepo: Repository<Sensor>,
  ) {}

  async getMeasurements() {
    return await this.measurementRepo.find();
  }

  async createManualMeasurement(
    value: number,
    timestamp: Date,
    sensorId?: number,
  ) {
    const newMeasurement = new Measurement();
    newMeasurement.value = value;
    newMeasurement.time = timestamp;
    if (sensorId) {
      const sensor = await this.sensorRepo.findOneBy({ id: sensorId });
      if (!sensor) {
        throw new Error(`Sensor with id ${sensorId} not found`);
      }
      newMeasurement.sensorId = sensor.id;
    }
    return await this.measurementRepo.save(newMeasurement);
  }

  async createSenseMeasurement(
    value: number,
    timestamp: Date,
    sensorId: number,
  ) {
    try {
      const newMeasurement = new Measurement();
      newMeasurement.value = value;
      newMeasurement.time = timestamp;
      newMeasurement.sensorId = sensorId;
      return await this.measurementRepo.save(newMeasurement);
    } catch (error) {
      throw new Error(`Sensor with id ${sensorId} not found`);
    }
  }
}
