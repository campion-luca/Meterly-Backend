import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity({ schema: 'operations', name: 'autoletture' })
export class Autolettura {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  matricola: string;

  @Column({ length: 20 })
  lettura: string;

  @Column({ length: 100 })
  costruttore: string;

  @Column({ type: 'date' })
  datavisita: Date;
}
