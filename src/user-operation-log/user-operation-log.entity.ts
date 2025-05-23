import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ schema: 'security', name: 'user_operation_logs' })
export class UserOperationLog {
  @PrimaryGeneratedColumn({ name: 'operation_log_id' })
  operationLogId: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'operation_type', length: 50 })
  operationType: string;

  @Column({ name: 'operation_description', type: 'text', nullable: true })
  operationDescription?: string;

  @Column({ name: 'operation_date', type: 'timestamp', default: () => 'now()' })
  operationDate: Date;

  @Column({ name: 'target_table', length: 50, nullable: true })
  targetTable?: string;

  @Column({ name: 'target_record_id', nullable: true })
  targetRecordId?: number;
}
