import { Injectable } from '@nestjs/common';

@Injectable()
export class KeyService {
  private readonly keyMap: Record<string, string> = {
    '123456': 'e78130803cba48566ee6590d969d5445',
    '654321': '198D231C956C34DA724F1BDE2A14B4AC',
  };

  getKeyByMatricola(matricola: string): string {
    const key = this.keyMap[matricola];
    if (!key)
      throw new Error(`Chiave non trovata per la matricola ${matricola}`);
    return key;
  }
}
