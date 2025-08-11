import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBloodPressureDto } from './dto/create-blood-pressure.dto';
import { UpdateBloodPressureDto } from './dto/update-blood-pressure.dto';
import { BloodPressureRecord } from './entities/blood-pressure.entity';
import { UserProfile } from 'src/user-profile/entities/user-profile.entity';

@Injectable()
export class BloodPressureService {
  constructor(
    @InjectRepository(BloodPressureRecord)
    private bloodPressureRepository: Repository<BloodPressureRecord>,
    @InjectRepository(UserProfile)
    private userProfileRepository: Repository<UserProfile>,
  ) {}

  async create(
    createBloodPressureDto: CreateBloodPressureDto,
  ): Promise<BloodPressureRecord> {
    const { userId, systolic, diastolic, pulse } = createBloodPressureDto;

    const user = await this.userProfileRepository.findOne({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const record = this.bloodPressureRepository.create({
      systolic,
      diastolic,
      pulse,
      user,
    });

    return await this.bloodPressureRepository.save(record);
  }

  async findByUser(userId: number): Promise<BloodPressureRecord[]> {
    const user = await this.userProfileRepository.findOne({
      where: { id: userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return await this.bloodPressureRepository.find({
      where: { user: { id: userId } },
      relations: ['user'],
      order: { timestamp: 'DESC' },
    });
  }

  async findOne(id: number): Promise<BloodPressureRecord> {
    const record = await this.bloodPressureRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!record) {
      throw new NotFoundException('Blood pressure record not found');
    }
    return record;
  }

  async update(
    id: number,
    updateBloodPressureDto: UpdateBloodPressureDto,
  ): Promise<BloodPressureRecord> {
    const record = await this.findOne(id);
    Object.assign(record, updateBloodPressureDto);
    const updatedRecord = await this.bloodPressureRepository.save(record);

    return {
      id: updatedRecord.id,
      systolic: updatedRecord.systolic,
      diastolic: updatedRecord.diastolic,
      pulse: updatedRecord.pulse,
      timestamp: updatedRecord.timestamp,
    } as BloodPressureRecord;
  }

  async remove(
    id: number,
  ): Promise<{ message: string; record: BloodPressureRecord }> {
    const record = await this.findOne(id);
    await this.bloodPressureRepository.remove(record);

    return {
      message: 'Blood pressure record deleted successfully',
      record: {
        id: record.id,
        systolic: record.systolic,
        diastolic: record.diastolic,
        pulse: record.pulse,
        timestamp: record.timestamp,
      } as BloodPressureRecord,
    };
  }
}
