import { forwardRef, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AuthEntity } from './entities/auth.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from 'src/user/entities/user.entity';
import { PassportModule } from '@nestjs/passport';
import { AppConfigModule } from 'src/config/config.module';
import { AppConfigService } from 'src/config/config.service';
import { JwtStrategy } from './strategies/jwt.strategy';
import {JwtModule} from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { UserModule } from 'src/user/user.module';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService, 
    JwtStrategy,
    UserService,
  ],
  imports: [
    AppConfigModule,
    TypeOrmModule.forFeature([
      AuthEntity,
      UserEntity,
    ]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: async (configService: AppConfigService) => ({
        global: true,
        secret: configService.cryptoConfig.jwt.secret,
        signOptions: {
          expiresIn: configService.cryptoConfig.jwt.expiration,
        }
      })
    }),
    forwardRef(() => UserModule),
  ],
  exports: [
    TypeOrmModule, 
    JwtStrategy,
    PassportModule,
    JwtModule,
  ]
})
export class AuthModule { }
