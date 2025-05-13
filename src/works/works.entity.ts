import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { Contract } from '../contracts/contracts.entity';
import { Load } from '../loads/loads.entity';

@Entity({ schema: 'core', name: 'works' })
export class Work {
  @PrimaryColumn()
  work_id: string;

  @Column()
  work_name: string;

  @ManyToOne(() => Contract, (contract) => contract.works)
  @JoinColumn({ name: 'contract_id' })
  contract: Contract;

  @Column({ nullable: true })
  start_date: Date;

  @Column({ nullable: true })
  end_date: Date;

  @OneToMany(() => Load, (load) => load.work)
  loads: Load[];
}
