import { PartialType } from '@nestjs/mapped-types';
import { CreateUserOperationLogDto } from './create-user-operation-log.dto';

export class UpdateUserOperationLogDto extends PartialType(
  CreateUserOperationLogDto,
) {}
