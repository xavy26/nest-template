import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete
} from '@nestjs/common';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { Auth } from 'src/auth/decorators';
import { ApiBadRequestResponse, ApiBearerAuth, ApiExcludeEndpoint, ApiForbiddenResponse, ApiInternalServerErrorResponse, ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import { UnauthorizedDto, ForbiddenDto, BadRequestDto, InternalServerErrorDto } from 'src/common/dto/error-responses.dto';
import { ApiCustomResponse } from 'src/common/decorators/custom-response';
import { RoleEnum, UserEntity } from './entities/user.entity';
import { OkResponse } from 'src/common/dto/ok-response.dto';

@ApiTags('User')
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
@ApiBearerAuth()
@Controller('user')
export class UserController {

  constructor(
    private readonly userService: UserService
  ) { }

  @ApiCustomResponse(UserEntity)
  @Post('create')
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @ApiExcludeEndpoint()
  @Get('get/all')
  @Auth(RoleEnum.SUDO, RoleEnum.SUPPORT)
  findAll() {
    return this.userService.findAll();
  }

  @ApiCustomResponse(UserEntity)
  @Get('get/:id')
  @Auth(RoleEnum.SUDO, RoleEnum.SUPPORT, RoleEnum.ADMIN)
  findOne(@Param('id') id: string) {
    return this.userService.findOne(+id);
  }

  @ApiCustomResponse(UserEntity)
  @Patch('update/:id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(+id, updateUserDto);
  }

  @ApiOkResponse({
    description: 'Service deleted',
    type: OkResponse
  })
  @Delete('remove/:id')
  @Auth(RoleEnum.SUDO, RoleEnum.SUPPORT, RoleEnum.ADMIN)
  remove(@Param('id') id: string) {
    return this.userService.remove(+id);
  }
}
