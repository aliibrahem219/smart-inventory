import {
  IsEmail,
  IsEnum, IsNotEmpty,
  IsString,
  Length,
  MaxLength,
  MinLength,
} from 'class-validator';
import { UserType } from '../../utils/enums';
export class CreateNewUserDto {
  @IsEmail()
  @MaxLength(150)
  @IsNotEmpty()
  email: string;
  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;

  @IsString()
  @Length(2, 150)
  @IsNotEmpty()
  name?: string;
  @IsNotEmpty()
  @IsEnum(UserType)
  role: UserType;
}
