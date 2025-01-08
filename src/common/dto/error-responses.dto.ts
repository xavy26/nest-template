import { ApiProperty } from "@nestjs/swagger";

export class BadRequestDto {
  @ApiProperty({
    example: 400
  })
  status: number;
  @ApiProperty({
    example: '2024-12-19T22:14:23.610Z'
  })
  timestamp: string;
  @ApiProperty({
    example: '/api/auth/register'
  })
  path: string;
  @ApiProperty({
    example: 'Error creating user'
  })
  message: string;
  @ApiProperty({
    example: 'InternalServerErrorException: Error creating user'
  })
  stack: string;
}

export class UnauthorizedDto {
  @ApiProperty({
    example: 401
  })
  status: number;
  @ApiProperty({
    example: '2024-12-19T22:14:23.610Z'
  })
  timestamp: string;
  @ApiProperty({
    example: '/api/service/get/all'
  })
  path: string;
  @ApiProperty({
    example: 'Unauthorized'
  })
  message: string;
  @ApiProperty({
    example: 'UnauthorizedException: Unauthorized'
  })
  stack: string;
}

export class ForbiddenDto {
  @ApiProperty({
    example: 403
  })
  status: number;
  @ApiProperty({
    example: '2024-12-19T22:14:23.610Z'
  })
  timestamp: string;
  @ApiProperty({
    example: '/api/auth/register'
  })
  path: string;
  @ApiProperty({
    example: 'Yuo do not have permission to access this resource'
  })
  message: string;
  @ApiProperty({
    example: 'ForbiddenErrorException: Permission denied'
  })
  stack: string;
}

export class InternalServerErrorDto {
  @ApiProperty({
    example: 500
  })
  status: number;
  @ApiProperty({
    example: '2024-12-19T22:14:23.610Z'
  })
  timestamp: string;
  @ApiProperty({
    example: '/api/auth/register'
  })
  path: string;
  @ApiProperty({
    example: 'Error creating user'
  })
  message: string;
  @ApiProperty({
    example: 'InternalServerErrorException: Error creating user'
  })
  stack: string;
}