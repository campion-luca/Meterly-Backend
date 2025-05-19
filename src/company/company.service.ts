import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Company } from './company.entity';

@Injectable()
export class CompanyService {
  constructor(
    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
  ) {}

  async findAll(): Promise<Company[]> {
    return this.companyRepository.find({ relations: ['authorities'] });
  }

  async findOne(code: number): Promise<Company> {
    const company = await this.companyRepository.findOne({
      where: { company_id: code },
      relations: ['entities'],
    });
    if (!company)
      throw new NotFoundException(`Company with code ${code} not found`);
    return company;
  }

  async create(data: Partial<Company>): Promise<Company> {
    const company = this.companyRepository.create(data);
    return this.companyRepository.save(company);
  }

  async update(code: number, data: Partial<Company>): Promise<Company> {
    const company = await this.findOne(code);
    Object.assign(company, data);
    return this.companyRepository.save(company);
  }

  async delete(code: string): Promise<void> {
    const result = await this.companyRepository.delete(code);
    if (result.affected === 0)
      throw new NotFoundException(`Company with code ${code} not found`);
  }
}
