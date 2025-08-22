import { Injectable } from '@nestjs/common';
import { DecodableSmartMeterFactory } from '../decoder/decodable-smart-meter.factory';
import { KeyService } from './key.service';
import { DecodedSmartMeterInfo } from '../decoder/decoded-smart-meter-info.interface';

@Injectable()
export class SmartMeterService {
  constructor(
    private readonly factory: DecodableSmartMeterFactory,
    private readonly keyService: KeyService,
  ) {}

  decodeBatch(
    data: { matricola: string; marca: string; payload: string }[],
  ): DecodedSmartMeterInfo[] {
    return data.map((item) => {
      const key = this.keyService.getKeyByMatricola(item.matricola);
      const decoder = this.factory.getDecodableSmartMeter(item.marca);
      return decoder.decodePayload(key, item.payload);
    });
  }
}
