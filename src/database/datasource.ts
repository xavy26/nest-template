import { TypeOrmModuleOptions } from "@nestjs/typeorm";
import { AppConfigService } from "src/config/config.service";

export const getTypeOrmConfig = (
  configService: AppConfigService,
): TypeOrmModuleOptions => ({
  type: "postgres",
  host: configService.config.db.host,
  port: configService.config.db.port,
  database: configService.config.db.name,
  username: configService.config.db.username,
  password: configService.config.db.password,
  entities: [__dirname + "/../**/*.entity{.ts,.js}"],
  synchronize: true,
  ssl: configService.config.app.env !== "production"
    ? false
    : {
      rejectUnauthorized: false,
    },
})