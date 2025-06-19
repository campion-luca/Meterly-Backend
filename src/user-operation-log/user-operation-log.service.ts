import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserOperationLog } from './user-operation-log.entity';
import { CreateUserOperationLogDto } from './dto/create-user-operation-log.dto';
import { UpdateUserOperationLogDto } from './dto/update-user-operation-log.dto';
import { User } from '../users/user.entity';

@Injectable()
export class UserOperationLogService {
  constructor(
    @InjectRepository(UserOperationLog)
    private readonly operationRepo: Repository<UserOperationLog>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(dto: CreateUserOperationLogDto) {
    const user = await this.userRepo.findOneBy({ user_id: dto.userId });
    if (!user) throw new Error('User not found');

    const log = this.operationRepo.create({
      user,
      operationType: dto.operationType,
      operationDescription: dto.operationDescription,
      operationDate: dto.operationDate,
      targetTable: dto.targetTable,
      targetRecordId: dto.targetRecordId,
    });

    return this.operationRepo.save(log);
  }

  findAll() {
    return this.operationRepo.find({ relations: ['user'] });
  }

  findOne(id: number) {
    return this.operationRepo.findOne({
      where: { operationLogId: id },
      relations: ['user'],
    });
  }

  async update(id: number, dto: UpdateUserOperationLogDto) {
    const log = await this.operationRepo.findOne({
      where: { operationLogId: id },
      relations: ['user'],
    });
    if (!log) throw new Error('Operation log not found');

    if (dto.userId) {
      const user = await this.userRepo.findOneBy({ user_id: dto.userId });
      if (!user) throw new Error('User not found');
      log.user = user;
    }

    Object.assign(log, dto);

    return this.operationRepo.save(log);
  }

  remove(id: number) {
    return this.operationRepo.delete(id);
  }

  async logOperation({
    userId,
    operationType,
    operationDescription,
    targetTable,
    targetRecordId,
  }: {
    userId: number;
    operationType: string;
    operationDescription?: string;
    targetTable?: string;
    targetRecordId?: number;
  }) {
    const user = await this.userRepo.findOneBy({ user_id: userId });
    if (!user) throw new Error('User not found');

    const log = this.operationRepo.create({
      user,
      operationType,
      operationDescription,
      targetTable,
      targetRecordId,
    });

    return this.operationRepo.save(log);
  }
}
