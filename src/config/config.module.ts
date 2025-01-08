import { Logger, Module } from "@nestjs/common";
import { AppConfigService } from "./config.service";
import { ConfigModule } from "@nestjs/config";
import * as path from 'path';
import { ConfigValidationSchema } from "./config.schema";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: process.env.NODE_ENV === 'development'
        ? path.resolve(__dirname, '../../.env')
        : undefined,
      isGlobal: true,
      validationSchema: ConfigValidationSchema,
    })
  ],
  providers: [AppConfigService, Logger],
  exports: [AppConfigService],
})
export class AppConfigModule {
  constructor(
    private readonly appConfig: AppConfigService,
    private readonly logger: Logger,
  ) {
    this.logger.log(this.appConfig.config, 'AppConfigModule');
  }
}