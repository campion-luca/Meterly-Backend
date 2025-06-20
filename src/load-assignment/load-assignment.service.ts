import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoadAssignment } from './load-assignment.entity';
import { CreateLoadAssignmentDto } from './dto/create-load-assignment.dto';
import { Load } from '../loads/loads.entity';
import { User } from '../users/user.entity';

@Injectable()
export class LoadAssignmentService {
  constructor(
    @InjectRepository(LoadAssignment)
    private readonly loadAssignmentRepository: Repository<LoadAssignment>,

    @InjectRepository(Load)
    private readonly loadRepository: Repository<Load>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async findAll(): Promise<LoadAssignment[]> {
    return this.loadAssignmentRepository.find({
      relations: ['load', 'user'],
    });
  }

  async findOne(id: number): Promise<LoadAssignment> {
    const assignment = await this.loadAssignmentRepository.findOne({
      where: { assignment_id: id },
      relations: ['load', 'user'],
    });
    if (!assignment) {
      throw new NotFoundException(`LoadAssignment ${id} not found`);
    }
    return assignment;
  }

  async create(data: CreateLoadAssignmentDto): Promise<LoadAssignment> {
    const load = await this.loadRepository.findOne({
      where: { load_id: data.load },
    });

    if (!load) {
      throw new NotFoundException(`Load with ID ${data.load} not found`);
    }

    const user = await this.userRepository.findOne({
      where: { user_id: data.user },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${data.user} not found`);
    }

    const assignment = this.loadAssignmentRepository.create({
      load,
      user,
      assigned_date: data.assigned_date,
      deassigned_date: data.deassigned_date,
    });

    return await this.loadAssignmentRepository.save(assignment);
  }

  async update(
    id: number,
    data: Partial<LoadAssignment>,
  ): Promise<LoadAssignment> {
    await this.loadAssignmentRepository.update(id, data);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.loadAssignmentRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`LoadAssignment ${id} not found`);
    }
  }
}
