import {
  Controller,
  Get,
  Post,
  Delete,
  Query,
  Param,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { UserProcurementService } from './user-procurement.service';
import { UserService } from '../users/user.service';
import { CreateUserProcurementDto } from './dto/create-user-procurement.dto';
import { UserProcurement } from './user-procurement.entity';
import { ResponseUserProcurementDto } from './dto/response-user-procurement.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { AuthenticatedRequest } from '../common/authenticated-request.interface';

@UseGuards(JwtAuthGuard)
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
  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Get('by-operator')
  async findByOperator(
    @Req() req: AuthenticatedRequest,
  ): Promise<UserProcurement[]> {
    const userId = req.user.user_id;
    return this.service.findByOperator(userId);
  }

  @Get('by-procurement/:procurementId')
  async findByContract(
    @Param('procurementId') procurementID: number,
  ): Promise<ResponseUserProcurementDto[]> {
    const operatorsContracts = await this.service.findByContract(procurementID);

    const operatorIds = [
      ...new Set(operatorsContracts.map((item) => item.user.user_id)),
    ];

    const users = await Promise.all(
      operatorIds.map((id) =>
        this.OperatorsService.findOne(id, { relations: ['masterData'] }),
      ),
    );

    // Mappa ogni user nel DTO
    return users.map((user) => {
      const dto = new ResponseUserProcurementDto();
      dto.name = user.masterData?.first_name || '';
      dto.surname = user.masterData?.last_name || '';
      dto.matricola = user.user_number || '';
      return dto;
    });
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
