import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToOne,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { Role } from '../roles/roles.entity';
import { UserMasterData } from '../user-master-data/user-master-data.entity';
import { EmploymentContract } from '../employment-contract/employment-contract.entity';
import { UserProcurement } from '../user-procurement/user-procurement.entity';
import { LoadAssignment } from '../load-assignment/load-assignment.entity';
import { Visit } from '../visit/visit.entity';
import { UserAccessLog } from '../user-access-log/user-access-log.entity';
import { Procurement } from '../procurement/procurement.entity';

@Entity({ schema: 'core', name: 'users' })
export class User {
  @PrimaryGeneratedColumn()
  user_id: number;

  @Column({ length: 16, nullable: true, unique: true })
  user_number: string;

  @Column({ length: 50, unique: true })
  username: string;

  @Column({ length: 255 })
  password: string;

  @Column({ default: true })
  is_active: boolean;

  @ManyToOne(() => Role, (role) => role.users)
  @JoinColumn({ name: 'role_id' })
  role: Role;

  @OneToOne(() => UserMasterData, (md) => md.user, { cascade: true })
  masterData: UserMasterData;

  @OneToMany(() => EmploymentContract, (contract) => contract.user)
  contracts: EmploymentContract[];

  @OneToMany(() => UserProcurement, (up) => up.user)
  procurements: UserProcurement[];

  @OneToMany(() => LoadAssignment, (la) => la.user)
  loadAssignments: LoadAssignment[];

  @OneToMany(() => Visit, (visit) => visit.operator)
  visits: Visit[];

  @OneToMany(() => UserAccessLog, (log) => log.user)
  accessLogs: UserAccessLog[];

  @ManyToOne(() => Procurement, { nullable: true })
  @JoinColumn({ name: 'selected_procurement_id' })
  selectedProcurement?: Procurement;
}
