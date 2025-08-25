import { DecodableSmartMeter } from './decodable-smart-meter.interface';
import { DecodedSmartMeterInfoMaddalena } from './decoded-smart-meter-info.interface';
import { CryptoService } from '../crypto/crypto.service';

export class DecodableSmartMeterMaddalena implements DecodableSmartMeter {
  constructor(private readonly cryptoService: CryptoService) {}

  decodePayload(key: string, payload: string): DecodedSmartMeterInfoMaddalena {
    const buffer = Buffer.from(payload, 'hex');
    const keyBuffer = Buffer.from(key, 'hex');
    return this.decode(buffer, keyBuffer);
  }

  decode(buffer: Buffer, key: Buffer): DecodedSmartMeterInfoMaddalena {
    const payload = buffer.slice(5);
    const endOfUseful = payload.indexOf(0xff);
    const usefulPayload = payload.slice(0, endOfUseful);

    const encrypted = usefulPayload.slice(-32);
    const iv = this.getIv(usefulPayload);

    const decrypted = this.cryptoService.decryptAesCbc(encrypted, key, iv);
    return this.parseDecrypted(decrypted);
  }

  private getIv(buffer: Buffer): Buffer {
    const manufacturer = buffer.slice(2, 10);
    const accessByte = buffer[11];

    const accessNumber = Buffer.alloc(4, accessByte);
    const ivBase = Buffer.concat([manufacturer, accessNumber]);
    const padding = Buffer.alloc(16 - ivBase.length, 0x00);
    return Buffer.concat([ivBase, padding]);
  }

  private decodeWMBusDate(buf: Buffer): Date {
    if (buf.length !== 4) throw new Error('Expected 4-byte buffer');
    const seconds = buf.readUIntLE(0, 4);
    const base = new Date(Date.UTC(2000, 0, 1));
    return new Date(base.getTime() + seconds * 1000);
  }

  private parseDecrypted(decrypted: Buffer): DecodedSmartMeterInfoMaddalena {
    const aesVerification = decrypted.slice(0, 2);
    const volumeDif = decrypted.slice(2, 3);
    const volumeVif = decrypted.slice(3, 4);
    const volumeValue = decrypted.slice(4, 8);

    const volume = volumeValue.readUIntLE(0, 4);

    const dateDif = decrypted.slice(8, 9);
    const dateVif = decrypted.slice(9, 10);
    const dateValue = decrypted.slice(10, 14);

    const alarmDif = decrypted.slice(14, 15);
    const alarmVif = decrypted.slice(15, 16);
    const alarmVife = decrypted.slice(16, 17);
    const alarmFlags = decrypted.slice(17, 21);
    const binaryString = Array.from(alarmFlags)
      .map((b) => b.toString(2).padStart(8, '0'))
      .join('');

    const periodicVolumeDif = decrypted.slice(21, 22);
    const periodicVolumeVif = decrypted.slice(22, 23);
    const periodicVolumeValue = decrypted.slice(23, 27);

    const periodicDateDif = decrypted.slice(27, 28);
    const periodicDateVif = decrypted.slice(28, 29);
    const periodicDateValue = decrypted.slice(29, 31);

    function hex(buf: Buffer): string {
      return Array.from(buf)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join(' ');
    }

    return {
      meterId: 'matricola',
      brand: 'marca',
      aesVerification: hex(aesVerification),
      volumeDif: hex(volumeDif),
      volumeVif: hex(volumeVif),
      volumeValue: volume,
      dateDif: hex(dateDif),
      dateVif: hex(dateVif),
      dateValue: hex(dateValue),
      alarmDif: hex(alarmDif),
      alarmVif: hex(alarmVif),
      alarmVife: hex(alarmVife),
      alarmFlags: binaryString,
      periodicVolumeDif: hex(periodicVolumeDif),
      periodicVolumeVif: hex(periodicVolumeVif),
      periodicVolumeValue: hex(periodicVolumeValue),
      periodicDateDif: hex(periodicDateDif),
      periodicDateVif: hex(periodicDateVif),
      periodicDateValue: hex(periodicDateValue),
    };
  }
}
