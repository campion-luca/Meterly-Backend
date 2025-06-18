import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete, UseGuards,
} from '@nestjs/common';
import { UserOperationLogService } from './user-operation-log.service';
import { CreateUserOperationLogDto } from './dto/create-user-operation-log.dto';
import { UpdateUserOperationLogDto } from './dto/update-user-operation-log.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('user-operation-logs')
export class UserOperationLogController {
  constructor(private readonly service: UserOperationLogService) {}

  @Post()
  create(@Body() dto: CreateUserOperationLogDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateUserOperationLogDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
