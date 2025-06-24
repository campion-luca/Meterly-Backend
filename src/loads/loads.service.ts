import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Load } from './loads.entity';
import { LoadWithCountsDto } from './dto/load-with-counts.dto';
import { Utility } from '../utilities/utenze.entity';
import { State } from '../utility_status/states.entity';

@Injectable()
export class LoadService {
  constructor(
    @InjectRepository(Load)
    private loadRepository: Repository<Load>,

    @InjectRepository(State)
    private stateRepository: Repository<State>,

    @InjectRepository(Utility)
    private utilityRepository: Repository<Utility>,
  ) {}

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
  ): Promise<LoadWithCountsDto[]> {
    const loads = await this.loadRepository.find({
      where: {
        work: {
          work_name: workId,
          procurement: {
            procurement_id: procurementId,
          },
        },
      },
      order: { load_date: 'ASC' },
    });

    if (!loads.length) return [];

    const loadIds = loads.map((l) => l.load_id);

    const rawCounts = await this.utilityRepository
      .createQueryBuilder('utility') // questo è l'alias
      .select('utility.load_id', 'load_id')
      .addSelect('status.state_code', 'state_code')
      .addSelect('COUNT(*)', 'count')
      .leftJoin('utility.status', 'status') // usa alias 'utility'
      .where('utility.load_id IN (:...loadIds)', { loadIds })
      .groupBy('utility.load_id')
      .addGroupBy('status.state_code')
      .getRawMany<{ load_id: number; state_code: string; count: string }>();

    const states = await this.stateRepository.find();

    const countsByLoad: Record<number, Record<string, number>> = {};
    for (const row of rawCounts) {
      const load = row.load_id;
      const state = row.state_code || 'UNKNOWN';
      const count = parseInt(row.count, 10);

      if (!countsByLoad[load]) {
        countsByLoad[load] = {};
      }
      countsByLoad[load][state] = count;
    }

    return loads.map((load) => {
      const counts = countsByLoad[load.load_id] || {};

      const normalizedCounts: Record<string, number> = {};
      for (const state of states) {
        normalizedCounts[state.state_code] = counts[state.state_code] ?? 0;
      }

      const total = Object.values(normalizedCounts).reduce(
        (sum, val) => sum + val,
        0,
      );

      return {
        ...load,
        counts: normalizedCounts,
        total,
      };
    });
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
