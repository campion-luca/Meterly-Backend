import { IsNumber } from 'class-validator';

export class SetProcurementDto {
  @IsNumber()
  procurementId: number;
}
