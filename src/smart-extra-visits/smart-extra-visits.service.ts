import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SmartExtraVisits } from './smart-extra-visits.entity';
import { CreateSmartExtraVisitsDto } from './dto/create-smart-extra-visits.dto';
import type { DatabaseError } from 'pg-protocol';

@Injectable()
export class SmartExtraVisitsService {
  constructor(
    @InjectRepository(SmartExtraVisits)
    private readonly visitsRepo: Repository<SmartExtraVisits>,
  ) {}

  async create(dto: CreateSmartExtraVisitsDto): Promise<SmartExtraVisits> {
    const reading = dto.sync_timestamp ?? new Date();
    const sync = dto.sync_timestamp ?? new Date();

    const entity = this.visitsRepo.create({
      brand: dto.brand,
      serial_number: dto.serial_number,
      payload: dto.payload,
      reading_timestamp: reading,
      sync_timestamp: sync,
    });

    try {
      return await this.visitsRepo.save(entity);
    } catch (err: unknown) {
      const dbErr = err as DatabaseError;
      if (dbErr.code === '23505') {
        throw new ConflictException(
          'Combinazione brand/serial_number già esistente',
        );
      }
      throw err;
    }
  }
}
