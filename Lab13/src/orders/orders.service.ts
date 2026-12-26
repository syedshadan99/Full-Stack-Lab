import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface OrderItemInput {
  id?: unknown;
  name?: unknown;
  price?: unknown;
  quantity?: unknown;
}

export interface CreateOrderDto {
  userId?: unknown;
  customerName?: unknown;
  email?: unknown;
  phone?: unknown;
  address?: unknown;
  city?: unknown;
  postalCode?: unknown;
  paymentMethod?: unknown;
  items?: unknown;
}

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(private readonly database: DatabaseService) {}

  async create(body: CreateOrderDto) {
    const customerName = typeof body?.customerName === 'string' ? body.customerName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const address = typeof body?.address === 'string' ? body.address.trim() : '';
    const city = typeof body?.city === 'string' ? body.city.trim() : '';
    const postalCode = typeof body?.postalCode === 'string' ? body.postalCode.trim() : '';
    const paymentMethod = body?.paymentMethod === 'card' ? 'card' : 'cash_on_delivery';
    const rawItems = Array.isArray(body?.items) ? (body.items as OrderItemInput[]) : [];

    if (!customerName || !email || !phone || !address || !city || !postalCode || !rawItems.length) {
      throw new BadRequestException('Fill all delivery fields and include at least one cart item.');
    }

    const items = rawItems.map((item) => {
      const price = Number(item.price);
      const quantity = Number(item.quantity);
      const productName = typeof item.name === 'string' ? item.name.trim() : '';
      const productId = item.id !== undefined && item.id !== null && /^\d+$/.test(String(item.id))
        ? Number(item.id)
        : null;

      if (!productName || !Number.isFinite(price) || price < 0 || !Number.isInteger(quantity) || quantity < 1) {
        throw new BadRequestException('Order contains an invalid cart item.');
      }
      return { productId, productName, unitPrice: price, quantity };
    });

    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const shipping = subtotal < 5000 ? 200 : 0;
    const total = subtotal + shipping;
    const userId = body?.userId !== undefined && body?.userId !== null && /^\d+$/.test(String(body.userId))
      ? Number(body.userId)
      : null;

    try {
      const orderResult = await this.database.query<{ id: string; total: string; status: string }>(
        `INSERT INTO orders (
           user_id, customer_name, email, phone, address, city, postal_code,
           payment_method, subtotal, shipping, total
         )
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
         RETURNING id, total, status`,
        [userId, customerName, email, phone, address, city, postalCode, paymentMethod, subtotal, shipping, total],
      );
      const order = orderResult.rows[0];

      for (const item of items) {
        await this.database.query(
          `INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity)
           VALUES ($1, $2, $3, $4, $5)`,
          [order.id, item.productId, item.productName, item.unitPrice, item.quantity],
        );
      }

      return {
        message: 'Order placed successfully.',
        order: { id: order.id, total: Number(order.total), status: order.status },
      };
    } catch (error) {
      if (error instanceof BadRequestException) throw error;
      this.logger.error('Could not place order', error instanceof Error ? error.stack : String(error));
      throw new InternalServerErrorException('Could not place order.');
    }
  }
}
