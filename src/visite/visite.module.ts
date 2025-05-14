// src/visite/visite.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Visita } from './visite.entity';
import { VisiteService } from './visite.service';
import { VisiteController } from './visite.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Visita])],
  controllers: [VisiteController],
  providers: [VisiteService],
})
export class VisiteModule {}
