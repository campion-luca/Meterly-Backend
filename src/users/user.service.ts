import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { CreateOperatorDto } from './dto/create-operator.dto';
import { Role } from '../roles/roles.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
  ) {}

  async findByUsernameWithRole(username: string): Promise<User | null> {
    if (!username) {
      throw new BadRequestException('Username is required');
    }

    return this.usersRepository.findOne({
      where: { username },
      relations: ['role'],
    });
  }

  async findAll(options?: { relations?: string[] }): Promise<User[]> {
    return this.usersRepository.find({
      relations: options?.relations ?? [],
    });
  }

  async findOne(id: number): Promise<User> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const operator = await this.usersRepository.findOne({
      where: { user_id: id },
      relations: ['role'],
    });

    if (!operator) {
      throw new NotFoundException(`Operator with ID ${id} not found`);
    }

    return operator;
  }

  async create(operatorData: CreateOperatorDto): Promise<User> {
    // Check esistenza username
    const existingUsername = await this.usersRepository.findOne({
      where: { username: operatorData.username },
    });
    if (existingUsername) {
      throw new ConflictException(
        `Username '${operatorData.username}' already exists`,
      );
    }

    // Recupera oggetto Role completo dal role_id
    const role = await this.rolesRepository.findOne({
      where: { role_id: operatorData.role_id },
    });
    if (!role) {
      throw new NotFoundException(
        `Role with ID '${operatorData.role_id}' not found`,
      );
    }

    // Creazione operatore con oggetto Role completo
    const operator = this.usersRepository.create({
      username: operatorData.username,
      password: operatorData.password,
      role: role, // Qui passiamo oggetto completo Role
    });

    return this.usersRepository.save(operator);
  }

  async update(id: number, updateData: Partial<User>): Promise<User> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const operator = await this.findOne(id);

    if (updateData.username) {
      const usernameExists = await this.usersRepository.findOne({
        where: { username: updateData.username },
      });

      if (usernameExists && usernameExists.user_id !== id) {
        throw new ConflictException(
          `Username '${updateData.username}' already exists`,
        );
      }
    }

    Object.assign(operator, updateData);
    return this.usersRepository.save(operator);
  }

  async delete(id: number): Promise<void> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const result = await this.usersRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Operator with ID ${id} not found`);
    }
  }

  async findByUsername(username: string): Promise<User | null> {
    if (!username) {
      throw new BadRequestException('Username is required');
    }

    return this.usersRepository.findOne({
      where: { username },
    });
  }
}
