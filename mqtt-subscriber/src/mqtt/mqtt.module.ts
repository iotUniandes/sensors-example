import { Module } from '@nestjs/common';
import { MqttService } from './mqtt.service';
import { MqttController } from './mqtt.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Measurement } from 'src/entities/measurement.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Measurement])],
  providers: [MqttService],
  controllers: [MqttController],
})
export class MqttModule {}
