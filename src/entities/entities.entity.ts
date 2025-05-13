import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { Company } from '../company/company.entity';
import { Contract } from '../contracts/contracts.entity';

@Entity({ schema: 'config', name: 'entities' })
export class EntityConfig {
  @PrimaryColumn()
  entity_id: string;

  @Column()
  entity_name: string;

  @ManyToOne(() => Company, (company) => company.entities)
  @JoinColumn({ name: 'company_code' })
  company: Company;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @OneToMany(() => Contract, (contract) => contract.entity)
  contracts: Contract[];
}
