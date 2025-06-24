import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Work } from './work.entity';
import { WorkWithCountsDto } from './dto/work-with-counts.dto';
import { Utility } from '../utilities/utenze.entity';
import { State } from '../utility_status/states.entity';

@Injectable()
export class WorkService {
  constructor(
    @InjectRepository(Work)
    private workRepository: Repository<Work>,

    @InjectRepository(Utility)
    private readonly utilityRepository: Repository<Utility>,

    @InjectRepository(State)
    private readonly stateRepository: Repository<State>,
  ) {}

  async findAll(procurementId: number): Promise<WorkWithCountsDto[]> {
    const works = await this.workRepository.find({
      where: {
        procurement: { procurement_id: procurementId },
      },
      order: { start_date: 'ASC' },
    });

    if (!works.length) return [];

    const workNames = works.map((w) => w.work_name);

    const rawCounts = await this.utilityRepository
      .createQueryBuilder('utility')
      .select('utility.work_id', 'work_id')
      .addSelect('status.state_code', 'state_code')
      .addSelect('COUNT(*)', 'count')
      .leftJoin('utility.status', 'status')
      .where('utility.work_id IN (:...workNames)', { workNames })
      .groupBy('utility.work_id')
      .addGroupBy('status.state_code')
      .getRawMany<{ work_id: string; state_code: string; count: string }>();

    const states = await this.stateRepository.find(); // tutte le info degli stati

    const countsByWork: Record<string, Record<string, number>> = {};
    for (const row of rawCounts) {
      const work = row.work_id;
      const state = row.state_code || 'UNKNOWN';
      const count = parseInt(row.count, 10);

      if (!countsByWork[work]) {
        countsByWork[work] = {};
      }
      countsByWork[work][state] = count;
    }

    return works.map((work) => {
      const counts = countsByWork[work.work_name] || {};

      // Inizializza tutti gli stati a 0
      const normalizedCounts: Record<string, number> = {};
      for (const state of states) {
        normalizedCounts[state.state_code] = counts[state.state_code] ?? 0;
      }

      const total = Object.values(normalizedCounts).reduce(
        (sum, val) => sum + val,
        0,
      );

      return {
        ...work,
        counts: normalizedCounts,
        total,
      };
    });
  }

  async findOne(id: string): Promise<Work> {
    const work = await this.workRepository.findOne({
      where: { work_name: id },
      relations: ['procurement', 'loads'],
    });
    if (!work) throw new NotFoundException(`Work with ID ${id} not found`);
    return work;
  }

  async create(data: Partial<Work>): Promise<Work> {
    const work = this.workRepository.create(data);
    return this.workRepository.save(work);
  }

  async update(id: string, data: Partial<Work>): Promise<Work> {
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
