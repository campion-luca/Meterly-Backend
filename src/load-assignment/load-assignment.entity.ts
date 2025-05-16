import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { Load } from '../loads/loads.entity';
import { User } from '../users/user.entity';

@Entity({ schema: 'operations', name: 'load_assignments' })
@Unique(['load', 'user'])
export class LoadAssignment {
  @PrimaryGeneratedColumn()
  assignment_id: number;

  @ManyToOne(() => Load, (load) => load.assignments)
  @JoinColumn({ name: 'load_id' })
  load: Load;

  @ManyToOne(() => User, (user) => user.loadAssignments)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ type: 'date', nullable: true })
  assigned_date: string;

  @Column({ type: 'date', nullable: true })
  deassigned_date: string;
}
