import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Headers,
} from '@nestjs/common';
import { WorkService } from './work.service';
import { Work } from './work.entity';

@Controller('works')
export class WorkController {
  constructor(private readonly workService: WorkService) {}

  @Get()
  findAll(@Headers('x-tenant-id') procurementID: string): Promise<Work[]> {
    return this.workService.findAll(Number(procurementID));
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Work> {
    return this.workService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Work>): Promise<Work> {
    return this.workService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Work>): Promise<Work> {
    return this.workService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.workService.delete(id);
  }
}
