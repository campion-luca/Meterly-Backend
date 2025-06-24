import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AutolettureService } from './autolettura.service';
import { CreateAutoletturaDto } from './dto/create-autolettura.dto';
import { Roles } from '../common/roles.decorator';

@Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
@Controller('teleletture')
export class AutolettureController {
  constructor(private readonly service: AutolettureService) {}

  @Post()
  create(@Body() dto: CreateAutoletturaDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
