import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { AuthModule } from '../auth/auth.module';
import { AuthGuard } from '../auth/auth.guard';
import { RolesGuard } from '../auth/roles.guard';

// UsersModule wires together the controller and service
@Module({
  controllers: [UsersController],
  providers: [UsersService, AuthGuard, RolesGuard],
  imports: [AuthModule],
})
export class UsersModule {}

