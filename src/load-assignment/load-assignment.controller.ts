import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { LoadAssignmentService } from './load-assignment.service';
import { LoadAssignment } from './load-assignment.entity';
import { Roles } from '../common/roles.decorator';
import { CreateLoadAssignmentDto } from './dto/create-load-assignment.dto';
import { AuthenticatedRequest } from '../common/authenticated-request.interface';
import { UserService } from '../users/user.service';

@Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'OPERATOR')
@Controller('load-assignments')
export class LoadAssignmentController {
  constructor(
    private readonly service: LoadAssignmentService,
    private readonly userService: UserService,
  ) {}

  @Get()
  async getAssignmentSummary(@Req() req: AuthenticatedRequest) {
    const userId = req.user.user_id;

    const user = await this.userService.findOne(userId, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }

    const assignments = await this.service.findAllFiltered(
      userId,
      user.selectedProcurement.procurement_id,
    );

    return assignments.map((assignment) => {
      const load = assignment.load;
      const work = load.work;
      const utilities = load.utilities || [];

      const utilitiesWithStatusN = utilities.filter(
        (u) => u.status?.state_code === 'N',
      ).length;
      const utilitiesWithOtherStatus = utilities.filter(
        (u) => u.status?.state_code && u.status.state_code !== 'N',
      ).length;

      return {
        work_name: work.work_name,
        load_name: load.load_name,
        total_utilities: utilities.length,
        utilities_with_status_N: utilitiesWithStatusN,
        utilities_with_other_status: utilitiesWithOtherStatus,
        utilities,
      };
    });
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<LoadAssignment> {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateLoadAssignmentDto): Promise<LoadAssignment> {
    return this.service.create(dto);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() data: Partial<LoadAssignment>,
  ): Promise<LoadAssignment> {
    return this.service.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.service.remove(id);
  }
}
