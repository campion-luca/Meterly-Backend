import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  JoinColumn,
  Unique,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Procurement } from '../procurement/procurement.entity';

@Entity({ schema: 'procurement', name: 'user_procurements' })
@Unique(['user', 'procurement'])
export class UserProcurement {
  @PrimaryGeneratedColumn()
  user_procurement_id: number;

  @ManyToOne(() => User, (user) => user.procurements)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Procurement, (procurement) => procurement.userProcurements)
  @JoinColumn({ name: 'procurement_id' })
  procurement: Procurement;
}
