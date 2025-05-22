import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContractingAuthority } from './contracting-authority.entity';
import { ContractingAuthorityService } from './contracting-authority.service';
import { EntityConfigController } from './contracting-authority.controller';
import { Company } from '../company/company.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ContractingAuthority, Company])],
  providers: [ContractingAuthorityService],
  controllers: [EntityConfigController],
  exports: [TypeOrmModule],
})
export class EntityConfigModule {}
