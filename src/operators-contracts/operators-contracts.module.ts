import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OperatorsContracts } from './operators-contracts.entity';
import { OperatorsContractsController } from './operators-contracts.controller';
import { OperatorsContractsService } from './operators-contracts.service';
import { UserModule } from '../operators/operators.module';

@Module({
  imports: [TypeOrmModule.forFeature([OperatorsContracts]), UserModule],
  controllers: [OperatorsContractsController],
  providers: [OperatorsContractsService],
})
export class OperatorsContractsModule {}
