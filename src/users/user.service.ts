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
import { UpdateOperatorDto } from './dto/update-operator.dto';
import { UserMasterData } from '../user-master-data/user-master-data.entity';
import { UserResponseDto } from './dto/response-operator.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(Role)
    private rolesRepository: Repository<Role>,
    @InjectRepository(UserMasterData)
    private userMasterDataRepository: Repository<UserMasterData>,
  ) {}

  async findByUsernameWithRole(username: string): Promise<User | null> {
    if (!username) {
      throw new BadRequestException('Username is required');
    }

    return this.usersRepository.findOne({
      where: { username },
      relations: ['role', 'selectedProcurement'],
    });
  }

  async findAll(options?: { relations?: string[] }): Promise<User[]> {
    return this.usersRepository.find({
      relations: options?.relations ?? [],
    });
  }

  async findByProcurementId(procurementId: number): Promise<User[]> {
    return this.usersRepository.find({
      where: {
        selectedProcurement: {
          procurement_id: procurementId,
        },
        role: {
          role_name: 'OPERATOR',
        },
      },
      relations: ['masterData', 'role', 'selectedProcurement'],
    });
  }

  async findOnlyUser(options?: {
    relations?: string[];
  }): Promise<UserResponseDto[]> {
    const users = await this.usersRepository.find({
      relations: options?.relations ?? [],
    });

    return users
      .filter((user) => user.masterData)
      .map((user) => ({
        user_id: user.user_id,
        first_name: user.masterData.first_name,
        last_name: user.masterData.last_name,
      }));
  }

  async findOne(id: number, options?: { relations?: string[] }): Promise<User> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const operator = await this.usersRepository.findOne({
      where: { user_id: id },
      relations: options?.relations ?? ['role', 'masterData'], // fallback default
    });

    if (!operator) {
      throw new NotFoundException(`Operator with ID ${id} not found`);
    }

    return operator;
  }

  async update(id: number, updateData: UpdateOperatorDto): Promise<User> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const operator = await this.usersRepository.findOne({
      where: { user_id: id },
      relations: ['masterData', 'role'],
    });

    if (!operator) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    // Verifica duplicazione username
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

    // Se c'è un role_id, aggiorna il ruolo
    if (updateData.role_id) {
      const role = await this.rolesRepository.findOne({
        where: { role_id: updateData.role_id },
      });
      if (!role) {
        throw new NotFoundException(
          `Role with ID '${updateData.role_id}' not found`,
        );
      }
      operator.role = role;
    }

    // Aggiorna i campi utente
    operator.username = updateData.username ?? operator.username;
    operator.password = updateData.password ?? operator.password;
    operator.is_active = updateData.is_active ?? operator.is_active;

    // Aggiorna i dati anagrafici
    if (!operator.masterData) {
      // se non esiste la anagrafica, la crea
      operator.masterData = this.userMasterDataRepository.create({
        user: operator,
      });
    }

    Object.assign(operator.masterData, {
      first_name: updateData.first_name ?? operator.masterData.first_name,
      last_name: updateData.last_name ?? operator.masterData.last_name,
      email: updateData.email ?? operator.masterData.email,
      phone: updateData.phone ?? operator.masterData.phone,
      country: updateData.country ?? operator.masterData.country,
      province: updateData.province ?? operator.masterData.province,
      city: updateData.city ?? operator.masterData.city,
      address: updateData.address ?? operator.masterData.address,
      street_number:
        updateData.street_number ?? operator.masterData.street_number,
    });

    return this.usersRepository.save(operator);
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

    // Recupera oggetto Role
    const role = await this.rolesRepository.findOne({
      where: { role_id: operatorData.role_id },
    });
    if (!role) {
      throw new NotFoundException(
        `Role with ID '${operatorData.role_id}' not found`,
      );
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(operatorData.password, saltRounds);
    // Crea l'utente con masterData incluso
    const user = this.usersRepository.create({
      username: operatorData.username,
      password: hashedPassword,
      user_number: operatorData.user_number,
      role,
      is_active: true,
      masterData: {
        first_name: operatorData.first_name,
        last_name: operatorData.last_name,
        email: operatorData.email,
        phone: operatorData.phone,
        country: operatorData.country,
        province: operatorData.province,
        city: operatorData.city,
        address: operatorData.address,
        street_number: operatorData.street_number,
      },
    });

    return this.usersRepository.save(user); // salva User + UserMasterData
  }

  async delete(id: number): Promise<void> {
    if (!id) {
      throw new BadRequestException('Operator ID is required');
    }

    const user = await this.usersRepository.findOne({
      where: { user_id: id },
      relations: ['masterData'],
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    if (user.masterData) {
      await this.userMasterDataRepository.delete({ user_id: id });
    }

    await this.usersRepository.delete(id);
  }

  async findByUsername(username: string): Promise<User | null> {
    if (!username) {
      throw new BadRequestException('Username is required');
    }

    return this.usersRepository.findOne({
      where: { username },
    });
  }
  async userHasProcurementAccess(
    userId: number,
    procurementId: number,
  ): Promise<boolean> {
    const user = await this.usersRepository.findOne({
      where: { user_id: userId },
      relations: ['procurements', 'procurements.procurement'],
    });

    if (!user || !user.procurements) return false;

    return user.procurements.some(
      (p) => p.procurement && p.procurement.procurement_id === procurementId,
    );
  }
  async setUserSelectedProcurement(
    userId: number,
    procurementId: number,
  ): Promise<void> {
    await this.usersRepository.update(userId, {
      selectedProcurement: { procurement_id: procurementId },
    });
  }
}
