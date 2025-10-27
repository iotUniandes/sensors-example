import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppConfig, DatabaseConfig } from './config';

import { MeasurementsModule } from './measurements/measurements.module';
import { SensorsModule } from './sensors/sensors.module';
import { OccupancyModule } from './occupancy/occupancy.module';
import { DevicesModule } from './devices/devices.module';
import { LocationsModule } from './locations/locations.module';
import { PhenomenonModule } from './phenomenon/phenomenon.module';
import { CommonModule } from './common/common.module';

ConfigModule.forRoot();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [AppConfig, DatabaseConfig],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...configService.get('database'),
      }),
      inject: [ConfigService],
    }),
    ConfigModule,
    MeasurementsModule,
    SensorsModule,
    OccupancyModule,
    DevicesModule,
    LocationsModule,
    PhenomenonModule,
    CommonModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
