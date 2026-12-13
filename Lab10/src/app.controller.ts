import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { Logger } from '@nestjs/common';
import { DatabaseService } from './database/database.service';

@Controller('health')
export class AppController {
  private readonly logger = new Logger(AppController.name);

  constructor(private readonly database: DatabaseService) {}

  @Get()
  async health() {
    try {
      await this.database.query('SELECT 1');
      return { status: 'ok', database: 'connected' };
    } catch (error) {
      this.logger.error('Database health check failed', error instanceof Error ? error.stack : String(error));
      throw new ServiceUnavailableException({ status: 'error', database: 'unavailable' });
    }
  }
}
