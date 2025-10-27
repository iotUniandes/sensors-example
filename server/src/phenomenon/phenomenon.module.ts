import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Phenomenon } from 'src/entities/phenomenon.entity';
import { Sensor } from 'src/entities/sensor.entity';
import { PhenomenonController } from './phenomenon.controller';
import { PhenomenonService } from './phenomenon.service';

@Module({
  imports: [TypeOrmModule.forFeature([Phenomenon, Sensor])],
  controllers: [PhenomenonController],
  providers: [PhenomenonService],
})
export class PhenomenonModule {}
