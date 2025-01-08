
interface EnvConfig {
  NODE_ENV: string;
  PORT: number;
  DB_TYPE: string;
  DB_HOST: string;
  DB_PORT: number;
  DB_NAME: string;
  DB_USERNAME: string;
  DB_PASSWORD: string;
  BCRYPT_SIZE: number;
  BCRYPT_SALT: number;
  BCRYPT_KEY: string;
  JWT_SECRET: string;
  JWT_EXPIRATION: string;
  SUDO_EMAIL: string;
  SUDO_PASSWORD: string;
  API_TOKEN: string;
}

interface AppConfig {
  env: string;
  port: number;
}

interface DatabaseConfig {
  type: string;
  host: string;
  port: number;
  name: string;
  username: string;
  password: string;
}

interface CryptoConfig {
  bcrypt: {
    size: number;
    salt: number;
    key: string;
  }
  jwt: {
    secret: string;
    expiration: string;
  }
}