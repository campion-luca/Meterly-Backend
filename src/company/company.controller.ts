import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { CompanyService } from './company.service';
import { Company } from './company.entity';

@Controller('companies')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @Get()
  findAll(): Promise<Company[]> {
    return this.companyService.findAll();
  }

  @Get(':code')
  findOne(@Param('code') code: string): Promise<Company> {
    return this.companyService.findOne(code);
  }

  @Post()
  create(@Body() data: Partial<Company>): Promise<Company> {
    return this.companyService.create(data);
  }

  @Put(':code')
  update(
    @Param('code') code: string,
    @Body() data: Partial<Company>,
  ): Promise<Company> {
    return this.companyService.update(code, data);
  }

  @Delete(':code')
  delete(@Param('code') code: string): Promise<void> {
    return this.companyService.delete(code);
  }
}
