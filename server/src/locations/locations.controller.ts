import { Body, Controller, Get, Post } from '@nestjs/common';
import { LocationsService } from './locations.service';

@Controller('api/locations')
export class LocationsController {
  constructor(private locationService: LocationsService) {}

  @Get()
  async getLocations() {
    return await this.locationService.getLocations();
  }

  @Post()
  async createLocation(@Body() createLocationDto) {
    const { name, description } = createLocationDto;
    return await this.locationService.createLocation(name, description);
  }
}
