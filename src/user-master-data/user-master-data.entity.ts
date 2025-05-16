import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ schema: 'core', name: 'user_master_data' })
export class UserMasterData {
  @PrimaryColumn()
  user_id: number;

  @Column({ length: 100 })
  first_name: string;

  @Column({ length: 100 })
  last_name: string;

  @Column({ length: 100 })
  email: string;

  @Column({ length: 100 })
  phone: string;

  @Column({ length: 100 })
  country: string;

  @Column({ length: 100 })
  province: string;

  @Column({ length: 100 })
  city: string;

  @Column({ length: 100 })
  address: string;

  @Column({ length: 16 })
  street_number: string;

  @OneToOne(() => User, (user) => user.masterData)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
