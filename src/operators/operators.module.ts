import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Operator } from './operators.entity';
import { OperatorsService } from './operators.service';
import { OperatorsController } from './operators.controller';
import { Role } from '../roles/roles.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Operator, Role])],
  controllers: [OperatorsController],
  providers: [OperatorsService],
  exports: [OperatorsService],
})
export class UserModule {}
