import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContractingAuthority } from './contracting-authority.entity';
import { UpdateContractingAuthorityDto } from './dto/update-contracting-authority.dto';
import { CreateContractingAuthorityDto } from './dto/create-contracting-authority.dto';
import { Company } from '../company/company.entity';

@Injectable()
export class ContractingAuthorityService {
  constructor(
    @InjectRepository(ContractingAuthority)
    private contractingAuthorityRepository: Repository<ContractingAuthority>,

    @InjectRepository(Company)
    private companyRepository: Repository<Company>,
  ) {}

  async findAll(): Promise<ContractingAuthority[]> {
    return this.contractingAuthorityRepository.find({
      relations: ['company', 'procurements'],
    });
  }

  async findOne(id: number): Promise<ContractingAuthority> {
    const contractingAuthority =
      await this.contractingAuthorityRepository.findOne({
        where: { contracting_authority_id: id },
        relations: ['company', 'procurements'],
      });

    if (!contractingAuthority) {
      throw new NotFoundException(
        `Contracting Authority with ID ${id} not found`,
      );
    }

    return contractingAuthority;
  }

  async create(
    data: CreateContractingAuthorityDto,
  ): Promise<ContractingAuthority> {
    const authority = this.contractingAuthorityRepository.create({
      contracting_authority_name: data.contracting_authority_name,
      email: data.email,
      phone: data.phone,
      company: { company_id: data.company_id },
    });

    try {
      return await this.contractingAuthorityRepository.save(authority);
    } catch (error) {
      return this.handleDatabaseError(error, 'creating');
    }
  }
  async update(
    id: number,
    data: Partial<UpdateContractingAuthorityDto>,
  ): Promise<ContractingAuthority> {
    const authority = await this.findOne(id);

    // Se company_id è presente, recupera l'entità Company e assegnala
    if (data.company_id) {
      const company = await this.companyRepository.findOne({
        where: { company_id: data.company_id },
      });
      if (!company) {
        throw new NotFoundException(
          `Company with id ${data.company_id} not found`,
        );
      }
      authority.company = company;
      delete data.company_id;
    }

    Object.assign(authority, data);

    try {
      return await this.contractingAuthorityRepository.save(authority);
    } catch (error) {
      this.handleDatabaseError(error, 'updating');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      const result = await this.contractingAuthorityRepository.delete(id);

      if (result.affected === 0) {
        throw new NotFoundException(
          `Contracting Authority with ID ${id} not found`,
        );
      }
    } catch (error) {
      return this.handleDatabaseError(error, 'deleting');
    }
  }
  private handleDatabaseError(error: any, operation: string): never {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (error.code === '23503') {
      throw new ConflictException(
        `Cannot complete operation: the record is in use (foreign key constraint).`,
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (error.code === '23502' || error.code === '22P02') {
      throw new BadRequestException(
        `Invalid data provided while ${operation} a contracting authority.`,
      );
    }

    throw new InternalServerErrorException(
      `Unexpected error occurred while ${operation} a contracting authority.`,
    );
  }
}
