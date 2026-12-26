import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { AppController } from './app.controller';
import { AuthModule } from './auth/auth.module';
import { DatabaseModule } from './database/database.module';
import { OrdersModule } from './orders/orders.module';
import { ProductsModule } from './products/products.module';

const publicIndex = join(process.cwd(), 'public', 'index.html');

@Module({
  imports: [
    ...(existsSync(publicIndex)
      ? [ServeStaticModule.forRoot({ rootPath: join(process.cwd(), 'public') })]
      : []),
    DatabaseModule,
    AuthModule,
    OrdersModule,
    ProductsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
