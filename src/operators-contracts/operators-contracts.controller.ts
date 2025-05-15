import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Param,
  Body,
} from '@nestjs/common';
import { OperatorsContractsService } from './operators-contracts.service';

@Controller('operators-contracts')
export class OperatorsContractsController {
  constructor(private readonly service: OperatorsContractsService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('by-operator/:operatorId')
  findByOperator(@Param('operatorId') operatorId: string) {
    return this.service.findByOperator(operatorId);
  }

  @Get('by-contract/:contractId')
  findByContract(@Param('contractId') contractId: string) {
    return this.service.findByContract(contractId);
  }

  @Post()
  create(@Body() body: { operatorId: string; contractId: string }) {
    return this.service.create(body.operatorId, body.contractId);
  }

  @Delete()
  delete(
    @Query('operatorId') operatorId: string,
    @Query('contractId') contractId: string,
  ) {
    return this.service.delete(operatorId, contractId);
  }
}
