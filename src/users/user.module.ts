import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { Role } from '../roles/roles.entity';
import { UserMasterData } from '../user-master-data/user-master-data.entity';
import { UserOperationLogModule } from '../user-operation-log/user-operation-log.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([User, Role, UserMasterData]),
    UserOperationLogModule,
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService, TypeOrmModule],
})
export class UserModule {}
