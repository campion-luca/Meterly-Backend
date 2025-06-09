import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Utility } from './utenze.entity';
import { UtenzeService } from './utenze.service';
import { UtenzeController } from './utenze.controller';
import { UserModule } from '../users/user.module';

@Module({
  imports: [TypeOrmModule.forFeature([Utility]), UserModule],
  controllers: [UtenzeController],
  providers: [UtenzeService],
})
export class UtenzeModule {}
