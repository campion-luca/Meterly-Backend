import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { OperatorsService } from './operators.service';
import { Operator } from './operators.entity';

@Controller('operators')
export class OperatorsController {
  constructor(private readonly operatorsService: OperatorsService) {}

  @Get()
  findAll(): Promise<Operator[]> {
    return this.operatorsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Operator> {
    return this.operatorsService.findOne(id);
  }

  @Post()
  create(@Body() operatorData: Partial<Operator>): Promise<Operator> {
    return this.operatorsService.create(operatorData);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() updateData: Partial<Operator>,
  ): Promise<Operator> {
    return this.operatorsService.update(id, updateData);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.operatorsService.delete(id);
  }
}
