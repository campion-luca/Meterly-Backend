import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contract } from './contracts.entity';

@Injectable()
export class ContractService {
  constructor(
    @InjectRepository(Contract)
    private contractRepository: Repository<Contract>,
  ) {}

  async findAll(): Promise<Contract[]> {
    return this.contractRepository.find({ relations: ['entity', 'works'] });
  }

  async findOne(id: string): Promise<Contract> {
    const contract = await this.contractRepository.findOne({
      where: { contract_id: id },
      relations: ['entity', 'works'],
    });
    if (!contract)
      throw new NotFoundException(`Contract with ID ${id} not found`);
    return contract;
  }

  async create(data: Partial<Contract>): Promise<Contract> {
    const contract = this.contractRepository.create(data);
    return this.contractRepository.save(contract);
  }

  async update(id: string, data: Partial<Contract>): Promise<Contract> {
    const contract = await this.findOne(id);
    Object.assign(contract, data);
    return this.contractRepository.save(contract);
  }

  async delete(id: string): Promise<void> {
    const result = await this.contractRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Contract with ID ${id} not found`);
  }
}
