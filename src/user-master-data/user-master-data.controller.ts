import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  UseGuards,
} from '@nestjs/common';
import { UserMasterDataService } from './user-master-data.service';
import { CreateUserMasterDataDto } from './dto/create-user-master-data.dto';
import { UpdateUserMasterDataDto } from './dto/update-user-master-data.dto';
import { UserMasterData } from './user-master-data.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('user-master-data')
export class UserMasterDataController {
  constructor(private readonly service: UserMasterDataService) {}

  @Get()
  findAll(): Promise<UserMasterData[]> {
    return this.service.findAll();
  }

  @Get(':user_id')
  findOne(@Param('user_id') user_id: number): Promise<UserMasterData> {
    return this.service.findOne(user_id);
  }

  @Post()
  create(@Body() dto: CreateUserMasterDataDto): Promise<UserMasterData> {
    return this.service.create(dto);
  }

  @Put(':user_id')
  update(
    @Param('user_id') user_id: number,
    @Body() dto: UpdateUserMasterDataDto,
  ): Promise<UserMasterData> {
    return this.service.update(user_id, dto);
  }

  @Delete(':user_id')
  delete(@Param('user_id') user_id: number): Promise<void> {
    return this.service.delete(user_id);
  }
}
