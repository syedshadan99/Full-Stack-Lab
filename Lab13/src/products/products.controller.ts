import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateProductDto, ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  findAll() {
    return this.products.findAll();
  }

  @Post()
  create(@Body() body: CreateProductDto) {
    return this.products.create(body);
  }
}
