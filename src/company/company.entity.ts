import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { EntityConfig } from '../entities/entities.entity';

@Entity({ schema: 'config', name: 'company' })
export class Company {
  @PrimaryColumn()
  company_code: string;

  @Column()
  company_name: string;

  @Column({ nullable: true })
  tax_code: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @OneToMany(() => EntityConfig, (entity) => entity.company)
  entities: EntityConfig[];
}
