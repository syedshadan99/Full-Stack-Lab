import { Injectable, UnauthorizedException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Role } from './role.enum';

interface LoginUser {
  email: string;
  password: string;
  role: Role;
}

export interface AuthenticatedUser {
  email: string;
  role: Role;
}

@Injectable()
export class AuthService {
  private readonly users: LoginUser[] = [
    { email: 'admin@shopora.com', password: 'admin123', role: Role.ADMIN },
    { email: 'customer@shopora.com', password: 'customer123', role: Role.CUSTOMER },
  ];

  private readonly sessions = new Map<string, AuthenticatedUser>();

  login(email: string, password: string) {
    const user = this.users.find(
      (candidate) => candidate.email === email && candidate.password === password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const accessToken = randomUUID();
    const authenticatedUser = { email: user.email, role: user.role };
    this.sessions.set(accessToken, authenticatedUser);

    return { accessToken, user: authenticatedUser };
  }

  authenticate(accessToken: string): AuthenticatedUser {
    const user = this.sessions.get(accessToken);
    if (!user) {
      throw new UnauthorizedException('Invalid access token');
    }
    return user;
  }
}
