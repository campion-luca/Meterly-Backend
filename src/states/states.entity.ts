import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity({ schema: 'config', name: 'states' })
export class State {
  @PrimaryColumn({ name: 'state_code', type: 'char', length: 1 })
  stateCode: string;

  @Column({ name: 'description', length: 20 })
  description: string;
}
