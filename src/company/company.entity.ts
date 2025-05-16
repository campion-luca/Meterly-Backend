import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ContractingAuthority } from '../contracting-authority/contracting-authority.entity';

@Entity({ schema: 'procurement', name: 'companies' })
export class Company {
  @PrimaryGeneratedColumn()
  company_id: number;

  @Column({ length: 255 })
  company_name: string;

  @Column({ length: 50, nullable: true })
  tax_code: string;

  @Column({ length: 100, nullable: true })
  email: string;

  @Column({ length: 50, nullable: true })
  phone: string;

  @OneToMany(() => ContractingAuthority, (ca) => ca.company)
  authorities: ContractingAuthority[];
}
