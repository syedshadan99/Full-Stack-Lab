import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

export interface Order {
  id: number;
  customerName: string;
  address: string;
  total: number;
}

@Injectable()
export class OrdersService {
  // In-memory orders — starts empty (same as Lab 7 Task 2)
  private orders: Order[] = [];

  private nextId(): number {
    return this.orders.length ? Math.max(...this.orders.map((o) => o.id)) + 1 : 1;
  }

  // GET /api/orders
  findAll(): Order[] {
    return this.orders;
  }

  // GET /api/orders/:id
  findOne(id: number): Order {
    const order = this.orders.find((o) => o.id === id);
    if (!order) throw new NotFoundException('Record not found');
    return order;
  }

  // POST /api/orders
  create(body: any): Order {
    if (!body.customerName || !body.address || !body.total) {
      throw new BadRequestException('Required fields are missing');
    }
    const newOrder: Order = { ...body, id: this.nextId() };
    this.orders.push(newOrder);
    return newOrder;
  }

  // PUT /api/orders/:id
  update(id: number, body: any): Order {
    const index = this.orders.findIndex((o) => o.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    if (!body.customerName || !body.address || !body.total) {
      throw new BadRequestException('Required fields are missing');
    }
    this.orders[index] = { ...body, id };
    return this.orders[index];
  }

  // DELETE /api/orders/:id
  remove(id: number): Order {
    const index = this.orders.findIndex((o) => o.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    return this.orders.splice(index, 1)[0];
  }
}

