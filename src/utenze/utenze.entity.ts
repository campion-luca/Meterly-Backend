import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Load } from '../loads/loads.entity';
import { EntityConfig } from '../entities/entities.entity';
import { Work } from '../works/works.entity';
import { State } from '../states/states.entity';

@Entity({ schema: 'core', name: 'utenze' })
export class Utenza {
  @PrimaryGeneratedColumn({ name: 'idutenza' })
  idUtenza: number;

  @ManyToOne(() => EntityConfig)
  @JoinColumn({ name: 'identecomute' })
  entecommute: EntityConfig;

  @ManyToOne(() => Work)
  @JoinColumn({ name: 'idlavorutenz' })
  lavorazione: Work;

  @Column({ name: 'ambitoutenza' })
  ambitoutenza: number;

  @Column({ name: 'idserviutenz', type: 'char', length: 1 })
  idserviutenz: string;

  @ManyToOne(() => Load)
  @JoinColumn({ name: 'idcaricutenz' })
  carico: Load;

  @ManyToOne(() => State)
  @JoinColumn({ name: 'idstautestut' })
  stato: State;

  @Column({ name: 'perifattuten' })
  perifattuten: string;

  @Column({ name: 'datlimminute', type: 'timestamp', nullable: true })
  datlimminute: Date;

  @Column({ name: 'datlimmaxute', type: 'timestamp', nullable: true })
  datlimmaxute: Date;

  @Column({ name: 'datricentute', type: 'timestamp', nullable: true })
  datricentute: Date;

  @Column({ name: 'codizonauten', nullable: true })
  codizonauten: string;

  @Column({ name: 'codigirouten', nullable: true })
  codigirouten: string;

  @Column({ name: 'codiutenuten' })
  codiutenuten: string;

  @Column({ name: 'localiutenza' })
  localiutenza: string;

  @Column({ name: 'frazioutenza', nullable: true })
  frazioutenza: string;

  @Column({ name: 'caputenza' })
  caputenza: string;

  @Column({ name: 'provinutenza' })
  provinutenza: string;

  @Column({ name: 'indiriutenza' })
  indiriutenza: string;

  @Column({ name: 'civicoutenza' })
  civicoutenza: string;

  @Column({ name: 'esteciviuten', nullable: true })
  esteciviuten: string;

  @Column({ name: 'ragisociuten' })
  ragisociuten: string;

  @Column({ name: 'noteutenza', nullable: true })
  noteutenza: string;

  @Column({ name: 'matrcontuten' })
  matrcontuten: string;

  @Column({ name: 'marccontuten', nullable: true })
  marccontuten: string;

  @Column({ name: 'diamcontuten', nullable: true })
  diamcontuten: string;

  @Column({ name: 'statcontuten', nullable: true })
  statcontuten: string;

  @Column({ name: 'numecifruten', nullable: true })
  numecifruten: string;

  @Column({ name: 'noteubicuten', nullable: true })
  noteubicuten: string;

  @Column({ name: 'accessutenza', nullable: true })
  accessutenza: string;

  @Column({ name: 'numpreulmute', type: 'char', length: 10, nullable: true })
  numpreulmute: string;

  @Column({ name: 'datletpreute', type: 'timestamp', nullable: true })
  datletpreute: Date;

  @Column({ name: 'lettprecuten', nullable: true })
  lettprecuten: string;

  @Column({ name: 'conspresuten', nullable: true })
  conspresuten: number;

  @Column({ name: 'minutenza', type: 'float', nullable: true })
  minutenza: number;

  @Column({ name: 'maxutenza', type: 'float', nullable: true })
  maxutenza: number;

  @Column({ name: 'latituutenza', type: 'float', nullable: true })
  latituutenza: number;

  @Column({ name: 'longitutenza', type: 'float', nullable: true })
  longitutenza: number;

  @Column({ name: 'istageoruten', type: 'timestamp', nullable: true })
  istageoruten: Date;

  @Column({ name: 'precposiuten', nullable: true })
  precposiuten: number;

  @Column({ name: 'codiautouten', nullable: true })
  codiautouten: string;

  @Column({ name: 'fotobaseuten', nullable: true })
  fotobaseuten: string;

  @Column({ name: 'tipocontuten', type: 'char', length: 1, nullable: true })
  tipocontuten: string;

  @Column({ name: 'preassutenza', nullable: true })
  preassutenza: number;

  @Column({ name: 'recatele1ute', nullable: true })
  recatele1ute: string;

  @Column({ name: 'recatele2ute', nullable: true })
  recatele2ute: string;

  @Column({ name: 'headfissuten', nullable: true })
  headfissuten: string;

  @Column({ name: 'periodutenza' })
  periodutenza: string;

  @Column({ name: 'leggibutenza', nullable: true })
  leggibutenza: number;

  @Column({ name: 'codicviauten', nullable: true })
  codicviauten: string;

  @Column({ name: 'codicontuten', nullable: true })
  codicontuten: string;
}
