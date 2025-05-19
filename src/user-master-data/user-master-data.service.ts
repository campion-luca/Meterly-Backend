import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserMasterData } from './user-master-data.entity';
import { CreateUserMasterDataDto } from './dto/create-user-master-data.dto';
import { UpdateUserMasterDataDto } from './dto/update-user-master-data.dto';
import { User } from '../users/user.entity';

@Injectable()
export class UserMasterDataService {
  constructor(
    @InjectRepository(UserMasterData)
    private mdRepository: Repository<UserMasterData>,

    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<UserMasterData[]> {
    return this.mdRepository.find({ relations: ['user'] });
  }

  async findOne(user_id: number): Promise<UserMasterData> {
    const record = await this.mdRepository.findOne({
      where: { user_id },
      relations: ['user'],
    });
    if (!record) {
      throw new NotFoundException(`Master data for user ${user_id} not found`);
    }
    return record;
  }

  async create(data: CreateUserMasterDataDto): Promise<UserMasterData> {
    const user = await this.userRepository.findOne({
      where: { user_id: data.user_id },
    });
    if (!user) {
      throw new BadRequestException(`User ${data.user_id} not found`);
    }

    const md = this.mdRepository.create({ ...data, user });
    return this.mdRepository.save(md);
  }

  async update(
    user_id: number,
    data: UpdateUserMasterDataDto,
  ): Promise<UserMasterData> {
    const md = await this.findOne(user_id);
    Object.assign(md, data);
    return this.mdRepository.save(md);
  }

  async delete(user_id: number): Promise<void> {
    const result = await this.mdRepository.delete(user_id);
    if (result.affected === 0) {
      throw new NotFoundException(`Master data for user ${user_id} not found`);
    }
  }
}
