import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
} from '@nestjs/common';
import { LoadAssignmentService } from './load-assignment.service';
import { LoadAssignment } from './load-assignment.entity';
import { Roles } from '../common/roles.decorator';
import { CreateLoadAssignmentDto } from './dto/create-load-assignment.dto';

@Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR')
@Controller('load-assignments')
export class LoadAssignmentController {
  constructor(private readonly service: LoadAssignmentService) {}

  @Get()
  findAll(): Promise<LoadAssignment[]> {
    return this.service.findAll();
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
