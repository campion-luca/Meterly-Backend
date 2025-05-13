import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Operator } from './operators.entity';

@Injectable()
export class OperatorsService {
  constructor(
    @InjectRepository(Operator)
    private usersRepository: Repository<Operator>,
  ) {}
  async findByUsernameWithRole(username: string): Promise<Operator | null> {
    return this.usersRepository.findOne({
      where: { username },
      relations: ['role'],
    });
  }

  async findAll(): Promise<Operator[]> {
    return this.usersRepository.find({ relations: ['role'] });
  }

  async findOne(id: string): Promise<Operator> {
    const operator = await this.usersRepository.findOne({
      where: { operator_id: id },
      relations: ['role'],
    });
    if (!operator)
      throw new NotFoundException(`Operator with ID ${id} not found`);
    return operator;
  }

  async create(operatorData: Partial<Operator>): Promise<Operator> {
    const operator = this.usersRepository.create(operatorData);
    return this.usersRepository.save(operator);
  }

  async update(id: string, updateData: Partial<Operator>): Promise<Operator> {
    const operator = await this.findOne(id);
    Object.assign(operator, updateData);
    return this.usersRepository.save(operator);
  }

  async delete(id: string): Promise<void> {
    const result = await this.usersRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Operator with ID ${id} not found`);
  }

  async findByUsername(username: string): Promise<Operator | null> {
    return this.usersRepository.findOne({
      where: { username },
    });
  }
}
