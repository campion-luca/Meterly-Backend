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

  async findAll(
    workName: string,
    procurementId: number,
    utilityId: number,
  ): Promise<Visit[]> {
    return this.visitaRepository
      .createQueryBuilder('visit')
      .leftJoinAndSelect('visit.utility', 'utility')
      .leftJoinAndSelect('utility.work', 'work')
      .leftJoinAndSelect('work.procurement', 'procurement')
      .where('work.work_name = :workName', { workName })
      .andWhere('procurement.procurement_id = :procurementId', {
        procurementId,
      })
      .andWhere('utility.utility_id = :utilityId', { utilityId })
      .getMany();
  }

  async findOne(id: number) {
    return this.visitaRepository.findOne({
      where: { visit_id: id },
      relations: ['operator', 'utility', 'load'],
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
