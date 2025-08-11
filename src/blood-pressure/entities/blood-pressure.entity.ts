import { UserProfile } from 'src/user-profile/entities/user-profile.entity';
import {
  Column,
  PrimaryGeneratedColumn,
  ManyToOne,
  Entity,
  JoinColumn,
} from 'typeorm';

@Entity()
export class BloodPressureRecord {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  systolic: number;

  @Column()
  diastolic: number;

  @Column()
  pulse: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  timestamp: Date;

  @ManyToOne(() => UserProfile, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: UserProfile;
}
