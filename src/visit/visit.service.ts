// src/visite/visit.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Visit } from './visit.entity';

@Injectable()
export class VisitService {
  constructor(
    @InjectRepository(Visit)
    private readonly visitaRepository: Repository<Visit>,
  ) {}

  async findAll() {
    return this.visitaRepository.find({
      relations: ['operatore', 'utenza', 'caricovisit'],
    });
  }

  async findOne(id: number) {
    return this.visitaRepository.findOne({
      where: { visit_id: id },
      relations: ['operatore', 'utenza', 'caricovisit'],
    });
  }

  async create(data: Partial<Visit>) {
    const visita = this.visitaRepository.create(data);
    return this.visitaRepository.save(visita);
  }

  async update(id: number, data: Partial<Visit>) {
    await this.visitaRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.visitaRepository.delete(id);
  }
}
