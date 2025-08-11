import { IsNumber, IsPositive, IsInt } from 'class-validator';

export class CreateBloodPressureDto {
  @IsInt()
  @IsPositive()
  userId: number;

  @IsNumber()
  @IsPositive()
  systolic: number;

  @IsNumber()
  @IsPositive()
  diastolic: number;

  @IsNumber()
  @IsPositive()
  pulse: number;
}
