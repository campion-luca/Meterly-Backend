import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete, UseGuards,
} from '@nestjs/common';
import { LoadAssignmentService } from './load-assignment.service';
import { LoadAssignment } from './load-assignment.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('load-assignments')
export class LoadAssignmentController {
  constructor(private readonly service: LoadAssignmentService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(): Promise<LoadAssignment[]> {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<LoadAssignment> {
    return this.service.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() data: Partial<LoadAssignment>): Promise<LoadAssignment> {
    return this.service.create(data);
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
