import {
  Injectable,
  ConflictException,
  NotFoundException,
  Inject,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Repository } from 'typeorm';
import { SmartVisits } from './smart-visits.entity';
import { Utility } from '../utilities/utenze.entity';
import { CreateSmartVisitsDto } from './dto/create-smart-visits.dto';
import { firstValueFrom, timeout } from 'rxjs';
import { DecodedSmartMeterInfo } from '../decoder/dto/decoded-smart-meter-info.interface';
import { QueryFailedError } from 'typeorm';
import type { DatabaseError } from 'pg-protocol';

type WithDriverError = { driverError?: DatabaseError };
type DecodedAny = Record<string, any>;

function extractDecodedFieldsRaw(d: DecodedAny) {
  return {
    decoded_timestamp:
      d.dateValue === undefined || d.dateValue === null
        ? null
        : String(d.dateValue),
    decoded_reading:
      d.volumeValue === undefined || d.volumeValue === null
        ? null
        : String(d.volumeValue),
  };
}

function getPgCode(e: unknown): string | undefined {
  if (e instanceof QueryFailedError) {
    const de = (e as WithDriverError).driverError;
    return de?.code; // es. '23505', '22001', ecc.
  }
  return undefined;
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

const BATCH_SIZE = 300;
const RPC_TIMEOUT_MS = 10_000; // ms

@Injectable()
export class SmartVisitsService {
  private readonly logger = new Logger(SmartVisitsService.name);

  constructor(
    @InjectRepository(SmartVisits)
    private readonly visitsRepo: Repository<SmartVisits>,
    @InjectRepository(Utility)
    private readonly utilRepo: Repository<Utility>,
    @Inject('DECODER_CLIENT')
    private readonly decoderClient: ClientProxy,
  ) {}

  async create(dto: CreateSmartVisitsDto): Promise<SmartVisits> {
    const utility = await this.utilRepo.findOne({
      where: { utility_id: dto.utility_id },
    });
    if (!utility)
      throw new NotFoundException(`Utility ${dto.utility_id} non trovata`);

    const reading = dto.reading_timestamp ?? new Date();
    const sync = dto.sync_timestamp ?? new Date();

    const entity = this.visitsRepo.create({
      brand: dto.brand,
      serial_number: dto.serial_number,
      payload: dto.payload,
      reading_timestamp: reading,
      sync_timestamp: sync,
      utility,
    });

    let saved: SmartVisits;
    try {
      saved = await this.visitsRepo.save(entity);
    } catch (err: unknown) {
      const code = getPgCode(err);
      if (code === '23505') {
        throw new ConflictException(
          'Combinazione brand/serial_number già esistente',
        );
      }
      throw err;
    }

    try {
      const items = [
        {
          matricola: saved.serial_number,
          marca: saved.brand,
          payload: saved.payload,
        },
      ];

      await firstValueFrom(
        this.decoderClient
          .send({ cmd: 'decode' }, items)
          .pipe(timeout(RPC_TIMEOUT_MS)),
      );
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      this.logger.warn(`Decodifica batch fallita (${saved.id} items): ${msg}`);
    }

    return saved;
  }

  async createMany(dtoArray: CreateSmartVisitsDto[]): Promise<SmartVisits[]> {
    const savedList: SmartVisits[] = [];

    for (const dto of dtoArray) {
      const utility = await this.utilRepo.findOne({
        where: { utility_id: dto.utility_id },
      });
      if (!utility)
        throw new NotFoundException(`Utility ${dto.utility_id} non trovata`);

      const reading = dto.reading_timestamp ?? new Date();
      const sync = dto.sync_timestamp ?? new Date();

      const entity = this.visitsRepo.create({
        brand: dto.brand,
        serial_number: dto.serial_number,
        payload: dto.payload,
        reading_timestamp: reading,
        sync_timestamp: sync,
        utility,
      });

      try {
        const saved = await this.visitsRepo.save(entity);
        savedList.push(saved);
      } catch (err: unknown) {
        const code = getPgCode(err);
        if (code === '23505') {
          throw new ConflictException(
            `Combinazione brand/serial_number già esistente (${dto.brand} ${dto.serial_number})`,
          );
        }
        throw err;
      }
    }

    try {
      if (savedList.length > 0) {
        const items = savedList.map((s) => ({
          matricola: s.serial_number,
          marca: s.brand,
          payload: s.payload,
        }));

        const parts = chunk(items, BATCH_SIZE);
        for (const part of parts) {
          await firstValueFrom(
            this.decoderClient
              .send({ cmd: 'decode' }, part)
              .pipe(timeout(RPC_TIMEOUT_MS)),
          );
        }
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      this.logger.warn(
        `Decodifica batch fallita (${savedList.length} items): ${msg}`,
      );
    }

    return savedList;
  }

  async processAndDecode(
    dtoArray: CreateSmartVisitsDto[],
  ): Promise<DecodedSmartMeterInfo[]> {
    const savedList: SmartVisits[] = [];

    // 1) Salvataggi sequenziali (grezzi)
    for (const dto of dtoArray) {
      const utility = await this.utilRepo.findOne({
        where: { utility_id: dto.utility_id },
      });
      if (!utility)
        throw new NotFoundException(`Utility ${dto.utility_id} non trovata`);

      // 1.2) Creazione dell'entità con i dati
      const entity = this.visitsRepo.create({
        brand: dto.brand,
        serial_number: dto.serial_number,
        payload: dto.payload,
        reading_timestamp: dto.reading_timestamp ?? new Date(),
        sync_timestamp: dto.sync_timestamp ?? new Date(),
        utility,
      });

      try {
        const saved = await this.visitsRepo.save(entity);
        savedList.push(saved);
      } catch (err: unknown) {
        const code = getPgCode(err);
        if (code === '23505') {
          throw new ConflictException(
            `Combinazione brand/serial_number già esistente (${dto.brand} ${dto.serial_number})`,
          );
        }
        throw err;
      }
    }

    if (savedList.length === 0) return [];

    // 2) Decodifica a batch e aggiornamento colonne (as-is)
    const items = savedList.map((s) => ({
      matricola: s.serial_number,
      marca: s.brand,
      payload: s.payload,
    }));

    const decodedAll: DecodedSmartMeterInfo[] = [];
    const parts = chunk(items, BATCH_SIZE);
    const idParts = chunk(
      savedList.map((s) => s.id),
      BATCH_SIZE,
    );

    for (let i = 0; i < parts.length; i++) {
      const part = parts[i];
      const ids = idParts[i];

      try {
        const decodedPart = await firstValueFrom(
          this.decoderClient
            .send<DecodedSmartMeterInfo[], typeof part>({ cmd: 'decode' }, part)
            .pipe(timeout(RPC_TIMEOUT_MS)),
        );

        if (Array.isArray(decodedPart)) {
          // Aggiorna riga-per-riga usando l'ordine della risposta
          await Promise.all(
            decodedPart.map((d, idx) => {
              const id = ids[idx];
              const update = extractDecodedFieldsRaw(d as DecodedAny);
              return this.visitsRepo.update({ id }, update);
            }),
          );
          decodedAll.push(...decodedPart);
        }
      } catch (e: unknown) {
        this.logger.warn(
          `Decodifica batch fallita (${part.length} items): ${
            e instanceof Error ? e.message : String(e)
          }`,
        );
      }
    }

    // 3) Restituisce un array che contiene un record per ogni visita
    return decodedAll;
  }
}
