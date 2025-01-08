import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { WinstonModule } from 'nest-winston';

import { ExceptionsFilter } from './common/filters';
import { AppModule } from './app.module';
import { logger } from './common/utils';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger({
      instance: logger
    }),
  });

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    })
  );

  const config = new DocumentBuilder()
    .setTitle('DIGO-SAC API')
    .setDescription('API to manage users authentication for DIGO systems')
    .setVersion('1.0.0')
    .addBearerAuth()
    .addTag('Auth')
    .addTag('User')
    .addTag('Service')
    .addTag('InvoiceInfo')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('doc', app, documentFactory);

  app.useGlobalFilters(new ExceptionsFilter());
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
