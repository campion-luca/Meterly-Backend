import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';

@Entity({ schema: 'core', name: 'roles' })
export class Role {
  @PrimaryGeneratedColumn()
  role_id: number;

  @Column({ length: 50 })
  role_name: string;

  @OneToMany(() => User, (user) => user.role)
  users: User[];
}
