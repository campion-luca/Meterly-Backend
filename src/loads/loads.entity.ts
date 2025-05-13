import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Work } from '../works/works.entity';
import { LoadAssignment } from '../load-assignment/load-assignment.entity';

@Entity({ schema: 'core', name: 'loads' })
export class Load {
  @PrimaryGeneratedColumn()
  load_id: number;

  @ManyToOne(() => Work, (work) => work.loads)
  @JoinColumn({ name: 'work_id' })
  work: Work;

  @Column()
  load_date: Date;

  @Column({ type: 'numeric', precision: 10, scale: 2 })
  quantity: number;

  @Column()
  status: string;

  @OneToMany(() => LoadAssignment, (assignment) => assignment.load)
  assignments: LoadAssignment[];
}
