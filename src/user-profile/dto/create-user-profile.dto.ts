import { IsString, IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class CreateUserProfileDto {
  @IsString()
  @IsNotEmpty({ message: 'Login is required' })
  @MinLength(3, { message: 'Login must be at least 3 characters long' })
  login: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;
}
