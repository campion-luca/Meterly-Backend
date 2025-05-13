import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LoadAssignment } from './load-assignment.entity';
import { LoadAssignmentController } from './load-assignment.controller';
import { LoadAssignmentService } from './load-assignment.service';

@Module({
  imports: [TypeOrmModule.forFeature([LoadAssignment])],
  controllers: [LoadAssignmentController],
  providers: [LoadAssignmentService],
})
export class LoadAssignmentModule {}
