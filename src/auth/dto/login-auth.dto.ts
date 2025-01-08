import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, IsUUID, MinLength } from "class-validator";

export class LoginAuthDto {
  
  @ApiProperty({
    description: 'Email of the user',
    example: 'john.doe@example.com',
  })
  @IsEmail()
  email: string;
  
  @ApiProperty({
    description: 'Password of the user',
    example: 'password',
    minimum: 6
  })
  @IsString()
  @MinLength(6)
  password: string;

  @ApiProperty({
    description: 'Id of the service to which the user belongs',
    example: '123e4567-e89b-12d3-a456-426614174000'
  })
  @IsUUID()
  serviceId: string;

}
