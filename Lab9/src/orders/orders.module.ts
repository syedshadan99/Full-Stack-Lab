import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { AuthModule } from '../auth/auth.module';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';

// OrdersModule wires together the controller and service
@Module({
  controllers: [OrdersController],
  providers: [OrdersService, AuthGuard, RolesGuard],
  imports: [AuthModule],
})
export class OrdersModule {}

