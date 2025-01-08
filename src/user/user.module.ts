import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserService } from './user.service';
import { UserController } from './user.controller';
import { UserEntity } from './entities/user.entity';
import { AuthEntity } from 'src/auth/entities/auth.entity';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
  ],
  imports: [
    TypeOrmModule.forFeature([
      AuthEntity,
      UserEntity,
    ])
  ],
  exports: [
    UserService,
  ]
})

export class UserModule { }
