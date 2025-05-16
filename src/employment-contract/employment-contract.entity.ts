import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ schema: 'hr', name: 'employment_contracts' })
export class EmploymentContract {
  @PrimaryGeneratedColumn()
  employment_contract_id: number;

  @ManyToOne(() => User, (user) => user.contracts)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'date', nullable: true })
  hire_date: string;

  @Column({ type: 'date', nullable: true })
  termination_date: string;

  @Column({ default: true })
  is_active: boolean;
}
