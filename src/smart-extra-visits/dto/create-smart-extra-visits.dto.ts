import { Type } from 'class-transformer';
import {
  IsString,
  Length,
  MaxLength,
  IsDate,
  IsOptional,
} from 'class-validator';

export class CreateSmartExtraVisitsDto {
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
}
