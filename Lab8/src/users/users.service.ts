import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable()
export class UsersService {
  // In-memory list — starts empty (same as Lab 7 Task 2)
  private users: User[] = [];

  private nextId(): number {
    return this.users.length ? Math.max(...this.users.map((u) => u.id)) + 1 : 1;
  }

  // GET /api/users
  findAll(): User[] {
    return this.users;
  }

  // GET /api/users/:id
  findOne(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException('Record not found');
    return user;
  }

  // POST /api/users
  create(body: any): User {
    if (!body.name || !body.email) {
      throw new BadRequestException('Required fields are missing');
    }
    const newUser: User = { ...body, id: this.nextId() };
    this.users.push(newUser);
    return newUser;
  }

  // PUT /api/users/:id
  update(id: number, body: any): User {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    if (!body.name || !body.email) {
      throw new BadRequestException('Required fields are missing');
    }
    this.users[index] = { ...body, id };
    return this.users[index];
  }

  // DELETE /api/users/:id
  remove(id: number): User {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new NotFoundException('Record not found');
    return this.users.splice(index, 1)[0];
  }
}

