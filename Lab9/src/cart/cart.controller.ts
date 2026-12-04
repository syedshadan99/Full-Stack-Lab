import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { AuthGuard } from '../auth/auth.guard';
import { Role } from '../auth/role.enum';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

// Handles all HTTP requests for /api/cart
@Controller('cart')
@UseGuards(AuthGuard, RolesGuard)
@Roles(Role.ADMIN, Role.CUSTOMER)
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // GET /api/cart
  @Get()
  findAll() {
    return this.cartService.findAll();
  }

  // GET /api/cart/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cartService.findOne(Number(id));
  }

  // POST /api/cart
  @Post()
  create(@Body() body: any) {
    return this.cartService.create(body);
  }

  // PUT /api/cart/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.cartService.update(Number(id), body);
  }

  // DELETE /api/cart/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cartService.remove(Number(id));
  }
}

