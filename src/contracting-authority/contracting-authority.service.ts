import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContractingAuthority } from './contracting-authority.entity';

@Injectable()
export class ContractingAuthorityService {
  constructor(
    @InjectRepository(ContractingAuthority)
    private contractingAuthorityRepository: Repository<ContractingAuthority>,
  ) {}

  async findAll(): Promise<ContractingAuthority[]> {
    return this.contractingAuthorityRepository.find({
      relations: ['company', 'procurements'],
    });
  }

  async findOne(id: number): Promise<ContractingAuthority> {
    const contractingAuthority =
      await this.contractingAuthorityRepository.findOne({
        where: { contracting_authority_id: id },
        relations: ['company', 'procurements'],
      });
    if (!contractingAuthority)
      throw new NotFoundException(
        `Contracting Authority with ID ${id} not found`,
      );
    return contractingAuthority;
  }

  async create(
    data: Partial<ContractingAuthority>,
  ): Promise<ContractingAuthority> {
    const contractingAuthority =
      this.contractingAuthorityRepository.create(data);
    return this.contractingAuthorityRepository.save(contractingAuthority);
  }

  async update(
    id: number,
    data: Partial<ContractingAuthority>,
  ): Promise<ContractingAuthority> {
    const contractingAuthority = await this.findOne(id);
    Object.assign(contractingAuthority, data);
    return this.contractingAuthorityRepository.save(contractingAuthority);
  }

  async delete(id: number): Promise<void> {
    const result = await this.contractingAuthorityRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(
        `Contracting Authority with ID ${id} not found`,
      );
  }
}
