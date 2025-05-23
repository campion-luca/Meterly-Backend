import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserOperationLogService } from './user-operation-log.service';
import { UserOperationLogController } from './user-operation-log.controller';
import { UserOperationLog } from './user-operation-log.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserOperationLog, User])],
  controllers: [UserOperationLogController],
  providers: [UserOperationLogService],
})
export class UserOperationLogModule {}
