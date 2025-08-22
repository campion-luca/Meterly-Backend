import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SmartVisits } from './smart-visits.entity';
import { SmartVisitsController } from './smart-visits.controller';
import { SmartVisitsService } from './smart-visits.service';
import { Utility } from '../utilities/utenze.entity';
import { DecoderClientModule } from '../decoder-client/decoder.client.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([SmartVisits, Utility]),
    DecoderClientModule,
  ],
  controllers: [SmartVisitsController],
  providers: [SmartVisitsService],
})
export class SmartVisitsModule {}
