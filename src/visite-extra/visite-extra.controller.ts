import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { VisiteExtraService } from './visite-extra.service';

@Controller('visite-extra')
export class VisiteExtraController {
  constructor(private readonly visiteExtraService: VisiteExtraService) {}

  @Get()
  findAll() {
    return this.visiteExtraService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.visiteExtraService.findOne(id);
  }

  @Post()
  create(@Body() body: any) {
    return this.visiteExtraService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.visiteExtraService.update(id, body);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.visiteExtraService.remove(id);
  }
}
