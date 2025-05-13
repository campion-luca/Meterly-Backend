import { Injectable } from '@nestjs/common';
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

  async findByUsername(username: string): Promise<Operator | null> {
    return this.usersRepository.findOne({
      where: { username },
    });
  }
}
