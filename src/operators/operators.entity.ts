import {
  Entity,
  PrimaryColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Role } from '../roles/roles.entity';
import { LoadAssignment } from '../load-assignment/load-assignment.entity';

@Entity({ schema: 'auth', name: 'operators' })
export class Operator {
  @PrimaryColumn()
  operator_id: string;

  @Column()
  first_name: string;

  @Column()
  last_name: string;

  @Column()
  username: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @ManyToOne(() => Role, (role) => role.operators)
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @OneToMany(() => LoadAssignment, (assignment) => assignment.operator)
  assignments: LoadAssignment[];
}
