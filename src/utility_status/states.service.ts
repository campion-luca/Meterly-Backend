import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { State } from './states.entity';

@Injectable()
export class StatesService {
  constructor(
    @InjectRepository(State)
    private readonly statesRepository: Repository<State>,
  ) {}

  async findAll() {
    return this.statesRepository.find();
  }

  async findOne(code: string) {
    return this.statesRepository.findOne({ where: { state_code: code } });
  }

  async create(data: Partial<State>) {
    const state = this.statesRepository.create(data);
    return this.statesRepository.save(state);
  }

  async update(code: string, data: Partial<State>) {
    await this.statesRepository.update({ state_code: code }, data);
    return this.findOne(code);
  }

  async remove(code: string) {
    return this.statesRepository.delete({ state_code: code });
  }
}
