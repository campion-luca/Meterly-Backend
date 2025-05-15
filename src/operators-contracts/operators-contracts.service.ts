import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OperatorsContracts } from './operators-contracts.entity';

@Injectable()
export class OperatorsContractsService {
  constructor(
    @InjectRepository(OperatorsContracts)
    private readonly OperatorsContractsRepository: Repository<OperatorsContracts>,
  ) {}

  async findAll(): Promise<OperatorsContracts[]> {
    return this.OperatorsContractsRepository.find({
        relations: ['load', 'operator'],
    });
  }

  async findOne(id: number): Promise<OperatorsContracts> {
    const assignment = await this.OperatorsContractsRepository.findOne({
      where: { operator_id: id },
      relations: ['load', 'operator'],
    });
    if (!assignment) {
      throw new NotFoundException(`OperatorsContracts ${id} not found`);
    }
    return assignment;
  }

  async create(data: Partial<OperatorsContracts>): Promise<OperatorsContracts> {
    const newAssignment = this.OperatorsContractsRepository.create(data);
    return this.OperatorsContractsRepository.save(newAssignment);
  }

  async update(
    id: number,
    data: Partial<OperatorsContracts>,
  ): Promise<OperatorsContracts> {
    await this.OperatorsContractsRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.OperatorsContractsRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`OperatorsContracts ${id} not found`);
    }
  }
}