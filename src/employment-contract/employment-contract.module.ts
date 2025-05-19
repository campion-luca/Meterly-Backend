import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmploymentContract } from './employment-contract.entity';
import { EmploymentContractService } from './employment-contract.service';
import { EmploymentContractController } from './employment-contract.controller';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EmploymentContract, User])],
  controllers: [EmploymentContractController],
  providers: [EmploymentContractService],
})
export class EmploymentContractModule {}
