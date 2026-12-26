import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import * as dotenv from 'dotenv';
import { AppModule } from './app.module';
import { DatabaseService } from './database/database.service';

dotenv.config();

async function bootstrap() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing. Copy .env.example to .env and configure PostgreSQL.');
  }

  const app = await NestFactory.create(AppModule);
  const rawCorsOrigin = (process.env.CORS_ORIGIN || '').trim();
  const corsOrigins = rawCorsOrigin
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  const allowAllOrigins = !corsOrigins.length || corsOrigins.includes('*');

  app.enableCors({
    origin: allowAllOrigins ? true : corsOrigins,
  });
  app.setGlobalPrefix('api');

  try {
    await app.get(DatabaseService).query('SELECT 1');
    const port = Number(process.env.PORT) || 3000;
    await app.listen(port);
    console.log(`Shopora is running at http://localhost:${port}`);
  } catch (error) {
    await app.close();
    throw error;
  }
}

bootstrap().catch((error: Error) => {
  console.error('Could not start Shopora. Check PostgreSQL and DATABASE_URL:', error.message);
  process.exitCode = 1;
});
