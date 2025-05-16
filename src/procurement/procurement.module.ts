import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Procurement } from './procurement.entity';
import { ContractService } from './procurement.service';
import { ContractController } from './procurement.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Procurement])],
  providers: [ContractService],
  controllers: [ContractController],
})
export class ContractModule {}
