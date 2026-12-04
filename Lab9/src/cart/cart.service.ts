import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

@Injectable()
export class CartService {
  // In-memory cart — starts empty (same as Lab 7 Task 2)
  private cart: CartItem[] = [];

  private nextId(): number {
    return this.cart.length ? Math.max(...this.cart.map((c) => c.id)) + 1 : 1;
  }

  // GET /api/cart
  findAll(): CartItem[] {
    return this.cart;
  }

  // GET /api/cart/:id
  findOne(id: number): CartItem {
    const item = this.cart.find((c) => c.id === id);
    if (!item) throw new NotFoundException('Record not found');
    return item;
  }

  // POST /api/cart
  create(body: any): CartItem {
    if (!body.name || !body.price || !body.quantity) {
      throw new BadRequestException('Required fields are missing');
    }
    const newItem: CartItem = { ...body, id: this.nextId() };
    this.cart.push(newItem);
    return newItem;
  }

  // PUT /api/cart/:id
  update(id: number, body: any): CartItem {
    const index = this.cart.findIndex((c) => c.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    if (!body.name || !body.price || !body.quantity) {
      throw new BadRequestException('Required fields are missing');
    }
    this.cart[index] = { ...body, id };
    return this.cart[index];
  }

  // DELETE /api/cart/:id
  remove(id: number): CartItem {
    const index = this.cart.findIndex((c) => c.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    return this.cart.splice(index, 1)[0];
  }
}

