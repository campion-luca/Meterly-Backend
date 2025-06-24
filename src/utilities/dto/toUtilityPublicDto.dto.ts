import { Utility } from '../utenze.entity';
import { UtilityPublicDto } from './response-utilities.dto';

export function toUtilityPublicDto(entity: Utility): UtilityPublicDto {
  return {
    authority_id: entity.authority_id,
    billing_period: entity.billing_period,
    zone_code: entity.zone_code,
    route_code: entity.route_code,
    user_code: entity.user_code,
    locality: entity.locality,
    district: entity.district,
    postal_code: entity.postal_code,
    province: entity.province,
    address: entity.address,
    street_number: entity.street_number,
    street_number_extension: entity.street_number_extension,
    company_name: entity.company_name,
    utility_notes: entity.utility_notes,
    meter_serial_number: entity.meter_serial_number,
    location_notes: entity.location_notes,
    utility_accessibility: entity.utility_accessibility,
    pdr_pod_pdc: entity.pdr_pod_pdc,
    previous_reading_date: entity.previous_reading_date?.toISOString(),
    previous_reading_value: entity.previous_reading_value,
    previous_consumption: entity.previous_consumption,
    lower_consumption_parameter: entity.lower_consumption_parameter,
    upper_consumption_parameter: entity.upper_consumption_parameter,
    authority_latitude: entity.authority_latitude,
    authority_longitude: entity.authority_longitude,
    self_reading_code: entity.self_reading_code,
    photo_basename: entity.photo_basename,
    meter_type: entity.meter_type,
    phone_contact_1: entity.phone_contact_1,
    phone_contact_2: entity.phone_contact_2,
    email_contact: entity.email_contact,
    contract_code: entity.contract_code,
  };
}
