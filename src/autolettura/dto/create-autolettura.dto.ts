import { IsString, IsNotEmpty, IsDateString, Length } from 'class-validator';

export class CreateAutoletturaDto {
  @IsString()
  @IsNotEmpty()
  @Length(1, 20)
  matricola: string;

  @IsString()
  lettura: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 100)
  costruttore: string;

  @IsDateString()
  datavisita: Date;
}
