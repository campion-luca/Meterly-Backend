import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { WorkService } from './works.service';
import { Work } from './works.entity';

@Controller('works')
export class WorkController {
  constructor(private readonly workService: WorkService) {}

  @Get()
  findAll(): Promise<Work[]> {
    return this.workService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Work> {
    return this.workService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Work>): Promise<Work> {
    return this.workService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Work>): Promise<Work> {
    return this.workService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.workService.delete(id);
  }
}
