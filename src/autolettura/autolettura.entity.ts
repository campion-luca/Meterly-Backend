import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Utility } from '../utilities/utenze.entity';

@Entity({ schema: 'operations', name: 'autoletture' })
export class Autolettura {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20 })
  matricola: string;

  @Column()
  lettura: number;

  @Column({ length: 100 })
  costruttore: string;

  @Column({ type: 'date' })
  datavisita: Date;

  @ManyToOne(() => Utility, (utility) => utility.meter_serial_number)
  @JoinColumn({
    name: 'matricola',
    referencedColumnName: 'meter_serial_number',
  })
  utility: Utility;
}
