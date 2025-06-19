import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOperationLogService } from './user-operation-log.service';
import { UserOperationLog } from './user-operation-log.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserOperationLog, User])],
  providers: [UserOperationLogService],
  exports: [UserOperationLogService],
})
export class UserOperationLogModule {}
