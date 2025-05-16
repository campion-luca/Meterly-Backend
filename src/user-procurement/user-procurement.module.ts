import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserProcurement } from './user-procurement.entity';
import { UserProcurementController } from './user-procurement.controller';
import { UserProcurementService } from './user-procurement.service';
import { UserModule } from '../users/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserProcurement]), UserModule],
  controllers: [UserProcurementController],
  providers: [UserProcurementService],
})
export class UserProcurementModule {}
