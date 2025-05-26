import { IsString } from 'class-validator';

export class ResponseUserProcurementDto {
  @IsString()
  name: string;

  @IsString()
  surname: string;

  @IsString()
  matricola: string;
}
