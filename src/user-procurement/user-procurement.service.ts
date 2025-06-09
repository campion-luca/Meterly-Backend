import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserProcurement } from './user-procurement.entity';
import { User } from '../users/user.entity';
import { Procurement } from '../procurement/procurement.entity';

@Injectable()
export class UserProcurementService {
  constructor(
    @InjectRepository(UserProcurement)
    private readonly userProcurementRepository: Repository<UserProcurement>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Procurement)
    private readonly procurementRepository: Repository<Procurement>,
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
    const user = await this.userRepository.findOneBy({ user_id: userId });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const procurement = await this.procurementRepository.findOneBy({
      procurement_id: procurementId,
    });
    if (!procurement) {
      throw new NotFoundException(
        `Procurement with ID ${procurementId} not found`,
      );
    }

    // 🔍 Verifica se esiste già una relazione user-procurement
    const existing = await this.userProcurementRepository.findOne({
      where: {
        user: { user_id: userId },
        procurement: { procurement_id: procurementId },
      },
      relations: ['user', 'procurement'],
    });

    if (existing) {
      throw new ConflictException(
        `User ${userId} is already associated with procurement ${procurementId}`,
      );
    }

    // ✅ Crea la nuova relazione
    const newRelation = this.userProcurementRepository.create({
      user,
      procurement,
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
      where: {
        user: { user_id: userId },
      },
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
