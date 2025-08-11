import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserProfileModule } from './user-profile/user-profile.module';
import { BloodPressureModule } from './blood-pressure/blood-pressure.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'health_journal',
      autoLoadEntities: true,
      synchronize: true, // лише для розробки
    }),
    UserProfileModule,
    BloodPressureModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
