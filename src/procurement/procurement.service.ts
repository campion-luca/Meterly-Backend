import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Procurement } from './procurement.entity';

@Injectable()
export class ContractService {
  constructor(
    @InjectRepository(Procurement)
    private contractRepository: Repository<Procurement>,
  ) {}

  async findAll(): Promise<Procurement[]> {
    return this.contractRepository.find({
      relations: ['contractingAuthority', 'works'],
    });
  }

  async findOne(id: number): Promise<Procurement> {
    const contract = await this.contractRepository.findOne({
      where: { procurement_id: id },
      relations: ['contractingAuthority', 'works'],
    });
    if (!contract)
      throw new NotFoundException(`Contract with ID ${id} not found`);
    return contract;
  }

  async create(data: Partial<Procurement>): Promise<Procurement> {
    const contract = this.contractRepository.create(data);
    return this.contractRepository.save(contract);
  }

  async update(id: number, data: Partial<Procurement>): Promise<Procurement> {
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
