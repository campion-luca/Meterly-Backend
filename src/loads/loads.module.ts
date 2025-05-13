import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Load } from './loads.entity';
import { LoadService } from './loads.service';
import { LoadController } from './loads.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Load])],
  providers: [LoadService],
  controllers: [LoadController],
})
export class LoadModule {}
