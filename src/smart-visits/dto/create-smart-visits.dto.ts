import {
  IsString,
  IsInt,
  Length,
  MaxLength,
  IsOptional,
  IsDate,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSmartVisitsDto {
  @IsString()
  @Length(1, 20)
  brand: string;

  @IsString()
  @Length(1, 20)
  serial_number: string;

  @IsString()
  @MaxLength(512)
  payload: string;

  @Type(() => Date)
  @IsDate()
  reading_timestamp: Date;

  @IsOptional()
  @Type(() => Date)
  @IsDate()
  sync_timestamp?: Date;

  @IsInt()
  utility_id: number;
}
