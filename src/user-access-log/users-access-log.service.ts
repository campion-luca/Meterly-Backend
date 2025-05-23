import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserAccessLog } from './user-access-log.entity';
import { CreateUserAccessLogDto } from './dto/create-user-access.dto';
import { UpdateUserAccessLogDto } from './dto/update-user-access.dto';
import { User } from '../users/user.entity';

@Injectable()
export class UserAccessLogService {
  constructor(
    @InjectRepository(UserAccessLog)
    private accessLogRepository: Repository<UserAccessLog>,

    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(dto: CreateUserAccessLogDto) {
    const user = await this.userRepository.findOneBy({ user_id: dto.userId });
    if (!user) throw new Error('User not found');

    const accessLog = this.accessLogRepository.create({
      user,
      accessDate: dto.accessDate,
    });

    return this.accessLogRepository.save(accessLog);
  }
  findAll() {
    return this.accessLogRepository.find({ relations: ['user'] });
  }

  findOne(id: number) {
    return this.accessLogRepository.findOne({
      where: { accessLogId: id },
      relations: ['user'],
    });
  }

  async update(id: number, dto: UpdateUserAccessLogDto) {
    const accessLog = await this.accessLogRepository.findOne({
      where: { accessLogId: id },
      relations: ['user'],
    });

    if (!accessLog) {
      throw new Error('Access log not found');
    }

    // Se è presente un nuovo userId, carica l'utente
    if (dto.userId) {
      const user = await this.userRepository.findOneBy({ user_id: dto.userId });
      if (!user) throw new Error('User not found');
      accessLog.user = user;
    }

    // Se è presente una nuova data, aggiorna
    if (dto.accessDate) {
      accessLog.accessDate = dto.accessDate;
    }

    return this.accessLogRepository.save(accessLog);
  }

  remove(id: number) {
    return this.accessLogRepository.delete(id);
  }
}
