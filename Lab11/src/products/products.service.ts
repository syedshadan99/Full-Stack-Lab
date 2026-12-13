import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

export interface CreateProductDto {
  name?: unknown;
  category?: unknown;
  description?: unknown;
  imageUrl?: unknown;
  price?: unknown;
  stock?: unknown;
}

@Injectable()
export class ProductsService {
  private readonly logger = new Logger(ProductsService.name);

  constructor(private readonly database: DatabaseService) {}

  async findAll() {
    try {
      const result = await this.database.query(
        'SELECT id, slug, name, category, description, image_url, price, stock FROM products ORDER BY id',
      );
      return result.rows;
    } catch (error) {
      this.logger.error('Could not load products', error instanceof Error ? error.stack : String(error));
      throw new InternalServerErrorException({ error: 'Could not load products.' });
    }
  }

  async create(body: CreateProductDto) {
    const {
      name,
      category,
      description = '',
      imageUrl = '',
      price,
      stock,
    } = body || {};
    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (
      typeof name !== 'string' ||
      !name.trim() ||
      typeof category !== 'string' ||
      !category.trim() ||
      typeof description !== 'string' ||
      typeof imageUrl !== 'string' ||
      price === '' ||
      price === null ||
      price === undefined ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice < 0 ||
      !Number.isInteger(parsedStock) ||
      parsedStock < 0
    ) {
      throw new BadRequestException(
        'Provide a name, category, valid price, and non-negative whole-number stock.',
      );
    }

    const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!slug) {
      throw new BadRequestException('Product name must contain letters or numbers.');
    }

    try {
      const result = await this.database.query(
        `INSERT INTO products (slug, name, category, description, image_url, price, stock)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         RETURNING id, slug, name, category, description, image_url, price, stock`,
        [slug, name.trim(), category.trim(), description.trim(), imageUrl.trim(), parsedPrice, parsedStock],
      );
      return result.rows[0];
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
        throw new ConflictException('A product with this name already exists.');
      }

      this.logger.error('Could not create product', error instanceof Error ? error.stack : String(error));
      throw new InternalServerErrorException({ error: 'Could not create product.' });
    }
  }
}
