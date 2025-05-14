import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Operator } from './operators.entity';
import { CreateOperatorDto } from './dto/create-operator.dto';
import { Role } from '../roles/roles.entity';

@Injectable()
export class OperatorsService {
  constructor(
    @InjectRepository(Operator)
    private usersRepository: Repository<Operator>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
  ) {}

  async findByUsernameWithRole(username: string): Promise<Operator | null> {
    if (!username) {
      throw new BadRequestException('Username is required');
    }

    return this.usersRepository.findOne({
      where: { username },
      relations: ['role'],
    });
  }

  async findAll(): Promise<Operator[]> {
    return this.usersRepository.find({ relations: ['role'] });
  }

  async findOne(id: string): Promise<Operator> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const operator = await this.usersRepository.findOne({
      where: { operator_id: id },
      relations: ['role'],
    });

    if (!operator) {
      throw new NotFoundException(`Operator with ID ${id} not found`);
    }

    return operator;
  }

  async create(operatorData: CreateOperatorDto): Promise<Operator> {
    // Verifica obbligatoria campi primari
    if (!operatorData.operator_id) {
      throw new BadRequestException('Operator ID is required');
    }

    // Check esistenza operator_id
    const existingId = await this.usersRepository.findOne({
      where: { operator_id: operatorData.operator_id },
    });
    if (existingId) {
      throw new ConflictException(
        `Operator with ID '${operatorData.operator_id}' already exists`,
      );
    }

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
      operator_id: operatorData.operator_id,
      first_name: operatorData.first_name,
      last_name: operatorData.last_name,
      username: operatorData.username,
      password: operatorData.password,
      email: operatorData.email,
      phone: operatorData.phone,
      role: role, // Qui passiamo oggetto completo Role
    });

    return this.usersRepository.save(operator);
  }

  async update(id: string, updateData: Partial<Operator>): Promise<Operator> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const operator = await this.findOne(id);

    if (updateData.username) {
      const usernameExists = await this.usersRepository.findOne({
        where: { username: updateData.username },
      });

      if (usernameExists && usernameExists.operator_id !== id) {
        throw new ConflictException(
          `Username '${updateData.username}' already exists`,
        );
      }
    }

    Object.assign(operator, updateData);
    return this.usersRepository.save(operator);
  }

  async delete(id: string): Promise<void> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const result = await this.usersRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException(`Operator with ID ${id} not found`);
    }
  }

  async findByUsername(username: string): Promise<Operator | null> {
    if (!username) {
      throw new BadRequestException('Username is required');
    }

    return this.usersRepository.findOne({
      where: { username },
    });
  }
}
