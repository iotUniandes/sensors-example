import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Device } from 'src/entities/device.entity';
import { Location } from 'src/entities/location.entity';
import { CommonController } from './common.controller';
import { CommonService } from './common.service';
import { Phenomenon } from 'src/entities/phenomenon.entity';
import { Sensor } from 'src/entities/sensor.entity';
import { Measurement } from 'src/entities/measurement.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Device,
      Location,
      Phenomenon,
      Sensor,
      Measurement,
    ]),
  ],
  controllers: [CommonController],
  providers: [CommonService],
})
export class CommonModule {}
