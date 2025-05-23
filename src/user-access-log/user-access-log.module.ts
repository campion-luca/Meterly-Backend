import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserAccessLogService } from './users-access-log.service';
import { UserAccessLogController } from './user-access-log.controller';
import { UserAccessLog } from './user-access-log.entity';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserAccessLog, User])],
  controllers: [UserAccessLogController],
  providers: [UserAccessLogService],
  exports: [UserAccessLogService],
})
export class UserAccessLogModule {}
