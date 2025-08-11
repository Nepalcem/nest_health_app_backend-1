import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { BloodPressureService } from './blood-pressure.service';
import { CreateBloodPressureDto } from './dto/create-blood-pressure.dto';
import { UpdateBloodPressureDto } from './dto/update-blood-pressure.dto';

@Controller('blood-pressure')
export class BloodPressureController {
  constructor(private readonly bloodPressureService: BloodPressureService) {}

  @Post()
  create(@Body() createBloodPressureDto: CreateBloodPressureDto) {
    return this.bloodPressureService.create(createBloodPressureDto);
  }

  @Get('user/:userId')
  findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.bloodPressureService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bloodPressureService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBloodPressureDto: UpdateBloodPressureDto,
  ) {
    return this.bloodPressureService.update(id, updateBloodPressureDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.bloodPressureService.remove(id);
  }
}
