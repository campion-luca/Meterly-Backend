import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Load } from './loads.entity';

@Injectable()
export class LoadService {
  constructor(
    @InjectRepository(Load)
    private loadRepository: Repository<Load>,
  ) {}

  async findAll(procurementId: number): Promise<Load[]> {
    return this.loadRepository.find({ relations: ['work', 'assignments'] });
  }

  async findOne(id: number): Promise<Load> {
    const load = await this.loadRepository.findOne({
      where: { load_id: id },
      relations: ['work', 'assignments'],
    });
    if (!load) throw new NotFoundException(`Load with ID ${id} not found`);
    return load;
  }

  async findByWorkAndProcurement(
    workId: string,
    procurementId: number,
  ): Promise<Load[]> {
    return this.loadRepository
      .createQueryBuilder('load')
      .leftJoin('load.work', 'work')
      .leftJoin('work.procurement', 'procurement')
      .where('work.work_name = :workId', { workId })
      .andWhere('procurement.procurement_id = :procurementId', {
        procurementId,
      })
      .getMany();
  }

  async create(data: Partial<Load>): Promise<Load> {
    const load = this.loadRepository.create(data);
    return this.loadRepository.save(load);
  }

  async update(id: number, data: Partial<Load>): Promise<Load> {
    const load = await this.findOne(id);
    Object.assign(load, data);
    return this.loadRepository.save(load);
  }

  async delete(id: number): Promise<void> {
    const result = await this.loadRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Load with ID ${id} not found`);
  }
}
