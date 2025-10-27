import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Phenomenon } from 'src/entities/phenomenon.entity';
import { Sensor } from 'src/entities/sensor.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PhenomenonService {
  constructor(
    @InjectRepository(Phenomenon)
    private phenomenonRepo: Repository<Phenomenon>,
    @InjectRepository(Sensor) private sensorRepo: Repository<Sensor>,
  ) {}

  async getPhenomena() {
    return await this.phenomenonRepo.find();
  }

  async createPhenomenon(
    name: string,
    unit: string,
    description?: string,
    sensors?: number[],
  ) {
    const newPhenomenon = new Phenomenon();
    newPhenomenon.name = name;
    newPhenomenon.unit = unit;
    newPhenomenon.description = description;
    if (sensors) {
      const phenSensors = await this.sensorRepo.findByIds(sensors);
      if (phenSensors.length) {
        newPhenomenon.sensors = phenSensors;
      }
    }
    return await this.phenomenonRepo.save(newPhenomenon);
  }
}
