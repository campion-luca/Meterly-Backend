import { Module } from '@nestjs/common';
import { SmartMeterModule } from './smart-meter.module';
import { DecoderRpcController } from './controller/decoder.rpc.controller';

@Module({
  imports: [SmartMeterModule],
  controllers: [DecoderRpcController],
})
export class DecoderRpcModule {}
