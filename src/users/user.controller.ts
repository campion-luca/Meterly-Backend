import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Put,
  UnauthorizedException,
  ForbiddenException,
  Req,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { CreateOperatorDto } from './dto/create-operator.dto';
import { UserResponseDto } from './dto/response-operator.dto';
import { SetProcurementDto } from './dto/set-procurement.dto';
import { AuthenticatedRequest } from '../common/authenticated-request.interface';
import { Roles } from '../common/roles.decorator';

@Controller('operators')
export class UserController {
  constructor(private readonly operatorsService: UserService) {}

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Get()
  async findAll(@Req() req: AuthenticatedRequest): Promise<User[]> {
    console.log('user in request:', req.user);
    const user = req.user;

    const role = req.user.role;
    const isAdmin = role === 'ADMIN' || role === 'SUPERADMIN';
    const isSupervisor = role === 'SUPERVISOR';
    console.log(isSupervisor);
    if (isAdmin) {
      // Admin o Superadmin vede tutti
      return this.operatorsService.findAll({
        relations: ['masterData', 'role'],
      });
    }

    if (isSupervisor) {
      // Supervisor: trova operatori con stessa commessa (selectedProcurement)
      const currentUser = await this.operatorsService.findOne(user.user_id, {
        relations: ['selectedProcurement'],
      });

      if (!currentUser?.selectedProcurement) {
        throw new UnauthorizedException('Nessun procurement selezionato');
      }

      return this.operatorsService.findByProcurementId(
        currentUser.selectedProcurement.procurement_id,
      );
    }

    // Tutti gli altri
    throw new ForbiddenException(
      'Non hai i permessi per visualizzare gli operatori',
    );
  }

  @Get('/only-user')
  findOnlyUser(): Promise<UserResponseDto[]> {
    return this.operatorsService.findOnlyUser({
      relations: ['masterData'],
    });
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<User> {
    return this.operatorsService.findOne(id);
  }

  @Roles('SUPERADMIN', 'ADMIN')
  @Post()
  async create(@Body() createOperatorDto: CreateOperatorDto) {
    return this.operatorsService.create(createOperatorDto);
  }

  @Roles('SUPERADMIN', 'ADMIN')
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() updateData: Partial<User>,
  ): Promise<User> {
    return this.operatorsService.update(id, updateData);
  }

  @Roles('SUPERADMIN', 'ADMIN')
  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.operatorsService.delete(id);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Post('/set-procurement')
  async setProcurement(
    @Body() body: SetProcurementDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const userId = req.user.user_id;
    const { procurementId } = body;

    const canAccess = await this.operatorsService.userHasProcurementAccess(
      userId,
      procurementId,
    );

    if (!canAccess) {
      throw new UnauthorizedException('Non puoi accedere a questo procurement');
    }

    await this.operatorsService.setUserSelectedProcurement(
      userId,
      procurementId,
    );
    return { message: 'Procurement selezionato' };
  }
}
