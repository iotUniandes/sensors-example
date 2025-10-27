import { Body, Controller, Get, Post } from '@nestjs/common';
import { PhenomenonService } from './phenomenon.service';

@Controller('api/phenomenon')
export class PhenomenonController {
  constructor(private phenomenonService: PhenomenonService) {}

  @Get()
  async getPhenomena() {
    return await this.phenomenonService.getPhenomena();
  }

  @Post()
  async createPhenomenon(@Body() createPhenomenonDto) {
    const { name, unit, description, sensors } = createPhenomenonDto;
    return await this.phenomenonService.createPhenomenon(
      name,
      unit,
      description,
      sensors,
    );
  }
}
