import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { UserAccessLogService } from './users-access-log.service';
import { CreateUserAccessLogDto } from './dto/create-user-access.dto';
import { UpdateUserAccessLogDto } from './dto/update-user-access.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('user-access-logs')
export class UserAccessLogController {
  constructor(private readonly service: UserAccessLogService) {}

  @Post()
  create(@Body() dto: CreateUserAccessLogDto) {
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
  update(@Param('id') id: string, @Body() dto: UpdateUserAccessLogDto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
