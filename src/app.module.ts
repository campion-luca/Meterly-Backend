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
import { UserModule } from './operators/operators.module';
import { CompanyModule } from './company/company.module';
import { ContractModule } from './contracts/contracts.module';
import { EntityConfigModule } from './entities/entities.module';
import { LoadModule } from './loads/loads.module';
import { RolesModule } from './roles/roles.module';
import { WorkModule } from './works/works.module';
import { Utenza } from './utenze/utenze.entity';
import { Visita } from './visite/visite.entity';
import { VisiteExtra } from './visite-extra/visite-extra.entity';
import { State } from './states/states.entity';
import { UtenzeModule } from './utenze/utenze.module';
import { VisiteModule } from './visite/visite.module';
import { VisiteExtraModule } from './visite-extra/visite-extra.module';
import { StatesModule } from './states/states.module';
import { OperatorsContractsModule } from './operators-contracts/operators-contracts.module';
import { OperatorsContracts } from './operators-contracts/operators-contracts.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [
        ConfigModule,
        LoadAssignmentModule,
        UserModule,
        CompanyModule,
        ContractModule,
        EntityConfigModule,
        LoadModule,
        RolesModule,
        WorkModule,
        UtenzeModule,
        VisiteModule,
        VisiteExtraModule,
        StatesModule,
        OperatorsContractsModule,
      ],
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
          Utenza,
          Visita,
          VisiteExtra,
          State,
          OperatorsContracts,
        ],
        synchronize: false,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
  ],
})
export class AppModule {}
