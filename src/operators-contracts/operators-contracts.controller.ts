import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Param,
  Body,
  Headers,
} from '@nestjs/common';
import { OperatorsContractsService } from './operators-contracts.service';
import { OperatorsService } from '../operators/operators.service';

@Controller('operators-contracts')
export class OperatorsContractsController {
  constructor(
    private readonly service: OperatorsContractsService,
    private readonly OperatorsService: OperatorsService,
  ) {}

  @Get()
  findAll(@Headers('x-tenant') myHeader: string) {
    console.log(myHeader);
    return this.service.findAll();
  }

  @Get('by-operator/:operatorId')
  findByOperator(@Param('operatorId') operatorId: string) {
    return this.service.findByOperator(operatorId);
  }

  @Get('by-contract/:contractId')
  async findByContract(@Param('contractId') contractId: string) {
    // 1. Prendo la lista degli operatori associati al contratto
    const operatorsContracts = await this.service.findByContract(contractId);

    // 2. Estraggo gli operatorId unici (opzionale, per evitare duplicati)
    const operatorIds = [
      ...new Set(operatorsContracts.map((item) => item.operatorId)),
    ];

    // 3. Chiamo findOne per ogni operatorId, eseguendoli in parallelo con Promise.all
    return await Promise.all(
      operatorIds.map((id) => this.OperatorsService.findOne(id)),
    );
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
