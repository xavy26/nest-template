import { 
  Controller, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  ParseUUIDPipe, 
} from '@nestjs/common';
import { 
  ApiBadRequestResponse, 
  ApiExcludeEndpoint, 
  ApiForbiddenResponse, 
  ApiInternalServerErrorResponse, 
  ApiProperty, 
  ApiTags, 
  ApiUnauthorizedResponse 
} from '@nestjs/swagger';

import { 
  CreateAuthDto,
  LoginAuthDto, 
  UpdateAuthDto 
} from './dto';
import { 
  BadRequestDto, 
  ForbiddenDto, 
  InternalServerErrorDto, 
  UnauthorizedDto
} from '../common/dto/error-responses.dto';
import { AuthService } from './auth.service';
import { AuthEntity } from './entities/auth.entity';
import { UserEntity } from 'src/user/entities/user.entity';
import { ApiCustomResponse } from '../common/decorators/custom-response';

class LoginRespponseDTO {
  @ApiProperty({
    description: 'User token',
    example: 'eyJhbGciOiJIUzI1NiIs...'
  })
  token: string;
  @ApiProperty()
  user: UserEntity;
}

@ApiTags('Auth')
@ApiUnauthorizedResponse({ 
  description: 'Unauthorized', 
  type: UnauthorizedDto 
})
@ApiForbiddenResponse({ 
  description: 'Forbidden', 
  type: ForbiddenDto 
})
@ApiBadRequestResponse({ 
  description: 'Bad Request', 
  type: BadRequestDto 
})
@ApiInternalServerErrorResponse({ 
  description: 'Internal Server Error', 
  type: InternalServerErrorDto 
})
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @ApiCustomResponse(AuthEntity)
  @Post('register')
  register(@Body() createAuthDto: CreateAuthDto) {
    return this.authService.register(createAuthDto);
  }

  @ApiCustomResponse(LoginRespponseDTO)
  @Post('login')
  login(@Body() loginAuthDto: LoginAuthDto) {
    return this.authService.login(loginAuthDto);
  }

  @ApiExcludeEndpoint()
  @Patch('update/:id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.update(id, updateAuthDto);
  }

  @ApiExcludeEndpoint()
  @Delete('delete/:id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.authService.remove(id);
  }
}
