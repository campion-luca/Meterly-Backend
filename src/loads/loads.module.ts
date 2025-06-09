import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Load } from './loads.entity';
import { LoadService } from './loads.service';
import { LoadController } from './loads.controller';
import { UserModule } from '../users/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Load]), UserModule],
  providers: [LoadService],
  controllers: [LoadController],
})
export class LoadModule {}
