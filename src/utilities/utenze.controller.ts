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
import { UtenzeService } from './utenze.service';
import { Utility } from './utenze.entity';

@Controller('utenze')
export class UtenzeController {
  constructor(private readonly utenzeService: UtenzeService) {}
  @Get()
  findAll(
    @Headers('x-tenant-id') procurementId: string,
    @Query('work_name') workId: string,
  ): Promise<Utility[]> {
    return this.utenzeService.findAll(workId, Number(procurementId));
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
