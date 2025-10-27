import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { SensorsController } from './sensors.controller';
import { SensorsService } from './sensors.service';
import { Sensor } from 'src/entities/sensor.entity';
import { Device } from 'src/entities/device.entity';
import { Location } from 'src/entities/location.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Sensor, Device, Location])],
  controllers: [SensorsController],
  providers: [SensorsService],
})
export class SensorsModule {}
