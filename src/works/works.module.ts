import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Work } from './works.entity';
import { WorkService } from './works.service';
import { WorkController } from './works.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Work])],
  providers: [WorkService],
  controllers: [WorkController],
})
export class WorkModule {}
