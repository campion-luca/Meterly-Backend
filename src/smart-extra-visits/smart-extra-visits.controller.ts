import { Roles } from '../common/roles.decorator';
import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { SmartExtraVisitsService } from './smart-extra-visits.service';
import { CreateSmartExtraVisitsDto } from './dto/create-smart-extra-visits.dto';
import { SmartExtraVisits } from './smart-extra-visits.entity';

@Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'OPERATOR', 'VISITOR')
@Controller('smart-extra-visits')
export class SmartExtraVisitsController {
  constructor(private readonly service: SmartExtraVisitsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateSmartExtraVisitsDto): Promise<SmartExtraVisits> {
    return this.service.create(dto);
  }
}
