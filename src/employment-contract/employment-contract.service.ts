import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmploymentContract } from './employment-contract.entity';
import { CreateEmploymentContractDto } from './dto/create-employment-contract.dto';
import { UpdateEmploymentContractDto } from './dto/update-employment-contract.dto';
import { User } from '../users/user.entity';

@Injectable()
export class EmploymentContractService {
  constructor(
    @InjectRepository(EmploymentContract)
    private contractRepo: Repository<EmploymentContract>,
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  async deactivateExpiredContracts(): Promise<void> {
    await this.contractRepo
      .createQueryBuilder()
      .update(EmploymentContract)
      .set({ is_active: false })
      .where('termination_date IS NOT NULL')
      .andWhere('termination_date < CURRENT_DATE')
      .andWhere('is_active = true')
      .execute();
  }

  async findAll(): Promise<EmploymentContract[]> {
    await this.deactivateExpiredContracts();
    return this.contractRepo.find({
      relations: ['user', 'user.masterData'],
    });
  }

  async findOne(id: number): Promise<EmploymentContract> {
    const contract = await this.contractRepo.findOne({
      where: { employment_contract_id: id },
      relations: ['user'],
    });

    if (!contract) {
      throw new NotFoundException(
        `Employment Contract with ID ${id} not found`,
      );
    }

    return contract;
  }

  async create(dto: CreateEmploymentContractDto): Promise<EmploymentContract> {
    const user = await this.userRepo.findOne({
      where: { user_id: dto.user_id },
    });

    if (!user) {
      throw new BadRequestException(`User with ID ${dto.user_id} not found`);
    }

    const contract = this.contractRepo.create({
      ...dto,
      user,
    });

    try {
      return await this.contractRepo.save(contract);
    } catch (error) {
      this.handleDatabaseError(error, 'creating');
    }
  }

  async update(
    id: number,
    dto: UpdateEmploymentContractDto,
  ): Promise<EmploymentContract> {
    const contract = await this.findOne(id);
    Object.assign(contract, dto);

    try {
      return await this.contractRepo.save(contract);
    } catch (error) {
      this.handleDatabaseError(error, 'updating');
    }
  }

  async delete(id: number): Promise<void> {
    try {
      const result = await this.contractRepo.delete(id);

      if (result.affected === 0) {
        throw new NotFoundException(
          `Employment Contract with ID ${id} not found`,
        );
      }
    } catch (error) {
      return this.handleDatabaseError(error, 'deleting');
    }
  }
  private handleDatabaseError(error: unknown, action: string): never {
    if (this.isDatabaseError(error)) {
      const code = error.code;

      if (code === '23503') {
        throw new ConflictException(
          `Cannot complete operation: record is still referenced.`,
        );
      }

      if (code === '23502' || code === '22P02') {
        throw new BadRequestException(
          `Invalid data provided while ${action} an employment contract.`,
        );
      }
    }

    throw new InternalServerErrorException(
      `Unexpected error while ${action} an employment contract.`,
    );
  }

  private isDatabaseError(error: unknown): error is { code: string } {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      typeof (error as Record<string, unknown>).code === 'string'
    );
  }
}
