import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

// Product interface — matches Lab 7 Task 2 product shape
export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
}

@Injectable()
export class ProductsService {
  // In-memory list — same seed data as Lab 7 Task 2
  private products: Product[] = [
    { id: 1, name: 'Wireless Headphones', price: 4500, category: 'Electronics', stock: 20 },
    { id: 2, name: 'Smart Watch',         price: 6500, category: 'Electronics', stock: 15 },
    { id: 3, name: 'Travel Backpack',     price: 3200, category: 'Bags',        stock: 25 },
    { id: 4, name: 'Running Sneakers',    price: 5800, category: 'Fashion',     stock: 12 },
    { id: 5, name: 'Sunglasses',          price: 1800, category: 'Accessories', stock: 30 },
    { id: 6, name: 'Steel Water Bottle',  price: 1200, category: 'Accessories', stock: 40 },
  ];

  // Helper: generate next id
  private nextId(): number {
    return this.products.length ? Math.max(...this.products.map((p) => p.id)) + 1 : 1;
  }

  // GET /api/products
  findAll(): Product[] {
    return this.products;
  }

  // GET /api/products/:id
  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) throw new NotFoundException('Record not found');
    return product;
  }

  // POST /api/products
  create(body: any): Product {
    if (!body.name || !body.price) {
      throw new BadRequestException('Required fields are missing');
    }
    const newProduct: Product = { ...body, id: this.nextId() };
    this.products.push(newProduct);
    return newProduct;
  }

  // PUT /api/products/:id
  update(id: number, body: any): Product {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    if (!body.name || !body.price) {
      throw new BadRequestException('Required fields are missing');
    }
    this.products[index] = { ...body, id };
    return this.products[index];
  }

  // DELETE /api/products/:id
  remove(id: number): Product {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    return this.products.splice(index, 1)[0];
  }
}

