import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ProductsService } from './products.service';

// Handles all HTTP requests for /api/products
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // GET /api/products  — list all products
  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  // GET /api/products/:id  — get one product by id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(Number(id));
  }

  // POST /api/products  — add a new product
  @Post()
  create(@Body() body: any) {
    return this.productsService.create(body);
  }

  // PUT /api/products/:id  — replace a product
  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.productsService.update(Number(id), body);
  }

  // DELETE /api/products/:id  — remove a product
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(Number(id));
  }
}

