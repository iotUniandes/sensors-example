import { Body, Controller, Get, Post } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { create } from 'domain';

@Controller('api/devices')
export class DevicesController {
  constructor(private devicesService: DevicesService) {}

  @Get()
  async getDevices() {
    return await this.devicesService.getDevices();
  }

  @Post()
  async createDevice(@Body() createDeviceDto) {
    const { name, reference } = createDeviceDto;
    return await this.devicesService.createDevice(name, reference);
  }
}
