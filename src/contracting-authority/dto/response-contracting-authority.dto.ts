import { IsString, IsOptional, IsEmail } from 'class-validator';

export class ResponseContractingAuthorityDto {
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
