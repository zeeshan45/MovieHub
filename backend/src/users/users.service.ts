import { Injectable, OnModuleInit } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

export interface User {
  id: string;
  email: string;
  password: string;
}

@Injectable()
export class UsersService implements OnModuleInit {
  private users: User[] = [];
  private initialized = false;

  async onModuleInit() {
    await this.initializeDefaultUser();
  }

  private async initializeDefaultUser() {
    if (this.initialized) return;

    const hashedPassword = await bcrypt.hash('password123', 10);
    this.users.push({
      id: '1',
      email: 'demo@example.com',
      password: hashedPassword,
    });
    this.initialized = true;
  }

  async findByEmail(email: string): Promise<User | null> {
    await this.initializeDefaultUser();
    return this.users.find((user) => user.email === email) || null;
  }

  async findById(id: string): Promise<User | null> {
    await this.initializeDefaultUser();
    return this.users.find((user) => user.id === id) || null;
  }

  async create(email: string, password: string): Promise<User> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user: User = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
    };
    this.users.push(user);
    return user;
  }
}

