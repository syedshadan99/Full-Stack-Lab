import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';

// OrdersModule wires together the controller and service
@Module({
  controllers: [OrdersController],
  providers: [OrdersService],
})
export class OrdersModule {}

