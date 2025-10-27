import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Location } from '../entities/location.entity';

@Injectable()
export class LocationsService {
  constructor(
    @InjectRepository(Location) private locationRepo: Repository<Location>,
  ) {}

  async getLocations() {
    return await this.locationRepo.find();
  }

  async createLocation(name: string, description: string) {
    const location = new Location();
    location.name = name;
    location.description = description;
    return await this.locationRepo.save(location);
  }
}
