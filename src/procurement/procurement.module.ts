import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Procurement } from './procurement.entity';
import { ProcurementService } from './procurement.service';
import { ProcurementController } from './procurement.controller';
import { EntityConfigModule } from '../contracting-authority/contracting-authority.module';

@Module({
  imports: [TypeOrmModule.forFeature([Procurement]), EntityConfigModule],
  providers: [ProcurementService],
  controllers: [ProcurementController],
  exports: [TypeOrmModule],
})
export class ContractModule {}
