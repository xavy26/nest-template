import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';

import { AppConfigModule } from './config/config.module';
import { CommonModule } from './common/common.module';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { AppConfigService } from './config/config.service';
import { getTypeOrmConfig } from './database/datasource';

@Module({
  imports: [
    AppConfigModule,

    TypeOrmModule.forRootAsync({
      imports: [AppConfigModule],
      inject: [AppConfigService],
      useFactory: getTypeOrmConfig,
    }),

    CommonModule,

    UserModule,

    AuthModule,
  ],
  controllers: [],
  providers: [],
  exports: [],
})
export class AppModule { }
