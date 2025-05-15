// PARTE MIA ------------------------------------------------------
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { OperatorsContractsService } from './operators-contracts.service';
import { OperatorsContracts } from './operators-contracts.entity';

@Controller('load-contracts')
export class OperatorsContractsController {
  constructor(private readonly service: OperatorsContractsService) {}

  @Get()
  findAll(): Promise<OperatorsContracts[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<OperatorsContracts> {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<OperatorsContracts>): Promise<OperatorsContracts> {
    return this.service.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() data: Partial<OperatorsContracts>,
  ): Promise<OperatorsContracts> {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.service.remove(id);
  }
}