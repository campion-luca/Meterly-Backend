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
  UseGuards,
} from '@nestjs/common';
import { VisitService } from './visit.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('visite')
export class VisitController {
  constructor(private readonly visiteService: VisitService) {}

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
