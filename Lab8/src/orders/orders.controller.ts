import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';

// Handles all HTTP requests for /api/orders
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  // GET /api/orders
  @Get()
  findAll() {
    return this.ordersService.findAll();
  }

  // GET /api/orders/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.ordersService.findOne(Number(id));
  }

  // POST /api/orders
  @Post()
  create(@Body() body: any) {
    return this.ordersService.create(body);
  }

  // PUT /api/orders/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.ordersService.update(Number(id), body);
  }

  // DELETE /api/orders/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.ordersService.remove(Number(id));
  }
}

