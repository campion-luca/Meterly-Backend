import { IsString, IsOptional, IsDateString, IsNumber } from 'class-validator';

export class UpdateProcurementDto {
  @IsOptional()
  @IsString()
  procurement_name?: string;

  @IsOptional()
  @IsNumber()
  contracting_authority_id?: number;

  @IsOptional()
  @IsDateString()
  start_date?: string;

  @IsOptional()
  @IsDateString()
  end_date?: string;

  @IsOptional()
  @IsString()
  description?: string;
}
