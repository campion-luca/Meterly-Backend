import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ContractService } from './contracts.service';
import { Contract } from './contracts.entity';
@Controller('contracts')
export class ContractController {
  constructor(private readonly contractService: ContractService) {}

  @Get()
  findAll(): Promise<Contract[]> {
    return this.contractService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Contract> {
    return this.contractService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Contract>): Promise<Contract> {
    return this.contractService.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<Contract>,
  ): Promise<Contract> {
    return this.contractService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.contractService.delete(id);
  }
}
