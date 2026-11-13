import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';

// CartModule wires together the controller and service
@Module({
  controllers: [CartController],
  providers: [CartService],
})
export class CartModule { }

