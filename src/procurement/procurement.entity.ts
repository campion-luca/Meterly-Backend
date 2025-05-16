import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { ContractingAuthority } from '../contracting-authority/contracting-authority.entity';
import { UserProcurement } from '../user-procurement/user-procurement.entity';
import { Work } from '../work/work.entity';

@Entity({ schema: 'procurement', name: 'procurements' })
export class Procurement {
  @PrimaryGeneratedColumn()
  procurement_id: number;

  @Column({ length: 255 })
  procurement_name: string;

  @ManyToOne(() => ContractingAuthority, (ca) => ca.procurements)
  @JoinColumn({ name: 'contracting_authority_id' })
  contractingAuthority: ContractingAuthority;

  @Column({ type: 'date', nullable: true })
  start_date: string;

  @Column({ type: 'date', nullable: true })
  end_date: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @OneToMany(() => UserProcurement, (up) => up.procurement)
  userProcurements: UserProcurement[];

  @OneToMany(() => Work, (work) => work.procurement)
  works: Work[];
}
