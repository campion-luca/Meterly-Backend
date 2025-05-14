import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Utenza } from './utenze.entity';

@Injectable()
export class UtenzeService {
  constructor(
    @InjectRepository(Utenza)
    private readonly utenzeRepository: Repository<Utenza>,
  ) {}

  async findAll() {
    return this.utenzeRepository.find({
      relations: ['carico', 'entecommute', 'lavorazione', 'stato'],
    });
  }

  async findOne(id: number) {
    return this.utenzeRepository.findOne({
      where: { idUtenza: id },
      relations: ['carico', 'entecommute', 'lavorazione', 'stato'],
    });
  }

  async create(data: Partial<Utenza>) {
    const utenza = this.utenzeRepository.create(data);
    return this.utenzeRepository.save(utenza);
  }

  async update(id: number, data: Partial<Utenza>) {
    await this.utenzeRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.utenzeRepository.delete(id);
  }
}
