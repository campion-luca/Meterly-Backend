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
import { EmploymentContractService } from './employment-contract.service';
import { CreateEmploymentContractDto } from './dto/create-employment-contract.dto';
import { UpdateEmploymentContractDto } from './dto/update-employment-contract.dto';
import { EmploymentContractResponseDto } from './dto/employment-contract-response.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('employment-contracts')
export class EmploymentContractController {
  constructor(private readonly contractService: EmploymentContractService) {}

  @Get()
  async findAll(): Promise<EmploymentContractResponseDto[]> {
    const contracts = await this.contractService.findAll();

    return contracts.map((contract) => ({
      employment_contract_id: contract.employment_contract_id,
      hire_date: contract.hire_date,
      termination_date: contract.termination_date,
      is_active: contract.is_active,
      user: {
        user_number: contract.user.user_number,
        masterData: contract.user.masterData
          ? {
              first_name: contract.user.masterData.first_name,
              last_name: contract.user.masterData.last_name,
            }
          : undefined,
      },
    }));
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.contractService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateEmploymentContractDto) {
    return this.contractService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateEmploymentContractDto) {
    return this.contractService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: number) {
    return this.contractService.delete(id);
  }
}
