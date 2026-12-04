import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // All routes are prefixed with /api  (same as Lab 7 Task 2)
  app.setGlobalPrefix('api');

  await app.listen(3005);
  console.log('Shopora NestJS API: http://localhost:3005/api');
}

bootstrap();

