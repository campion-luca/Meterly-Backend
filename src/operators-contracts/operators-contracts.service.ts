import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OperatorsContracts } from './operators-contracts.entity';

@Injectable()
export class OperatorsContractsService {
  constructor(
    @InjectRepository(OperatorsContracts)
    private readonly operatorsContractsRepository: Repository<OperatorsContracts>,
  ) {}

  async findAll(): Promise<OperatorsContracts[]> {
    return this.operatorsContractsRepository.find();
  }

  async create(
    operatorId: string,
    contractId: string,
  ): Promise<OperatorsContracts> {
    const newRelation = this.operatorsContractsRepository.create({
      operatorId,
      contractId,
    });
    return this.operatorsContractsRepository.save(newRelation);
  }

  async delete(operatorId: string, contractId: string): Promise<void> {
    await this.operatorsContractsRepository.delete({ operatorId, contractId });
  }

  async findByOperator(operatorId: string): Promise<OperatorsContracts[]> {
    return this.operatorsContractsRepository.find({
      where: { operatorId },
    });
  }

  async findByContract(contractId: string): Promise<OperatorsContracts[]> {
    return this.operatorsContractsRepository.find({
      where: { contractId },
    });
  }
}
