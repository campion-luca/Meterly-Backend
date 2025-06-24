import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { StatesService } from './states.service';
import { Public } from '../common/public.decorator';

@Controller('states')
export class StatesController {
  constructor(private readonly statesService: StatesService) {}

  @Public()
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
