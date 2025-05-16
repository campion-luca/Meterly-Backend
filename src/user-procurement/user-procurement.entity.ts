import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';
import { Procurement } from '../procurement/procurement.entity';

@Entity({ schema: 'procurement', name: 'user_procurements' })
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
