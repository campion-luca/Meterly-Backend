// src/visite/visit.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { VisitService } from './visit.service';

@Controller('visite')
export class VisitController {
  constructor(private readonly visiteService: VisitService) {}

  @Get()
  findAll() {
    return this.visiteService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.visiteService.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.visiteService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.visiteService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.visiteService.remove(id);
  }
}
