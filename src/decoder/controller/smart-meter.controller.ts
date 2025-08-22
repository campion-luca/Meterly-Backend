import {
  Controller,
  Put,
  Body,
  UsePipes,
  ValidationPipe,
  ParseArrayPipe,
} from '@nestjs/common';
import { SmartMeterService } from '../service/smart-meter.service';
import { DecodedSmartMeterInfo } from '../decoder/decoded-smart-meter-info.interface';
import { DecodeSmartMeterDto } from '../dto/decode-smart-meter.dto';

@Controller('smart-meter')
export class SmartMeterController {
  constructor(private readonly smartMeterService: SmartMeterService) {}

  @Put('/decode')
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  decodeSmartMeters(
    @Body(new ParseArrayPipe({ items: DecodeSmartMeterDto }))
    items: DecodeSmartMeterDto[],
  ): DecodedSmartMeterInfo[] {
    return this.smartMeterService.decodeBatch(items);
  }
}
