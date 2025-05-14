import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Operator } from '../operators/operators.entity';
import { Utenza } from '../utenze/utenze.entity';
import { Load } from '../loads/loads.entity';

@Entity({ schema: 'core', name: 'visite' })
export class Visita {
  @PrimaryGeneratedColumn({ name: 'idvisita' })
  idVisita: number;

  @ManyToOne(() => Utenza)
  @JoinColumn({ name: 'idutenzvisit' })
  utenza: Utenza;

  @ManyToOne(() => Operator)
  @JoinColumn({ name: 'matropervisi' })
  operatore: Operator;

  @ManyToOne(() => Load)
  @JoinColumn({ name: 'idcaricvisit' })
  caricovisit: Load;

  @Column({ name: 'tipolevisita', type: 'char', length: 1 })
  tipolevisita: string;

  @Column({ name: 'letturvisita', nullable: true })
  letturvisita: string;

  @Column({ name: 'datavisita', type: 'timestamp' })
  datavisita: Date;

  @Column({ name: 'datavisireal', type: 'timestamp' })
  datavisireal: Date;

  @Column({ name: 'oravisita', type: 'timestamp' })
  oravisita: Date;

  @Column({ name: 'rileva1visit', nullable: true })
  rileva1visit: number;

  @Column({ name: 'rileva2visit', nullable: true })
  rileva2visit: number;

  @Column({ name: 'rileva3visit', nullable: true })
  rileva3visit: number;

  @Column({ name: 'notelettvisi', nullable: true })
  notelettvisi: string;

  @Column({ name: 'nuovcivivisi', nullable: true })
  nuovcivivisi: string;

  @Column({ name: 'nuovmatrvisi', nullable: true })
  nuovmatrvisi: string;

  @Column({ name: 'nuocifconvis', nullable: true })
  nuocifconvis: number;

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

  @Column({ name: 'nomefotovisi', nullable: true })
  nomefotovisi: string;

  @Column({ name: 'numefotovisi', nullable: true })
  numefotovisi: number;

  @Column({ name: 'nuovindivisi', nullable: true })
  nuovindivisi: string;

  @Column({ name: 'nuovubicvisi', nullable: true })
  nuovubicvisi: string;

  @Column({ name: 'infodispvisi', nullable: true })
  infodispvisi: string;

  @Column({ name: 'confervisita', nullable: true })
  confervisita: number;

  @Column({ name: 'istaricevisi', type: 'timestamp', nullable: true })
  istaricevisi: Date;

  @Column({ name: 'codiesitvisi', type: 'char', length: 2 })
  codiesitvisi: string;

  @Column({ name: 'idrestivisit', nullable: true })
  idrestivisit: number;

  @Column({ name: 'accerilevisi', type: 'char', length: 1, nullable: true })
  accerilevisi: string;

  @Column({ name: 'precaltivisi', nullable: true })
  precaltivisi: number;

  @Column({ name: 'nuotipubivis', nullable: true })
  nuotipubivis: string;

  @Column({ name: 'nuoragsocvis', nullable: true })
  nuoragsocvis: string;

  @Column({ name: 'verifivisita', nullable: true })
  verifivisita: string;

  @Column({ name: 'istaverivisi', type: 'timestamp', nullable: true })
  istaverivisi: Date;

  @Column({ name: 'numditelrivi', nullable: true })
  numditelrivi: string;

  @Column({ name: 'valisospvisi', nullable: true })
  valisospvisi: number;

  @Column({ name: 'ultipassvisi', default: -1 })
  ultipassvisi: number;
}
