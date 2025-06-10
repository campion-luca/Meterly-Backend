import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Work } from '../work/work.entity';
import { LoadAssignment } from '../load-assignment/load-assignment.entity';
import { Utility } from '../utilities/utenze.entity';
import { Visit } from '../visit/visit.entity';

@Entity({ schema: 'operations', name: 'loads' })
export class Load {
  @PrimaryGeneratedColumn()
  load_id: number;

  @Column({ length: 30 })
  load_name: string;

  @Column({ type: 'date' })
  load_date: string;

  @Column({ type: 'numeric' })
  quantity: number;

  @Column({ default: true })
  is_active: boolean;

  @ManyToOne(() => Work)
  @JoinColumn({ name: 'work_name', referencedColumnName: 'work_name' })
  work: Work;

  @OneToMany(() => LoadAssignment, (assignment) => assignment.load)
  assignments: LoadAssignment[];

  @OneToMany(() => Utility, (utility) => utility.load)
  utilities: Utility[];

  @OneToMany(() => Visit, (visit) => visit.load)
  visits: Visit[];
}
