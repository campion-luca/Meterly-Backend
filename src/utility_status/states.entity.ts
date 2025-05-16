import { Entity, PrimaryColumn, Column, OneToMany } from 'typeorm';
import { Utility } from '../utilities/utenze.entity';

@Entity({ schema: 'core', name: 'utility_status' })
export class State {
  @PrimaryColumn({ length: 1 })
  state_code: string;

  @Column({ length: 50 })
  description: string;

  @OneToMany(() => Utility, (utility) => utility.status)
  utilities: Utility[];
}
