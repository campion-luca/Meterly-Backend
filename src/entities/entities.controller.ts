import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { EntityConfigService } from './entities.service';
import { EntityConfig } from './entities.entity';

@Controller('entities')
export class EntityConfigController {
  constructor(private readonly entityConfigService: EntityConfigService) {}

  @Get()
  findAll(): Promise<EntityConfig[]> {
    return this.entityConfigService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<EntityConfig> {
    return this.entityConfigService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<EntityConfig>): Promise<EntityConfig> {
    return this.entityConfigService.create(data);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: Partial<EntityConfig>,
  ): Promise<EntityConfig> {
    return this.entityConfigService.update(id, data);
  }

  @Delete(':id')
  delete(@Param('id') id: string): Promise<void> {
    return this.entityConfigService.delete(id);
  }
}
