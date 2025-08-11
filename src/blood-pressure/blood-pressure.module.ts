import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BloodPressureService } from './blood-pressure.service';
import { BloodPressureController } from './blood-pressure.controller';
import { BloodPressureRecord } from './entities/blood-pressure.entity';
import { UserProfile } from 'src/user-profile/entities/user-profile.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BloodPressureRecord, UserProfile])],
  controllers: [BloodPressureController],
  providers: [BloodPressureService],
})
export class BloodPressureModule {}
