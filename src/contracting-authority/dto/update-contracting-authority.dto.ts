import { IsEmail, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateContractingAuthorityDto {
  @IsOptional()
  @IsString()
  contracting_authority_name?: string;

  @IsOptional()
  @IsNumber()
  company_id?: number;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
