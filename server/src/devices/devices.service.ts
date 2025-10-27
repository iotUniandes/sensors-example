import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Device } from 'src/entities/device.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(Device) private deviceRepo: Repository<Device>,
  ) {}

  async getDevices() {
    return await this.deviceRepo.find();
  }

  async getDeviceById(id: number) {
    return await this.deviceRepo.findOneBy({ id });
  }

  async createDevice(name: string, reference: string) {
    const device = new Device();
    device.name = name;
    device.reference = reference;
    return await this.deviceRepo.save(device);
  }
}
