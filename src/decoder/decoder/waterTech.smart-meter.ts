import { DecodableSmartMeter } from './decodable-smart-meter.interface';
import { DecodedSmartMeterInfoWaterTech } from './decoded-smart-meter-info.interface';
import { CryptoService } from '../crypto/crypto.service';

export class DecodableSmartMeterWaterTech implements DecodableSmartMeter {
  constructor(private readonly cryptoService: CryptoService) {}

  decodePayload(key: string, payload: string): DecodedSmartMeterInfoWaterTech {
    const buffer = Buffer.from(payload, 'hex');
    const keyBuffer = Buffer.from(key, 'hex');
    return this.decode(buffer, keyBuffer);
  }

  private getIv(buffer: Buffer): Buffer {
    const manufacturer = buffer.slice(2, 10);
    const accessByte = buffer[14];

    const accessNumber = Buffer.alloc(4, accessByte);
    const ivBase = Buffer.concat([manufacturer, accessNumber]);
    const padding = Buffer.alloc(16 - ivBase.length, 0x00);
    return Buffer.concat([ivBase, padding]);
  }

  decode(buffer: Buffer, key: Buffer): DecodedSmartMeterInfoWaterTech {
    const payload = buffer.slice(5);
    const iv = this.getIv(payload);
    console.log(iv);
    const encrypted = payload.slice(18);

    const decrypted = this.cryptoService.decryptAesCbc(encrypted, key, iv);

    return this.parseDecrypted(decrypted);
  }

  private decodeWMBusDate(buf: Buffer): Date {
    if (buf.length !== 6) throw new Error('Expected 6-byte buffer');
    const seconds = buf.readUIntLE(0, 6);
    const base = new Date(Date.UTC(2000, 0, 1));
    return new Date(base.getTime() + seconds * 1000);
  }

  private parseDecrypted(decrypted: Buffer): DecodedSmartMeterInfoWaterTech {
    const aesVerification = decrypted.slice(0, 2);

    const dateDif = decrypted.slice(2, 3);
    const dateVif = decrypted.slice(3, 4);
    const dateValue = decrypted.slice(4, 10);

    const meterDate = this.decodeWMBusDate(dateValue);

    const volumeDif = decrypted.slice(10, 11);
    const volumeVif = decrypted.slice(11, 12);
    const volumeValue = decrypted.slice(12, 16);

    const alarmDif = decrypted.slice(16, 17);
    const alarmVif = decrypted.slice(17, 18);
    const alarmVife = decrypted.slice(18, 19);
    const alarmFlags = decrypted.slice(19, 21);
    const binaryString = Array.from(alarmFlags)
      .map((b) => b.toString(2).padStart(8, '0'))
      .join('');

    const versionDif = decrypted.slice(21, 22);
    const versionVif = decrypted.slice(22, 23);
    const versionVife = decrypted.slice(23, 24);
    const versionValue = decrypted.slice(24, 26);

    function hex(buf: Buffer): string {
      return Array.from(buf)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join(' ');
    }

    return {
      meterId: 'matricola',
      brand: 'marca',
      aesVerification: hex(aesVerification),
      dateDif: hex(dateDif),
      dateVif: hex(dateVif),
      dateValue: hex(dateValue),
      volumeDif: hex(volumeDif),
      volumeVif: hex(volumeVif),
      volumeValue: hex(volumeValue),
      alarmDif: hex(alarmDif),
      alarmVif: hex(alarmVif),
      alarmVife: hex(alarmVife),
      alarmFlags: binaryString,
      versionDif: hex(versionDif),
      versionVif: hex(versionVif),
      versionVife: hex(versionVife),
      versionValue: hex(versionValue),
    };
  }
}
