import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { State } from './states.entity';
import { StatesService } from './states.service';
import { StatesController } from './states.controller';

@Module({
  imports: [TypeOrmModule.forFeature([State])],
  controllers: [StatesController],
  providers: [StatesService],
})
export class StatesModule {}
