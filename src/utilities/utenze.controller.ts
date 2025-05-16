import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { UtenzeService } from './utenze.service';

@Controller('utenze')
export class UtenzeController {
  constructor(private readonly utenzeService: UtenzeService) {}

  @Get()
  findAll() {
    return this.utenzeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.utenzeService.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.utenzeService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.utenzeService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.utenzeService.remove(id);
  }
}
