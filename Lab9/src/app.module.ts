import { Module } from '@nestjs/common';
import { ProductsModule } from './products/products.module';
import { UsersModule } from './users/users.module';
import { CartModule } from './cart/cart.module';
import { OrdersModule } from './orders/orders.module';
import { AuthModule } from './auth/auth.module';

// AppModule is the root module that connects all feature modules together
@Module({
  imports: [AuthModule, ProductsModule, UsersModule, CartModule, OrdersModule],
})
export class AppModule {}

