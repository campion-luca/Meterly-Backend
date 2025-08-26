import { Entity, PrimaryColumn, ManyToOne, JoinColumn, Index } from 'typeorm';
import { SmartVisits } from '../smart-visits/smart-visits.entity';
import { AlarmsEntity } from './alarms.entity';

@Index('visit_alarms_idvisita_idx', ['visitId'])
@Index('visit_alarms_id_alarm_idx', ['alarmId'])
@Entity({ schema: 'operations', name: 'visit_alarms' })
export class VisitAlarms {
  @PrimaryColumn({ name: 'idvisita', type: 'integer' })
  visitId: number;

  @PrimaryColumn({ name: 'id_alarm', type: 'integer' })
  alarmId: number;

  @ManyToOne(() => SmartVisits, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'idvisita', referencedColumnName: 'id' })
  visit: SmartVisits;

  @ManyToOne(() => AlarmsEntity, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'id_alarm', referencedColumnName: 'id' })
  alarm: AlarmsEntity;
}
