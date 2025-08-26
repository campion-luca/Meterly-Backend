import { Injectable } from '@nestjs/common';
import { AlarmsEntity } from './alarms.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class AlarmService {
  constructor(
    @InjectRepository(AlarmsEntity)
    private alarmRepository: Repository<AlarmsEntity>,
  ) {}
  /*async findAlarmByPositionAndBrand(): Promise<AlarmsEntity> {
    const alarm = await this.alarmRepository.findOne({
      where: { company_id: code },
    });
    if (!alarm)
      throw new NotFoundException(`Company with code ${code} not found`);
    return alarm;
  }
  */
}
