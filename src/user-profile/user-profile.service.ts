import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { CreateUserProfileDto } from './dto/create-user-profile.dto';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';
import { UserProfile } from './entities/user-profile.entity';

@Injectable()
export class UserProfileService {
  constructor(
    @InjectRepository(UserProfile)
    private userProfileRepository: Repository<UserProfile>,
  ) {}

  async create(
    createUserProfileDto: CreateUserProfileDto,
  ): Promise<UserProfile> {
    try {
      const userProfile =
        this.userProfileRepository.create(createUserProfileDto);
      return await this.userProfileRepository.save(userProfile);
    } catch (error: any) {
      if (error instanceof QueryFailedError) {
        if (
          error.message?.includes(
            'duplicate key value violates unique constraint',
          )
        ) {
          throw new ConflictException('User with this email already exists');
        }
      }
      throw error;
    }
  }

  async findAll(): Promise<UserProfile[]> {
    return await this.userProfileRepository.find();
  }

  async findOne(id: number): Promise<UserProfile> {
    const user = await this.userProfileRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async update(
    id: number,
    updateUserProfileDto: UpdateUserProfileDto,
  ): Promise<UserProfile> {
    const user = await this.userProfileRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    const merged = this.userProfileRepository.merge(user, updateUserProfileDto);
    try {
      return await this.userProfileRepository.save(merged);
    } catch (error: any) {
      console.log(error);
      throw error;
    }
  }

  async remove(id: number): Promise<{ message: string; user: UserProfile }> {
    const user = await this.userProfileRepository.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    await this.userProfileRepository.remove(user);
    return { message: 'User deleted successfully', user };
  }
}
