import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { RolesService } from './roles.service';
import { Role } from './roles.entity';
import { Roles } from '../common/roles.decorator';

@Controller('roles')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'OPERATOR', 'VISITOR')
  @Get()
  findAll(): Promise<Role[]> {
    return this.rolesService.findAll();
  }

  @Roles('SUPERADMIN')
  @Get(':id')
  findOne(@Param('id') id: number): Promise<Role> {
    return this.rolesService.findOne(id);
  }

  @Roles('SUPERADMIN')
  @Post()
  create(@Body() data: Partial<Role>): Promise<Role> {
    return this.rolesService.create(data);
  }

  @Roles('SUPERADMIN')
  @Put(':id')
  update(@Param('id') id: number, @Body() data: Partial<Role>): Promise<Role> {
    return this.rolesService.update(id, data);
  }

  @Roles('SUPERADMIN')
  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.rolesService.delete(id);
  }
}
