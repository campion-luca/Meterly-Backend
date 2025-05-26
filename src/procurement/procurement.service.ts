import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Procurement } from './procurement.entity';
import { ContractingAuthority } from '../contracting-authority/contracting-authority.entity';
import { CreateProcurementDto } from './dto/create-procurement.dto';
import { UpdateProcurementDto } from './dto/update-procurement.dto';
import { ResponseProcurementDto } from './dto/response-procurement.dto';

@Injectable()
export class ProcurementService {
  constructor(
    @InjectRepository(Procurement)
    private procurementRepo: Repository<Procurement>,

    @InjectRepository(ContractingAuthority)
    private authorityRepo: Repository<ContractingAuthority>,
  ) {}

  async findAll(id: number): Promise<ResponseProcurementDto[]> {
    const procurements = await this.procurementRepo.find({
      where: { contractingAuthority: { contracting_authority_id: id } },
      relations: ['contractingAuthority'],
    });

    return procurements.map((p) => ({
      procurement_id: p.procurement_id,
      procurement_name: p.procurement_name,
      contracting_authority_id:
        p.contractingAuthority?.contracting_authority_id,
      start_date: p.start_date,
      end_date: p.end_date,
      description: p.description,
    }));
  }

  async findAllin(): Promise<ResponseProcurementDto[]> {
    const procurements = await this.procurementRepo.find({
      relations: ['contractingAuthority'],
    });

    return procurements.map((p) => ({
      procurement_id: p.procurement_id,
      procurement_name: p.procurement_name,
      contracting_authority_id:
        p.contractingAuthority?.contracting_authority_id,
      start_date: p.start_date,
      end_date: p.end_date,
      description: p.description,
    }));
  }

  async findOne(id: number): Promise<ResponseProcurementDto> {
    const p = await this.procurementRepo.findOne({
      where: { procurement_id: id },
      relations: ['contractingAuthority'],
    });

    if (!p) {
      throw new NotFoundException(`Procurement with ID ${id} not found`);
    }

    return {
      procurement_id: p.procurement_id,
      procurement_name: p.procurement_name,
      contracting_authority_id:
        p.contractingAuthority?.contracting_authority_id,
      start_date: p.start_date,
      end_date: p.end_date,
      description: p.description,
    };
  }

  async create(dto: CreateProcurementDto): Promise<Procurement> {
    const authority = await this.authorityRepo.findOne({
      where: { contracting_authority_id: dto.contracting_authority_id },
    });

    if (!authority) {
      throw new BadRequestException(
        `Contracting authority with ID ${dto.contracting_authority_id} not found`,
      );
    }

    const procurement = this.procurementRepo.create({
      procurement_name: dto.procurement_name,
      start_date: dto.start_date,
      end_date: dto.end_date,
      description: dto.description,
      contractingAuthority: authority,
    });

    try {
      return await this.procurementRepo.save(procurement);
    } catch (error) {
      return this.handleError(error, 'creating');
    }
  }

  async update(id: number, dto: UpdateProcurementDto): Promise<Procurement> {
    const procurement = await this.procurementRepo.findOne({
      where: { procurement_id: id },
      relations: ['contractingAuthority'],
    });

    if (!procurement) {
      throw new NotFoundException(`Procurement with ID ${id} not found`);
    }

    if (dto.contracting_authority_id) {
      const authority = await this.authorityRepo.findOne({
        where: { contracting_authority_id: dto.contracting_authority_id },
      });

      if (!authority) {
        throw new BadRequestException(
          `Contracting authority with ID ${dto.contracting_authority_id} not found`,
        );
      }

      procurement.contractingAuthority = authority;
    }

    Object.assign(procurement, {
      procurement_name: dto.procurement_name ?? procurement.procurement_name,
      start_date: dto.start_date ?? procurement.start_date,
      end_date: dto.end_date ?? procurement.end_date,
      description: dto.description ?? procurement.description,
    });

    try {
      return await this.procurementRepo.save(procurement);
    } catch (error) {
      return this.handleError(error, 'updating');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      const result = await this.procurementRepo.delete(id);
      if (result.affected === 0) {
        throw new NotFoundException(`Procurement with ID ${id} not found`);
      }
    } catch (error) {
      return this.handleError(error, 'deleting');
    }
  }

  private handleError(error: unknown, action: string): never {
    if (this.isDbError(error)) {
      const code = error.code;
      if (code === '23503') {
        throw new ConflictException(
          `Cannot complete operation: this procurement is still referenced.`,
        );
      }

      if (code === '23502' || code === '22P02') {
        throw new BadRequestException(
          `Invalid data while ${action} procurement.`,
        );
      }
    }

    throw new InternalServerErrorException(
      `Unexpected error while ${action} procurement.`,
    );
  }

  private isDbError(error: unknown): error is { code: string } {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      typeof (error as Record<string, unknown>).code === 'string'
    );
  }
}
