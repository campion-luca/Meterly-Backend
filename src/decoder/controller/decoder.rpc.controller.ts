import {
  Controller,
  UsePipes,
  ValidationPipe,
  ParseArrayPipe,
} from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { DecodeSmartMeterDto } from '../dto/decode-smart-meter.dto';
import { SmartMeterService } from '../service/smart-meter.service';

@Controller()
export class DecoderRpcController {
  constructor(private readonly svc: SmartMeterService) {}

  @MessagePattern({ cmd: 'decode' })
  @UsePipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  )
  decodeBatch(
    @Payload(new ParseArrayPipe({ items: DecodeSmartMeterDto }))
    items: DecodeSmartMeterDto[],
  ) {
    return this.svc.decodeBatch(items);
  }
}
