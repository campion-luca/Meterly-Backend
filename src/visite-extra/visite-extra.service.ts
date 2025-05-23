import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExtraVisit } from './visite-extra.entity';

@Injectable()
export class VisiteExtraService {
  constructor(
    @InjectRepository(ExtraVisit)
    private readonly visiteExtraRepository: Repository<ExtraVisit>,
  ) {}

  async findAll() {
    return this.visiteExtraRepository.find({ relations: ['operatore'] });
  }

  async findOne(id: number) {
    return this.visiteExtraRepository.findOne({
      where: { visitId: id },
      relations: ['operatore'],
    });
  }

  async create(data: Partial<ExtraVisit>) {
    const visita = this.visiteExtraRepository.create(data);
    return this.visiteExtraRepository.save(visita);
  }

  async update(id: number, data: Partial<ExtraVisit>) {
    await this.visiteExtraRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number) {
    return this.visiteExtraRepository.delete(id);
  }
}
