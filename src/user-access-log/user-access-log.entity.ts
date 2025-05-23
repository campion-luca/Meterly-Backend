import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ schema: 'security', name: 'user_access_logs' })
export class UserAccessLog {
  @PrimaryGeneratedColumn({ name: 'access_log_id' })
  accessLogId: number;

  @ManyToOne(() => User, (user) => user.accessLogs)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'access_date', type: 'timestamp', default: () => 'now()' })
  accessDate: Date;
}
