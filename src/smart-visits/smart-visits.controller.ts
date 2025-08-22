import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { SmartVisitsService } from './smart-visits.service';
import { CreateSmartVisitsDto } from './dto/create-smart-visits.dto';
import { Roles } from '../common/roles.decorator';
import { DecodedSmartMeterInfo } from '../decoder/dto/decoded-smart-meter-info.interface';

@Roles('SUPERADMIN', 'ADMIN', 'SUPERVISOR', 'OPERATOR', 'VISITOR')
@Controller('sync')
export class SmartVisitsController {
  constructor(private readonly service: SmartVisitsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() body: CreateSmartVisitsDto | CreateSmartVisitsDto[],
  ): Promise<DecodedSmartMeterInfo[]> {
    if (Array.isArray(body)) {
      return this.service.processAndDecode(body);
    }
    return this.service.processAndDecode([body]);
  }
}
