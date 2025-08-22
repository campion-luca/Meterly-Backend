import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SmartExtraVisits } from './smart-extra-visits.entity';
import { SmartExtraVisitsController } from './smart-extra-visits.controller';
import { SmartExtraVisitsService } from './smart-extra-visits.service';

@Module({
  imports: [TypeOrmModule.forFeature([SmartExtraVisits])],
  controllers: [SmartExtraVisitsController],
  providers: [SmartExtraVisitsService],
})
export class SmartExtraVisitsModule {}
