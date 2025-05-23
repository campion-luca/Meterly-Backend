import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Autolettura } from './autolettura.entity';
import { AutolettureController } from './autolettura.controller';
import { AutolettureService } from './autolettura.service';

@Module({
  imports: [TypeOrmModule.forFeature([Autolettura])],
  controllers: [AutolettureController],
  providers: [AutolettureService],
})
export class AutolettureModule {}
