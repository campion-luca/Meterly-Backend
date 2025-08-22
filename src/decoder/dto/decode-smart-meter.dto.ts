import { IsString } from 'class-validator';

export class DecodeSmartMeterDto {
  @IsString()
  matricola: string;

  @IsString()
  marca: string;

  @IsString()
  payload: string;
}
