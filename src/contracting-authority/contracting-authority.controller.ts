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
import { ContractingAuthorityService } from './contracting-authority.service';
import { ContractingAuthority } from './contracting-authority.entity';
import { ResponseContractingAuthorityDto } from './dto/response-contracting-authority.dto';
import { UpdateContractingAuthorityDto } from './dto/update-contracting-authority.dto';
import { CreateContractingAuthorityDto } from './dto/create-contracting-authority.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
@UseGuards(JwtAuthGuard)
@Controller('entities')
export class EntityConfigController {
  constructor(
    private readonly entityConfigService: ContractingAuthorityService,
  ) {}

  @Get()
  async findAll(): Promise<ResponseContractingAuthorityDto[]> {
    const authorities = await this.entityConfigService.findAll();
    return authorities.map((authority) => ({
      contracting_authority_id: authority.contracting_authority_id,
      contracting_authority_name: authority.contracting_authority_name,
      email: authority.email,
      phone: authority.phone,
      company_name: authority.company.company_name,
    }));
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<ContractingAuthority> {
    return this.entityConfigService.findOne(id);
  }

  @Post()
  create(
    @Body() data: CreateContractingAuthorityDto,
  ): Promise<ContractingAuthority> {
    return this.entityConfigService.create(data);
  }
  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateContractingAuthorityDto) {
    return this.entityConfigService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<void> {
    return this.entityConfigService.delete(id);
  }
}
