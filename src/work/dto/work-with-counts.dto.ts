import {
  IsString,
  IsBoolean,
  IsDateString,
  IsOptional,
  IsNumber,
} from 'class-validator';

export class WorkWithCountsDto {
  @IsString()
  work_name: string;

  @IsOptional()
  @IsDateString()
  start_date?: string;

  @IsOptional()
  @IsDateString()
  end_date?: string;

  @IsString()
  frequency: string;

  @IsBoolean()
  is_active: boolean;

  @IsOptional()
  counts: {
    [state_code: string]: number;
  };

  @IsNumber()
  total: number;
}
