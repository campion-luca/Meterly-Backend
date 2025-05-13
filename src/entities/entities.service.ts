import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EntityConfig } from './entities.entity';

@Injectable()
export class EntityConfigService {
  constructor(
    @InjectRepository(EntityConfig)
    private entityConfigRepository: Repository<EntityConfig>,
  ) {}

  async findAll(): Promise<EntityConfig[]> {
    return this.entityConfigRepository.find({
      relations: ['company', 'contracts'],
    });
  }

  async findOne(id: string): Promise<EntityConfig> {
    const entityConfig = await this.entityConfigRepository.findOne({
      where: { entity_id: id },
      relations: ['company', 'contracts'],
    });
    if (!entityConfig)
      throw new NotFoundException(`EntityConfig with ID ${id} not found`);
    return entityConfig;
  }

  async create(data: Partial<EntityConfig>): Promise<EntityConfig> {
    const entityConfig = this.entityConfigRepository.create(data);
    return this.entityConfigRepository.save(entityConfig);
  }

  async update(id: string, data: Partial<EntityConfig>): Promise<EntityConfig> {
    const entityConfig = await this.findOne(id);
    Object.assign(entityConfig, data);
    return this.entityConfigRepository.save(entityConfig);
  }

  async delete(id: string): Promise<void> {
    const result = await this.entityConfigRepository.delete(id);
    if (result.affected === 0)
      throw new NotFoundException(`EntityConfig with ID ${id} not found`);
  }
}
