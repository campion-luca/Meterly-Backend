import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Operator } from '../operators/operators.entity';

@Entity({ schema: 'core', name: 'visiteextra' })
export class VisiteExtra {
  @PrimaryGeneratedColumn({ name: 'idvisita' })
  idVisita: number;

  @ManyToOne(() => Operator)
  @JoinColumn({ name: 'matropervisi' })
  operatore: Operator;

  @Column({ name: 'tipolevisita', type: 'char', length: 1 })
  tipolevisita: string;

  @Column({ name: 'lettattuvisi' })
  lettattuvisi: string;

  @Column({ name: 'datavisita', type: 'timestamp' })
  datavisita: Date;

  @Column({ name: 'oravisita', type: 'timestamp' })
  oravisita: Date;

  @Column({ name: 'notelettvisi', nullable: true })
  notelettvisi: string;

  @Column({ name: 'nuovlocavisi', nullable: true })
  nuovlocavisi: string;

  @Column({ name: 'nuovindivisi', nullable: true })
  nuovindivisi: string;

  @Column({ name: 'nuovcivivisi', nullable: true })
  nuovcivivisi: string;

  @Column({ name: 'nuovmatrvisi', nullable: true })
  nuovmatrvisi: string;

  @Column({ name: 'nuocifconvis', nullable: true })
  nuocifconvis: number;

  @Column({ name: 'accerilevisi', type: 'char', length: 1, nullable: true })
  accerilevisi: string;

  @Column({ name: 'latirilevisi', type: 'float', nullable: true })
  latirilevisi: number;

  @Column({ name: 'longrilevisi', type: 'float', nullable: true })
  longrilevisi: number;

  @Column({ name: 'altirilevisi', type: 'float', nullable: true })
  altirilevisi: number;

  @Column({ name: 'istrilcoovis', type: 'timestamp', nullable: true })
  istrilcoovis: Date;

  @Column({ name: 'precposivisi', nullable: true })
  precposivisi: number;

  @Column({ name: 'precaltivisi', nullable: true })
  precaltivisi: number;

  @Column({ name: 'nuovubicvisi', nullable: true })
  nuovubicvisi: string;

  @Column({ name: 'nuotipubivis', nullable: true })
  nuotipubivis: string;

  @Column({ name: 'nuoragsocvis', nullable: true })
  nuoragsocvis: string;

  @Column({ name: 'infodispvisi', nullable: true })
  infodispvisi: string;

  @Column({ name: 'confervisita', nullable: true })
  confervisita: number;

  @Column({ name: 'istaricevisi', type: 'timestamp', nullable: true })
  istaricevisi: Date;

  @Column({ name: 'idrestivisit', nullable: true })
  idrestivisit: number;

  @Column({ name: 'assoautenvis', nullable: true })
  assoautenvis: number;
}
