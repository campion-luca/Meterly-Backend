import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { Role } from '../roles/roles.entity';
import { UserMasterData } from '../user-master-data/user-master-data.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role, UserMasterData])],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService, TypeOrmModule],
})
export class UserModule {}
