import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserMasterData } from './user-master-data.entity';
import { UserMasterDataService } from './user-master-data.service';
import { UserMasterDataController } from './user-master-data.controller';
import { User } from '../users/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([UserMasterData, User])],
  controllers: [UserMasterDataController],
  providers: [UserMasterDataService],
})
export class UserMasterDataModule {}
