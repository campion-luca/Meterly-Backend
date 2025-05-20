import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ContractService } from './procurement.service';
import { Procurement } from './procurement.entity';
@Controller('procurements')
export class ContractController {
  constructor(private readonly contractService: ContractService) {}

  @Get()
  findAll() {
    return this.contractService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number): Promise<Procurement> {
    return this.contractService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<Procurement>): Promise<Procurement> {
    return this.contractService.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() data: Partial<Procurement>,
  ): Promise<Procurement> {
    return this.contractService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.contractService.delete(id);
  }
}
