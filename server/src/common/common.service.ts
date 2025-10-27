import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Device } from 'src/entities/device.entity';
import { Location } from 'src/entities/location.entity';
import { Measurement } from 'src/entities/measurement.entity';
import { Phenomenon } from 'src/entities/phenomenon.entity';
import { Sensor } from 'src/entities/sensor.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CommonService {
  constructor(
    @InjectRepository(Location) private locationRepo: Repository<Location>,
    @InjectRepository(Phenomenon)
    private phenomenonRepo: Repository<Phenomenon>,
    @InjectRepository(Device) private deviceRepo: Repository<Device>,
    @InjectRepository(Sensor) private SensorRepo: Repository<Sensor>,
    @InjectRepository(Measurement)
    private measurementRepo: Repository<Measurement>,
  ) {}

  async poblateDatabase(
    numLocations: number,
    location: Location,
    phenomenon: Phenomenon[],
    numDevices: number,
    device: Device,
    numSensorsDevice: number,
    sensor: Sensor,
  ) {
    const locationsArray: Location[] = [];
    for (let i = 0; i < numLocations; i++) {
      const locat = new Location();
      locat.name = `${location.name} ${i + 1}`;
      locat.description = `${location.description} ${i + 1}`;

      locationsArray.push(await this.locationRepo.save(locat));
    }

    const phenomenons: Phenomenon[] = [];
    phenomenon.forEach(async (phe) => {
      const phenomeno = new Phenomenon();
      phenomeno.name = phe.name;
      phenomeno.unit = phe.unit;
      phenomeno.unit = phe.unit;

      phenomenons.push(await this.phenomenonRepo.save(phenomeno));
    });

    const devices: Device[] = [];
    for (let i = 0; i < numDevices; i++) {
      const dev = new Device();
      dev.name = `${device.name} ${i + 1}`;
      dev.reference = `${device.reference} ${i + 1}`;

      devices.push(await this.deviceRepo.save(dev));
    }

    const sensors = [];
    let j = 0;
    devices.forEach(async (deviceDb) => {
      const sensorDevices = [];
      for (let i = 0; i < numSensorsDevice; i++) {
        const sen = new Sensor();
        sen.name = `D${deviceDb.id}-${sensor.name}${i + 1}`;
        sen.reference = `${sensor.reference}`;
        sen.device = deviceDb;
        sen.location = locationsArray[j];
        sen.phenomena = phenomenons;

        const newSense = await this.SensorRepo.save(sen);

        sensorDevices.push(newSense);
        sensors.push(newSense);
      }
      deviceDb.sensors = sensorDevices;
      await this.deviceRepo.save(deviceDb);
      j += 1;
    });

    return { locationsArray, phenomenons, devices };
  }

  async clearAllMeasurementsDatabase() {
    await this.measurementRepo.createQueryBuilder().delete().execute();
  }
}
