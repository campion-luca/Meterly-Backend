import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { ProcurementService } from './procurement.service';
import { CreateProcurementDto } from './dto/create-procurement.dto';
import { UpdateProcurementDto } from './dto/update-procurement.dto';
import { ResponseProcurementDto } from './dto/response-procurement.dto';

@Controller('procurements')
export class ProcurementController {
  constructor(private readonly procurementService: ProcurementService) {}

  @Get()
  findAll(): Promise<ResponseProcurementDto[]> {
    return this.procurementService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseProcurementDto> {
    return this.procurementService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateProcurementDto) {
    return this.procurementService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProcurementDto,
  ) {
    return this.procurementService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.procurementService.delete(id);
  }
}
