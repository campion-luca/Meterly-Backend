import { PartialType } from '@nestjs/mapped-types';
import { CreateUserAccessLogDto } from './create-user-access.dto';

export class UpdateUserAccessLogDto extends PartialType(
  CreateUserAccessLogDto,
) {}
