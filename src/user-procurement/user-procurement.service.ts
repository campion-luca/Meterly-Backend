import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserProcurement } from './user-procurement.entity';

@Injectable()
export class UserProcurementService {
  constructor(
    @InjectRepository(UserProcurement)
    private readonly userProcurementRepository: Repository<UserProcurement>,
  ) {}

  async findAll(): Promise<UserProcurement[]> {
    return this.userProcurementRepository.find({
      relations: ['user', 'procurement'],
    });
  }

  async create(
    userId: number,
    procurementId: number,
  ): Promise<UserProcurement> {
    const newRelation = this.userProcurementRepository.create({
      user: { user_id: userId },
      procurement: { procurement_id: procurementId },
    });
    return this.userProcurementRepository.save(newRelation);
  }

  async delete(userId: number, procurementId: number): Promise<void> {
    await this.userProcurementRepository.delete({
      user: { user_id: userId },
      procurement: { procurement_id: procurementId },
    });
  }

  async findByOperator(userId: number): Promise<UserProcurement[]> {
    return this.userProcurementRepository.find({
      where: { user: { user_id: userId } },
      relations: ['procurement'],
    });
  }

  async findByContract(procurementId: number): Promise<UserProcurement[]> {
    return this.userProcurementRepository.find({
      where: { procurement: { procurement_id: procurementId } },
      relations: ['user'],
    });
  }
}
