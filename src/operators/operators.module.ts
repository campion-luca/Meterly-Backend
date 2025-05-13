import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OperatorsService } from './operators.service';
import { Operator } from './operators.entity';
import { OperatorsController } from './operators.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Operator])],
  providers: [OperatorsService],
  exports: [OperatorsService],
  controllers: [OperatorsController],
})
export class UserModule {}