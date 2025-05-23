import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsDateString,
  Length,
} from 'class-validator';

export class CreateAutoletturaDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 20)
  matricola: string;

  @IsNumber()
  lettura: number;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  costruttore: string;

  @IsDateString()
  datavisita: Date;
}
