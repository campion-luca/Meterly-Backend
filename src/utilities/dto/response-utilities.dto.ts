import {
  IsString,
  IsOptional,
  IsNumber,
  IsDateString,
  IsLatitude,
  IsLongitude,
  IsEmail,
} from 'class-validator';

export class UtilityPublicDto {
  @IsString()
  authority_id: string;

  @IsString()
  billing_period: string;

  @IsOptional()
  @IsString()
  zone_code?: string;

  @IsOptional()
  @IsString()
  route_code?: string;

  @IsString()
  user_code: string;

  @IsString()
  locality: string;

  @IsOptional()
  @IsString()
  district?: string;

  @IsOptional()
  @IsString()
  postal_code?: string;

  @IsOptional()
  @IsString()
  province?: string;

  @IsString()
  address: string;

  @IsString()
  street_number: string;

  @IsOptional()
  @IsString()
  street_number_extension?: string;

  @IsString()
  company_name: string;

  @IsOptional()
  @IsString()
  utility_notes?: string;

  @IsString()
  meter_serial_number: string;

  @IsOptional()
  @IsString()
  location_notes?: string;

  @IsOptional()
  @IsString()
  utility_accessibility?: string;

  @IsOptional()
  @IsString()
  pdr_pod_pdc?: string;

  @IsOptional()
  @IsDateString()
  previous_reading_date?: string;

  @IsOptional()
  @IsString()
  previous_reading_value?: string;

  @IsOptional()
  @IsNumber()
  previous_consumption?: number;

  @IsOptional()
  @IsNumber()
  lower_consumption_parameter?: number;

  @IsOptional()
  @IsNumber()
  upper_consumption_parameter?: number;

  @IsOptional()
  @IsLatitude()
  authority_latitude?: number;

  @IsOptional()
  @IsLongitude()
  authority_longitude?: number;

  @IsOptional()
  @IsString()
  self_reading_code?: string;

  @IsOptional()
  @IsString()
  photo_basename?: string;

  @IsOptional()
  @IsString()
  meter_type?: string;

  @IsOptional()
  @IsString()
  phone_contact_1?: string;

  @IsOptional()
  @IsString()
  phone_contact_2?: string;

  @IsOptional()
  @IsEmail()
  email_contact?: string;

  @IsOptional()
  @IsString()
  contract_code?: string;
}
