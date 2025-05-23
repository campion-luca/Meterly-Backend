import { IsInt, IsOptional } from 'class-validator';

export class CreateUserAccessLogDto {
  @IsInt()
  userId: number;

  @IsOptional()
  accessDate?: Date;
}
