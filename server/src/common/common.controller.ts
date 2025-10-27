import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CommonService } from './common.service';

@Controller('api/common')
export class CommonController {
  constructor(private commonService: CommonService) {}

  @Post()
  async poblateDatabase(@Body() poblateDBDto) {
    const {
      numLocations,
      location,
      phenomenon,
      numDevices,
      device,
      numSensorsDevice,
      sensor,
    } = poblateDBDto;
    return await this.commonService.poblateDatabase(
      numLocations,
      location,
      phenomenon,
      numDevices,
      device,
      numSensorsDevice,
      sensor,
    );
  }

  @Get('/measurements')
  async clearMeasurementsDatabase(@Query() params) {
    const { password } = params;
    if (password != '987654321')
      throw new HttpException(
        { status: HttpStatus.FORBIDDEN, error: 'Wrong password' },
        HttpStatus.FORBIDDEN,
      );
    return await this.commonService.clearAllMeasurementsDatabase();
  }
}
