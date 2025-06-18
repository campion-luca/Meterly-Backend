import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { ProcurementService } from './procurement.service';
import { CreateProcurementDto } from './dto/create-procurement.dto';
import { UpdateProcurementDto } from './dto/update-procurement.dto';
import { ResponseProcurementDto } from './dto/response-procurement.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('procurements')
export class ProcurementController {
  constructor(private readonly procurementService: ProcurementService) {}

  @Get(':id')
  findAll(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<ResponseProcurementDto[]> {
    return this.procurementService.findAll(id);
  }
  @Get()
  findAllin(): Promise<ResponseProcurementDto[]> {
    return this.procurementService.findAllin();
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
