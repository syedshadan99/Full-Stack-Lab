import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'node:path';
import { AppController } from './app.controller';
import { DatabaseModule } from './database/database.module';
import { ProductsModule } from './products/products.module';

@Module({
  imports: [
    ServeStaticModule.forRoot(
      { rootPath: join(process.cwd(), 'public') },
      { rootPath: join(process.cwd()) },
    ),
    DatabaseModule,
    ProductsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
