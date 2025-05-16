import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ContractingAuthorityService } from './contracting-authority.service';
import { ContractingAuthority } from './contracting-authority.entity';

@Controller('entities')
export class EntityConfigController {
  constructor(
    private readonly entityConfigService: ContractingAuthorityService,
  ) {}

  @Get()
  findAll(): Promise<ContractingAuthority[]> {
    return this.entityConfigService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<ContractingAuthority> {
    return this.entityConfigService.findOne(id);
  }

  @Post()
  create(
    @Body() data: Partial<ContractingAuthority>,
  ): Promise<ContractingAuthority> {
    return this.entityConfigService.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() data: Partial<ContractingAuthority>,
  ): Promise<ContractingAuthority> {
    return this.entityConfigService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.entityConfigService.delete(id);
  }
}
