import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';
@Entity({ schema: 'auth', name: 'operator_logins' })
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  operator_id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password_hash: string;

  @Column({ nullable: true })
  server_config_id: number;

  @Column({ nullable: true })
  config_code_override: string;

  @Column({ default: true })
  is_active: boolean;

  @CreateDateColumn()
  created_at: Date;
}
