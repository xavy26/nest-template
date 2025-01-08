import { ApiExcludeController, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

@ApiExcludeController()
export class UpdateUserDto extends PartialType(CreateUserDto) {}
