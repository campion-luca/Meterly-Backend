import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  Put,
} from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './user.entity';
import { CreateOperatorDto } from './dto/create-operator.dto';
import { UserResponseDto } from './dto/response-operator.dto';

@Controller('operators')
export class UserController {
  constructor(private readonly operatorsService: UserService) {}

  @Get()
  findAll(): Promise<User[]> {
    return this.operatorsService.findAll({
      relations: ['masterData', 'role'],
    });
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

  @Post()
  async create(@Body() createOperatorDto: CreateOperatorDto) {
    return this.operatorsService.create(createOperatorDto);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() updateData: Partial<User>,
  ): Promise<User> {
    return this.operatorsService.update(id, updateData);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.operatorsService.delete(id);
  }
}
