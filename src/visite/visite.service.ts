// src/visite/visite.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Visita } from './visite.entity';

@Injectable()
export class VisiteService {
  constructor(
    @InjectRepository(Visita)
    private readonly visitaRepository: Repository<Visita>,
  ) {}

  async findAll() {
    return this.visitaRepository.find({
      relations: ['operatore', 'utenza', 'caricovisit'],
    });
  }

  async findOne(id: number) {
    return this.visitaRepository.findOne({
      where: { idVisita: id },
      relations: ['operatore', 'utenza', 'caricovisit'],
    });
  }

  async create(data: Partial<Visita>) {
    const visita = this.visitaRepository.create(data);
    return this.visitaRepository.save(visita);
  }

  async update(id: number, data: Partial<Visita>) {
    await this.visitaRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.visitaRepository.delete(id);
  }
}
