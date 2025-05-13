import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Operator } from '../operators/operators.entity';

@Entity({ schema: 'auth', name: 'roles' })
export class Role {
  @PrimaryColumn()
  role_id: string;

  @Column()
  role_name: string;

  @OneToMany(() => Operator, (operator) => operator.role)
  operators: Operator[];
}
