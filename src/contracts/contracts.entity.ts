import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { EntityConfig } from '../entities/entities.entity';
import { Work } from '../works/works.entity';

@Entity({ schema: 'config', name: 'contracts' })
export class Contract {
  @PrimaryColumn()
  contract_id: string;

  @Column()
  contract_name: string;

  @ManyToOne(() => EntityConfig, (entity) => entity.contracts)
  @JoinColumn({ name: 'entity_id' })
  entity: EntityConfig;

  @Column({ nullable: true })
  start_date: Date;

  @Column({ nullable: true })
  end_date: Date;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => Work, (work) => work.contract)
  works: Work[];
}
