import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Utility } from './utenze.entity';

@Injectable()
export class UtenzeService {
  constructor(
    @InjectRepository(Utility)
    private readonly utenzeRepository: Repository<Utility>,
  ) {}

  async findAll() {
    return this.utenzeRepository.find({
      relations: ['load', 'work', 'status'],
    });
  }

  async findOne(id: number) {
    return this.utenzeRepository.findOne({
      where: { utility_id: id },
      relations: ['load', 'work', 'status'],
    });
  }

  async create(data: Partial<Utility>) {
    const utenza = this.utenzeRepository.create(data);
    return this.utenzeRepository.save(utenza);
  }

  async update(id: number, data: Partial<Utility>) {
    await this.utenzeRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.utenzeRepository.delete(id);
  }
}
