import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoadAssignment } from './load-assignment.entity';

@Injectable()
export class LoadAssignmentService {
  constructor(
    @InjectRepository(LoadAssignment)
    private readonly loadAssignmentRepository: Repository<LoadAssignment>,
  ) {}

  async findAll(): Promise<LoadAssignment[]> {
    return this.loadAssignmentRepository.find({
      relations: ['load', 'operator'],
    });
  }

  async findOne(id: number): Promise<LoadAssignment> {
    const assignment = await this.loadAssignmentRepository.findOne({
      where: { assignment_id: id },
      relations: ['load', 'operator'],
    });
    if (!assignment) {
      throw new NotFoundException(`LoadAssignment ${id} not found`);
    }
    return assignment;
  }

  async create(data: Partial<LoadAssignment>): Promise<LoadAssignment> {
    const newAssignment = this.loadAssignmentRepository.create(data);
    return this.loadAssignmentRepository.save(newAssignment);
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
