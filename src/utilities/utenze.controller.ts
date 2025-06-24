import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { UtenzeService } from './utenze.service';
import { UserService } from '../users/user.service';
import { Roles } from '../common/roles.decorator';
import { AuthenticatedRequest } from '../common/authenticated-request.interface';
import { UtilityPublicDto } from './dto/response-utilities.dto';
import { toUtilityPublicDto } from './dto/toUtilityPublicDto.dto';

@Controller('utenze')
export class UtenzeController {
  constructor(
    private readonly utenzeService: UtenzeService,
    private readonly userService: UserService,
  ) {}

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Get()
  async findAll(
    @Req() req: AuthenticatedRequest,
    @Query('work_name') workId: string,
  ): Promise<UtilityPublicDto[]> {
    const userId = req.user.user_id;

    const user = await this.userService.findOne(userId, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }
    const utenze = await this.utenzeService.findAll(
      workId,
      Number(user.selectedProcurement.procurement_id),
    );

    return utenze.map(toUtilityPublicDto);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.utenzeService.findOne(id);
  }

  @Roles('SUPERADMIN', 'ADMIN')
  @Post()
  create(@Body() body: any) {
    return this.utenzeService.create(body);
  }

  @Roles('SUPERADMIN', 'ADMIN')
  @Put(':id')
  update(@Param('id') id: number, @Body() body: any) {
    return this.utenzeService.update(id, body);
  }

  @Roles('SUPERADMIN', 'ADMIN')
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.utenzeService.remove(id);
  }
}
