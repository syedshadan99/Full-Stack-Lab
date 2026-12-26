import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { DatabaseService } from '../database/database.service';

export interface SignupDto {
  fullName?: unknown;
  email?: unknown;
  password?: unknown;
}

export interface LoginDto {
  email?: unknown;
  password?: unknown;
}

function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;
  const derived = scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(private readonly database: DatabaseService) {}

  async signup(body: SignupDto) {
    const fullName = typeof body?.fullName === 'string' ? body.fullName.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!fullName || !email || !email.includes('@') || password.length < 6) {
      throw new BadRequestException(
        'Provide your full name, a valid email, and a password of at least 6 characters.',
      );
    }

    const passwordHash = hashPassword(password);

    try {
      const result = await this.database.query<{
        id: string;
        full_name: string;
        email: string;
        created_at: string;
      }>(
        `INSERT INTO users (full_name, email, password_hash)
         VALUES ($1, $2, $3)
         RETURNING id, full_name, email, created_at`,
        [fullName, email, passwordHash],
      );
      const user = result.rows[0];
      return {
        message: 'Account created successfully.',
        user: { id: user.id, fullName: user.full_name, email: user.email },
      };
    } catch (error) {
      if (typeof error === 'object' && error !== null && 'code' in error && error.code === '23505') {
        throw new ConflictException('An account with this email already exists.');
      }
      this.logger.error('Signup failed', error instanceof Error ? error.stack : String(error));
      throw new InternalServerErrorException('Could not create account.');
    }
  }

  async login(body: LoginDto) {
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!email || !password) {
      throw new BadRequestException('Email and password are required.');
    }

    try {
      const result = await this.database.query<{
        id: string;
        full_name: string;
        email: string;
        password_hash: string;
      }>(
        'SELECT id, full_name, email, password_hash FROM users WHERE email = $1 LIMIT 1',
        [email],
      );
      const user = result.rows[0];
      if (!user || !verifyPassword(password, user.password_hash)) {
        throw new UnauthorizedException('Invalid email or password.');
      }

      return {
        message: 'Signed in successfully.',
        user: { id: user.id, fullName: user.full_name, email: user.email },
      };
    } catch (error) {
      if (error instanceof UnauthorizedException || error instanceof BadRequestException) {
        throw error;
      }
      this.logger.error('Login failed', error instanceof Error ? error.stack : String(error));
      throw new InternalServerErrorException('Could not sign in.');
    }
  }
}
