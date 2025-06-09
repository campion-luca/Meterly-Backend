import { Module } from '@nestjs/common';
import { TtsWebhookController } from './lorawan.controller';

@Module({
  controllers: [TtsWebhookController],
})
export class TtsWebhookModule {}
