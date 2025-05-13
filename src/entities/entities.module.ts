import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EntityConfig } from './entities.entity';
import { EntityConfigService } from './entities.service';
import { EntityConfigController } from './entities.controller';

@Module({
  imports: [TypeOrmModule.forFeature([EntityConfig])],
  providers: [EntityConfigService],
  controllers: [EntityConfigController],
})
export class EntityConfigModule {}
