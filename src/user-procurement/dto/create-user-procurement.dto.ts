import { IsInt, IsPositive } from 'class-validator';

export class CreateUserProcurementDto {
  @IsInt()
  @IsPositive()
  operatorId: number;

  @IsInt()
  @IsPositive()
  procurementId: number;
}
