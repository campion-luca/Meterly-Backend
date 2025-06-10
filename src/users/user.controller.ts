import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Put,
  UseGuards,
  UnauthorizedException,
  Req,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { CreateOperatorDto } from './dto/create-operator.dto';
import { UserResponseDto } from './dto/response-operator.dto';
import { SetProcurementDto } from './dto/set-procurement.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('operators')
export class UserController {
  constructor(private readonly operatorsService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAll(@Req() req: Request & { user: User }): Promise<User[]> {
    const userId = req.user.user_id;

    const user = await this.operatorsService.findOne(userId, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }

    const procurementId = user.selectedProcurement.procurement_id;

    return this.operatorsService.findAllByProcurement(procurementId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('/only-user')
  findOnlyUser(): Promise<UserResponseDto[]> {
    return this.operatorsService.findOnlyUser({
      relations: ['masterData'],
    });
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id') id: number): Promise<User> {
    return this.operatorsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Body() createOperatorDto: CreateOperatorDto) {
    return this.operatorsService.create(createOperatorDto);
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() updateData: Partial<User>,
  ): Promise<User> {
    return this.operatorsService.update(id, updateData);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.operatorsService.delete(id);
  }

  @Post('/set-procurement')
  @UseGuards(JwtAuthGuard)
  async setProcurement(
    @Body() body: SetProcurementDto,
    @Req() req: Request & { user: User },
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
