import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { User } from './users/user.entity';
import { Role } from './roles/roles.entity';
import { Work } from './work/work.entity';
import { Load } from './loads/loads.entity';
import { LoadAssignment } from './load-assignment/load-assignment.entity';
import { ContractingAuthority } from './contracting-authority/contracting-authority.entity';
import { Procurement } from './procurement/procurement.entity';
import { Company } from './company/company.entity';
import { LoadAssignmentModule } from './load-assignment/load-assignment.module';
import { UserModule } from './users/user.module';
import { CompanyModule } from './company/company.module';
import { ContractModule } from './procurement/procurement.module';
import { EntityConfigModule } from './contracting-authority/contracting-authority.module';
import { LoadModule } from './loads/loads.module';
import { RolesModule } from './roles/roles.module';
import { WorkModule } from './work/work.module';
import { Utility } from './utilities/utenze.entity';
import { Visit } from './visit/visit.entity';
import { State } from './utility_status/states.entity';
import { UtenzeModule } from './utilities/utenze.module';
import { VisitModule } from './visit/visit.module';
import { StatesModule } from './utility_status/states.module';
import { UserProcurementModule } from './user-procurement/user-procurement.module';
import { UserProcurement } from './user-procurement/user-procurement.entity';
import { UserMasterData } from './user-master-data/user-master-data.entity';
import { UserAccessLog } from './user-access-log/user-access-log.entity';
import { EmploymentContract } from './employment-contract/employment-contract.entity';
import { EmploymentContractModule } from './employment-contract/employment-contract.module';
import { UserMasterDataModule } from './user-master-data/user-master-data.module';
import { VisiteExtraModule } from './visite-extra/visite-extra.module';
import { ExtraVisit } from './visite-extra/visite-extra.entity';
import { UserOperationLog } from './user-operation-log/user-operation-log.entity';
import { AutolettureModule } from './autolettura/autolettura.module';
import { Autolettura } from './autolettura/autolettura.entity';
import { ProtectedModule } from './protected/protected.module';
import { TtsWebhookModule } from './lorawan/lorawan.module';
import { JwtAuthGuard } from './auth/jwt-auth.guard';

import { RolesGuard } from './common/roles.guard';
import { SmartVisitsModule } from './smart-visits/smart-visits.module';
import { SmartExtraVisitsModule } from './smart-extra-visits/smart-extra-visits.module';
import { SmartVisits } from './smart-visits/smart-visits.entity';
import { SmartExtraVisits } from './smart-extra-visits/smart-extra-visits.entity';
import { AlarmsEntity } from './alarms/alarms.entity';
import { VisitAlarms } from './alarms/alarm-visits.entity';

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
        Procurement,
        RolesModule,
        UserOperationLog,
        WorkModule,
        UtenzeModule,
        LoadAssignmentModule,
        VisitModule,
        ProtectedModule,
        VisiteExtraModule,
        UserMasterDataModule,
        EmploymentContractModule,
        StatesModule,
        UserProcurementModule,
        AutolettureModule,
        TtsWebhookModule,
        SmartVisitsModule,
        SmartExtraVisitsModule,
      ],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: parseInt(configService.get<string>('DB_PORT') ?? '5432', 10),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_DATABASE'),
        entities: [
          User,
          Role,
          Work,
          Load,
          LoadAssignment,
          ContractingAuthority,
          Procurement,
          Company,
          UserOperationLog,
          Utility,
          Autolettura,
          UserMasterData,
          EmploymentContract,
          UserAccessLog,
          Visit,
          State,
          ExtraVisit,
          UserProcurement,
          SmartVisits,
          SmartExtraVisits,
          AlarmsEntity,
          VisitAlarms,
        ],
        synchronize: false,
        migrationsRun: false,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_GUARD,
      useClass: RolesGuard,
    },
  ],
})
export class AppModule {}
