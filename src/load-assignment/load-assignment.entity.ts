import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Load } from '../loads/loads.entity';
import { Operator } from '../operators/operators.entity';

@Entity({ schema: 'core', name: 'load_assignments' })
export class LoadAssignment {
  @PrimaryGeneratedColumn()
  assignment_id: number;

  @ManyToOne(() => Load, (load) => load.assignments)
  @JoinColumn({ name: 'load_id' })
  load: Load;

  @ManyToOne(() => Operator, (operator) => operator.assignments)
  @JoinColumn({ name: 'operator_id' })
  operator: Operator;

  @Column({ nullable: true })
  assigned_date: Date;

  @Column({ nullable: true })
  deassigned_date: Date;
}
