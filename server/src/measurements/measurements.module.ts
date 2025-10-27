import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { MeasurementsController } from './measurements.controller';
import { MeasurementsService } from './measurements.service';
import { Measurement } from '../entities/measurement.entity';
import { Sensor } from 'src/entities/sensor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Measurement, Sensor])],
  controllers: [MeasurementsController],
  providers: [MeasurementsService],
})
export class MeasurementsModule {}
