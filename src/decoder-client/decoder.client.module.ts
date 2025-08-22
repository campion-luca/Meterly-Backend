import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'DECODER_CLIENT',
        transport: Transport.TCP,
        options: {
          host: process.env.DECODER_HOST ?? 'decoder',
          port: parseInt(process.env.DECODER_PORT ?? '4001', 10),
        },
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class DecoderClientModule {}
