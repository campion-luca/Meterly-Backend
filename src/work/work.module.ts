import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Work } from './work.entity';
import { WorkService } from './work.service';
import { WorkController } from './work.controller';
import { UserModule } from '../users/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Work]), UserModule],
  providers: [WorkService],
  controllers: [WorkController],
})
export class WorkModule {}
