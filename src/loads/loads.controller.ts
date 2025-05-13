import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { LoadService } from './loads.service';
import { Load } from './loads.entity';

@Controller('loads')
export class LoadController {
  constructor(private readonly loadService: LoadService) {}

  @Get()
  findAll(): Promise<Load[]> {
    return this.loadService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Load> {
    return this.loadService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Load>): Promise<Load> {
    return this.loadService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Load>): Promise<Load> {
    return this.loadService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.loadService.delete(id);
  }
}
