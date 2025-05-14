// src/visite-extra/visite-extra.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VisiteExtra } from './visite-extra.entity';

@Injectable()
export class VisiteExtraService {
  constructor(
    @InjectRepository(VisiteExtra)
    private readonly visiteExtraRepository: Repository<VisiteExtra>,
  ) {}

  async findAll() {
    return this.visiteExtraRepository.find({ relations: ['operatore'] });
  }

  async findOne(id: number) {
    return this.visiteExtraRepository.findOne({
      where: { idVisita: id },
      relations: ['operatore'],
    });
  }

  async create(data: Partial<VisiteExtra>) {
    const visita = this.visiteExtraRepository.create(data);
    return this.visiteExtraRepository.save(visita);
  }

  async update(id: number, data: Partial<VisiteExtra>) {
    await this.visiteExtraRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.visiteExtraRepository.delete(id);
  }
}
