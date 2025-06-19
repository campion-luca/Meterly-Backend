// src/visite/visit.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Headers,
  Query,
} from '@nestjs/common';
import { VisitService } from './visit.service';
import { Roles } from '../common/roles.decorator';

@Controller('visite')
export class VisitController {
  constructor(private readonly visiteService: VisitService) {}

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'VISITOR')
  @Get()
  findAll(
    @Headers('x-tenant-id') procurementId: string,
    @Query('work_name') workId: string,
    @Query('utility_id') utilityId: string,
  ) {
    return this.visiteService.findAll(
      workId,
      Number(procurementId),
      Number(utilityId),
    );
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'VISITOR')
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.visiteService.findOne(id);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Post()
  create(@Body() body: any) {
    return this.visiteService.create(body);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.visiteService.update(id, body);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.visiteService.remove(id);
  }
}
