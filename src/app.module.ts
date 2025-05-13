import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { Operator } from './operators/operators.entity';
import { Role } from './roles/roles.entity';
import { Work } from './works/works.entity';
import { Load } from './loads/loads.entity';
import { LoadAssignment } from './load-assignment/load-assignment.entity';
import { EntityConfig } from './entities/entities.entity';
import { Contract } from './contracts/contracts.entity';
import { Company } from './company/company.entity';
import { LoadAssignmentModule } from './load-assignment/load-assignment.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule, LoadAssignmentModule],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: parseInt(configService.get<string>('DB_PORT') ?? '5432', 10),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [
          Operator,
          Role,
          Work,
          Load,
          LoadAssignment,
          EntityConfig,
          Contract,
          Company,
        ],
        synchronize: false,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
  ],
})
export class AppModule {}
