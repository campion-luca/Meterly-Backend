import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Company } from '../company/company.entity';
import { Procurement } from '../procurement/procurement.entity';

@Entity({ schema: 'procurement', name: 'contracting_authorities' })
export class ContractingAuthority {
  @PrimaryGeneratedColumn()
  contracting_authority_id: number;

  @Column({ length: 255 })
  contracting_authority_name: string;

  @ManyToOne(() => Company, (company) => company.authorities)
  @JoinColumn({ name: 'company_id' })
  company: Company;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ length: 50, nullable: true })
  phone: string;

  @OneToMany(
    () => Procurement,
    (procurement) => procurement.contractingAuthority,
  )
  procurements: Procurement[];
}
