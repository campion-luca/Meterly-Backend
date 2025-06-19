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
import { Roles } from '../common/roles.decorator';

@Controller('extra_visits')
export class VisiteExtraController {
  constructor(private readonly visiteExtraService: VisiteExtraService) {}

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'VISITOR')
  @Get()
  findAll() {
    return this.visiteExtraService.findAll();
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'VISITOR')
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.visiteExtraService.findOne(id);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Post()
  create(@Body() body: any) {
    return this.visiteExtraService.create(body);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.visiteExtraService.update(id, body);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.visiteExtraService.remove(id);
  }
}
