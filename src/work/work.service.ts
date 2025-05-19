import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Work } from './work.entity';

@Injectable()
export class WorkService {
  constructor(
    @InjectRepository(Work)
    private workRepository: Repository<Work>,
  ) {}

  async findAll(procurementId: number): Promise<Work[]> {
    return this.workRepository.find({
      where: {
        procurement: {
          procurement_id: procurementId,
        },
      },
      relations: ['procurement', 'loads'],
    });
  }

  async findOne(id: number): Promise<Work> {
    const work = await this.workRepository.findOne({
      where: { work_id: id },
      relations: ['procurement', 'loads'],
    });
    if (!work) throw new NotFoundException(`Work with ID ${id} not found`);
    return work;
  }

  async create(data: Partial<Work>): Promise<Work> {
    const work = this.workRepository.create(data);
    return this.workRepository.save(work);
  }

  async update(id: number, data: Partial<Work>): Promise<Work> {
    const work = await this.findOne(id);
    Object.assign(work, data);
    return this.workRepository.save(work);
  }

  async delete(id: number): Promise<void> {
    const result = await this.workRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`Work with ID ${id} not found`);
  }
}
