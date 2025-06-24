import {
  IsString,
  IsNumber,
  IsBoolean,
  IsDateString,
  IsOptional,
} from 'class-validator';

export class LoadWithCountsDto {
  @IsNumber()
  load_id: number;

  @IsString()
  load_name: string;

  @IsDateString()
  load_date: string;

  @IsNumber()
  quantity: number;

  @IsBoolean()
  is_active: boolean;

  @IsOptional()
  counts: {
    [key: string]: number;
  };

  @IsNumber()
  total: number;
}
