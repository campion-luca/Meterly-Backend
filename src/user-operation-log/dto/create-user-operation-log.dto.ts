import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateUserOperationLogDto {
  @IsInt()
  userId: number;

  @IsString()
  operationType: string;

  @IsOptional()
  @IsString()
  operationDescription?: string;

  @IsOptional()
  operationDate?: Date;

  @IsOptional()
  @IsString()
  targetTable?: string;

  @IsOptional()
  @IsInt()
  targetRecordId?: number;
}
