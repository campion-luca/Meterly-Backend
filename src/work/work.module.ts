import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Work } from './work.entity';
import { WorkService } from './work.service';
import { WorkController } from './work.controller';
import { UserModule } from '../users/user.module';
import { UserOperationLogModule } from '../user-operation-log/user-operation-log.module';
import { Utility } from '../utilities/utenze.entity';
import { State } from '../utility_status/states.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Work, Utility, State]),
    UserModule,
    UserOperationLogModule,
  ],
  providers: [WorkService],
  controllers: [WorkController],
})
export class WorkModule {}
