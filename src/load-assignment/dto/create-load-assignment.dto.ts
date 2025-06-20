import { IsInt, IsOptional, IsDateString } from 'class-validator';

export class CreateLoadAssignmentDto {
  @IsInt()
  load: number;

  @IsInt()
  user: number;

  @IsOptional()
  @IsDateString()
  assigned_date?: string;

  @IsOptional()
  @IsDateString()
  deassigned_date?: string;
}
