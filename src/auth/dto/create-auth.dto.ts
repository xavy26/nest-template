import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsIn, IsString, IsUUID, MaxLength, MinLength } from "class-validator";
import { RoleEnum } from "src/user/entities/user.entity";

export class CreateAuthDto {

  @IsString()
  @ApiProperty({
    description: 'First name of the user',
    example: 'John'
  })
  firstname: string;

  @IsString()
  @ApiProperty({
    description: 'Last name of the user',
    example: 'Doe'
  })
  lastname: string;

  @IsEmail()
  @ApiProperty({
    description: 'Email of the user',
    example: 'john.doe@exampple.com',
    format: 'email',
    uniqueItems: true
  })
  email: string;

  @IsString()
  @MinLength(6)
  @ApiProperty({
    description: 'Password of the user',
    example: 'password'
  })
  password: string;

  @IsString()
  @MinLength(10)
  @MaxLength(13)
  @ApiProperty({
    description: 'DNI of the user',
    example: '1234567890',
    minimum: 10,
    maximum: 13
  })
  dni: string;

  @IsString()
  @IsIn(['SUPPORT', 'ADMIN', 'CASHIER', 'WAITER', 'COOK'])
  @ApiProperty({
    description: 'Role of the user',
    example: 'CLIENT'
  })
  role: RoleEnum;

  @IsUUID()
  @ApiProperty({
    description: 'Id of the service to which the user belongs',
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  serviceId: string;

}
