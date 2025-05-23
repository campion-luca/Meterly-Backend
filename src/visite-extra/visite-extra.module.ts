import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExtraVisit } from './visite-extra.entity';
import { VisiteExtraService } from './visite-extra.service';
import { VisiteExtraController } from './visite-extra.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ExtraVisit])],
  controllers: [VisiteExtraController],
  providers: [VisiteExtraService],
})
export class VisiteExtraModule {}
