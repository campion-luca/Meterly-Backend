import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { StatesService } from './states.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('states')
export class StatesController {
  constructor(private readonly statesService: StatesService) {}

  @Get()
  findAll() {
    return this.statesService.findAll();
  }

  @Get(':code')
  findOne(@Param('code') code: string) {
    return this.statesService.findOne(code);
  }

  @Post()
  create(@Body() body: any) {
    return this.statesService.create(body);
  }

  @Put(':code')
  update(@Param('code') code: string, @Body() body: any) {
    return this.statesService.update(code, body);
  }

  @Delete(':code')
  remove(@Param('code') code: string) {
    return this.statesService.remove(code);
  }
}
