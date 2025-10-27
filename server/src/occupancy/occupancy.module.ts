import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { OccupancyController } from './occupancy.controller';
import { OccupancyService } from './occupancy.service';
import { Occupancy } from 'src/entities/occupancy.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Occupancy])],
  controllers: [OccupancyController],
  providers: [OccupancyService],
})
export class OccupancyModule {}
