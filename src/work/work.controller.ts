import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Req,
  UnauthorizedException,
} from '@nestjs/common';
import { WorkService } from './work.service';
import { Work } from './work.entity';
import { UserService } from '../users/user.service';
import { Roles } from '../common/roles.decorator';
import { AuthenticatedRequest } from '../common/authenticated-request.interface';
import { UserOperationLogService } from '../user-operation-log/user-operation-log.service';
import { WorkWithCountsDto } from './dto/work-with-counts.dto';

@Controller('works')
export class WorkController {
  constructor(
    private readonly workService: WorkService,
    private readonly userService: UserService,
    private readonly operationLogService: UserOperationLogService,
  ) {}

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'VISITOR')
  @Get()
  async findAll(
    @Req() req: AuthenticatedRequest,
  ): Promise<WorkWithCountsDto[]> {
    const user = await this.userService.findOne(req.user.user_id, {
      relations: ['selectedProcurement'],
    });

    if (!user?.selectedProcurement) {
      throw new UnauthorizedException('Nessun procurement selezionato');
    }

    return this.workService.findAll(user.selectedProcurement.procurement_id);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'VISITOR')
  @Get(':id')
  findOne(@Param('id') id: string): Promise<Work> {
    return this.workService.findOne(id);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Post()
  create(@Body() data: Partial<Work>): Promise<Work> {
    return this.workService.create(data);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Work>): Promise<Work> {
    return this.workService.update(id, data);
  }

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
  @Delete(':id')
  async delete(
    @Param('id') id: number,
    @Req() req: AuthenticatedRequest,
  ): Promise<void> {
    await this.workService.delete(id);

    await this.operationLogService.logOperation({
      userId: req.user.user_id,
      operationType: 'DELETE',
      operationDescription: `Deleted work with ID ${id}`,
      targetTable: 'works',
      targetRecordId: id,
    });
  }
}
