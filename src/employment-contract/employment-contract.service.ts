import {
  Injectable,
  NotFoundException,
  BadRequestException,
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

  async findAll(): Promise<EmploymentContract[]> {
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
      throw new NotFoundException(`Contract ID ${id} not found`);
    }

    return contract;
  }

  async create(dto: CreateEmploymentContractDto): Promise<EmploymentContract> {
    const user = await this.userRepo.findOne({
      where: { user_id: dto.user_id },
    });

    if (!user) {
      throw new BadRequestException(`User ID ${dto.user_id} not found`);
    }

    const contract = this.contractRepo.create({
      ...dto,
      user,
    });

    return this.contractRepo.save(contract);
  }

  async update(
    id: number,
    dto: UpdateEmploymentContractDto,
  ): Promise<EmploymentContract> {
    const contract = await this.findOne(id);
    Object.assign(contract, dto);
    return this.contractRepo.save(contract);
  }

  async delete(id: number): Promise<void> {
    const result = await this.contractRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Contract ID ${id} not found`);
    }
  }
}
