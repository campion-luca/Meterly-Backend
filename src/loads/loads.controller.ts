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
import { LoadService } from './loads.service';
import { Load } from './loads.entity';

@Controller('loads')
export class LoadController {
  constructor(private readonly loadService: LoadService) {}

  @Get()
  findByWorkAndProcurement(
    @Headers('x-tenant-id') procurementId: string,
    @Query('work_name') workId: string,
  ): Promise<Load[]> {
    return this.loadService.findByWorkAndProcurement(
      workId,
      Number(procurementId),
    );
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
