import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoadAssignment } from './load-assignment.entity';
import { LoadAssignmentController } from './load-assignment.controller';
import { LoadAssignmentService } from './load-assignment.service';
import { Load } from '../loads/loads.entity';
import { User } from '../users/user.entity';
import { UserModule } from '../users/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([LoadAssignment, Load, User]),
    UserModule,
  ],
  controllers: [LoadAssignmentController],
  providers: [LoadAssignmentService],
})
export class LoadAssignmentModule {}
