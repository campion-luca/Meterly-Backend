import { Injectable } from '@nestjs/common';
import { Autolettura } from './autolettura.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateAutoletturaDto } from './dto/create-autolettura.dto';

@Injectable()
export class AutolettureService {
  constructor(
    @InjectRepository(Autolettura) private repo: Repository<Autolettura>,
  ) {}

  create(dto: CreateAutoletturaDto): Promise<Autolettura> {
    const autolettura = this.repo.create(dto);
    return this.repo.save(autolettura);
  }

  findAll(): Promise<Autolettura[]> {
    return this.repo.find();
  }

  async remove(id: number): Promise<void> {
    await this.repo.delete(id);
    return undefined;
  }
}
