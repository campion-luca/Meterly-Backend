import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';

export class CreateContractingAuthorityDto {
  @IsString()
  contracting_authority_name: string;

  @IsNumber()
  company_id: number;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}

