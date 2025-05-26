import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Param,
  Body,
} from '@nestjs/common';
import { UserProcurementService } from './user-procurement.service';
import { UserService } from '../users/user.service';
import { CreateUserProcurementDto } from './dto/create-user-procurement.dto';
import { UserProcurement } from './user-procurement.entity';

@Controller('operators-procurements')
export class UserProcurementController {
  constructor(
    private readonly service: UserProcurementService,
    private readonly OperatorsService: UserService,
  ) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('by-operator/:operatorId')
  findByOperator(@Param('operatorId') operatorId: number) {
    return this.service.findByOperator(operatorId);
  }

  @Get('by-contract/:contractId')
  async findByContract(@Param('contractId') contractId: number) {
    // 1. Prendo la lista degli operatori associati al contratto
    const operatorsContracts = await this.service.findByContract(contractId);

    // 2. Estraggo gli operatorId unici (opzionale, per evitare duplicati)
    const operatorIds = [
      ...new Set(operatorsContracts.map((item) => item.user_procurement_id)),
    ];

    // 3. Chiamo findOne per ogni operatorId, eseguendoli in parallelo con Promise.all
    return await Promise.all(
      operatorIds.map((id) => this.OperatorsService.findOne(id)),
    );
  }

  @Post()
  async create(
    @Body() dto: CreateUserProcurementDto,
  ): Promise<UserProcurement> {
    return this.service.create(dto.operatorId, dto.procurementId);
  }

  @Delete()
  delete(
    @Query('operatorId') operatorId: number,
    @Query('contractId') contractId: number,
  ) {
    return this.service.delete(operatorId, contractId);
  }
}
