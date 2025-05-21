import { IsOptional, IsBoolean, IsDateString } from 'class-validator';

export class UpdateEmploymentContractDto {
  @IsOptional()
  @IsDateString()
  hire_date?: string;

  @IsOptional()
  @IsDateString()
  termination_date?: string;

  @IsOptional()
  @IsBoolean()
  is_active?: boolean;
}
