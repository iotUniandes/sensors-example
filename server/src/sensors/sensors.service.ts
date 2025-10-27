import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Device } from 'src/entities/device.entity';
import { Sensor } from 'src/entities/sensor.entity';
import { Location } from 'src/entities/location.entity';

@Injectable()
export class SensorsService {
  constructor(
    @InjectRepository(Sensor) private sensorRepo: Repository<Sensor>,
    @InjectRepository(Device) private deviceRepo: Repository<Device>,
    @InjectRepository(Location) private locationRepo: Repository<Location>,
  ) {}

  async getSensors() {
    return await this.sensorRepo.find({ relations: ['phenomena'] });
  }

  async createSensor(
    name: string,
    reference: string,
    deviceId?: number,
    locationId?: number,
  ) {
    const newSensor = new Sensor();
    newSensor.name = name;
    newSensor.reference = reference;
    if (deviceId) {
      const device = await this.deviceRepo.findOneBy({ id: deviceId });
      if (device) newSensor.device = device;
    }
    if (locationId) {
      const location = await this.locationRepo.findOneBy({ id: locationId });
      if (location) newSensor.location = location;
    }
    return await this.sensorRepo.save(newSensor);
  }
}
