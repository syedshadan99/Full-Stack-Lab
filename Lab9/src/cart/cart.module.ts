import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import { AuthModule } from '../auth/auth.module';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';

// CartModule wires together the controller and service
@Module({
  controllers: [CartController],
  providers: [CartService, AuthGuard, RolesGuard],
  imports: [AuthModule],
})
export class CartModule { }

