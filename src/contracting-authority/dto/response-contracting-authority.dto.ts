import { IsString, IsOptional, IsEmail, IsNumber } from 'class-validator';

export class ResponseContractingAuthorityDto {
  @IsNumber()
  contracting_authority_id: number;

  @IsString()
  contracting_authority_name: string;

  @IsString()
  company_name: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;
}
