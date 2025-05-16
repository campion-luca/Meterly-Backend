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
  @PrimaryGeneratedColumn()
  access_log_id: number;

  @ManyToOne(() => User, (user) => user.accessLogs)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'timestamp', default: () => 'now()' })
  access_date: Date;

  @Column({ length: 100 })
  action: string;
}
