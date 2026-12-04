import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { AuthModule } from '../auth/auth.module';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';

// ProductsModule wires together the controller and service
@Module({
  controllers: [ProductsController],
  providers: [ProductsService, AuthGuard, RolesGuard],
  imports: [AuthModule],
})
export class ProductsModule {}

