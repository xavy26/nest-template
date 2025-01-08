import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AppConfigService {

  private readonly app: AppConfig;
  private readonly db: DatabaseConfig;
  private readonly crypto: CryptoConfig;

  constructor(
    private readonly configService: ConfigService<EnvConfig>
  ) {
    this.app = {
      env: this.configService.get<string>('NODE_ENV'),
      port: this.configService.get<number>('PORT')
    };

    this.db = {
      type: this.configService.get<string>('DB_TYPE'),
      host: this.configService.get<string>('DB_HOST'),
      port: this.configService.get<number>('DB_PORT'),
      name: this.configService.get<string>('DB_NAME'),
      username: this.configService.get<string>('DB_USERNAME'),
      password: this.configService.get<string>('DB_PASSWORD'),
    };

    this.crypto = {
      bcrypt: {
        size: this.configService.get<number>('BCRYPT_SIZE'),
        salt: this.configService.get<number>('BCRYPT_SALT'),
        key: this.configService.get<string>('BCRYPT_KEY'),
      },
      jwt: {
        secret: this.configService.get<string>('JWT_SECRET'),
        expiration: this.configService.get<string>('JWT_EXPIRATION'),
      },
    };
  }

  get(key: keyof EnvConfig) {
    return this.configService.get<typeof key>(key);
  }

  get appConfig() {
    return this.app;
  }

  get dbConfig() {
    return this.db;
  }

  get cryptoConfig() {
    return this.crypto;
  }

  get config() {
    return {
      app: this.app,
      db: this.db,
      crypto: this.crypto,
    }
  }

}