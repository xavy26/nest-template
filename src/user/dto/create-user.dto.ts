import {
  IsEmail,
  IsIn,
  IsString,
  MaxLength,
  MinLength
} from 'class-validator';
import { RoleEnum } from '../entities/user.entity';


export class CreateUserDto {

  @IsString()
  firstname: string;

  @IsString()
  lastname: string;

  @IsString()
  @MinLength(10)
  @MaxLength(13)
  dni: string;

  @IsString()
  @IsEmail()
  email: string;

  @IsString()
  @IsIn(['ADMIN', 'CASHIER', 'WAITER', 'COOK'])
  role: RoleEnum;

}
