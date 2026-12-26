import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AppController } from './app.controller';
import { DatabaseModule } from './database/database.module';
import { ProductsModule } from './products/products.module';

const publicIndex = join(process.cwd(), 'public', 'index.html');

@Module({
  imports: [
    ...(existsSync(publicIndex)
      ? [ServeStaticModule.forRoot({ rootPath: join(process.cwd(), 'public') })]
      : []),
    DatabaseModule,
    ProductsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
