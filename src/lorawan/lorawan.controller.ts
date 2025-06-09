import { Controller, Post, Body, Headers } from '@nestjs/common';

@Controller('lorawan')
export class TtsWebhookController {
  @Post('uplink')
  handleUplink(@Body() body: any, @Headers() headers: any) {
    console.log('✅ Ricevuto uplink da TTS:');
    console.log(JSON.stringify(body, null, 2));

    try {
      const deviceId = body?.end_device_ids?.device_id;
      const devEUI = body?.end_device_ids?.dev_eui;
      const payload = body?.uplink_message?.decoded_payload;
      const rssi = body?.uplink_message?.rx_metadata?.[0]?.rssi;

      console.log(`📡 Device: ${deviceId} (${devEUI})`);
      console.log(`📶 RSSI: ${rssi} dBm`);

      if (!payload) {
        console.warn('⚠️ Nessun decoded_payload disponibile.');
        return { status: 'no payload' };
      }

      if ('TempC_DS' in payload) {
        // Sensore temperatura
        console.log('🌡️ Payload Sensore Temperatura:');
        console.log(`🔸 TempC_DS: ${payload.TempC_DS} °C`);
        console.log(`🔸 TempC_SHT: ${payload.TempC_SHT} °C`);
        console.log(`🔸 Umidità: ${payload.Hum_SHT} %`);
        console.log(`🔋 Batteria: ${payload.BatV} V`);
      } else if ('Lettura: ' in payload) {
        // Contatore acqua
        console.log('💧 Payload Contatore Acqua:');
        console.log(`🔸 Lettura: ${payload["Lettura: "]}`);
        console.log(`🔸 Flusso Inverso: ${payload["Flusso Inverso"]}`);
        console.log('🧩 Stati Binari:');
        console.table(payload["Stati Binari: "]);
      } else {
        console.warn('❓ Tipo di payload non riconosciuto');
        console.log(payload);
      }

      return { status: 'ok' };
    } catch (err) {
      console.error('❌ Errore nel parsing uplink:', err);
      return { status: 'error', message: 'Parsing error' };
    }
  }
}
