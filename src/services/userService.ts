import { User, CreateUserDTO, ValidationError } from '../models/User';
import { v4 as uuidv4 } from 'uuid';

class UserService {
  private users: Map<string, User> = new Map();

  async list(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async getById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async create(dto: CreateUserDTO): Promise<User> {
    if (!dto.email || !dto.name) {
      throw new ValidationError('Email and name are required');
    }

    const user: User = {
      id: uuidv4(),
      name: dto.name,
      email: dto.email,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    return user;
  }

  async delete(id: string): Promise<boolean> {
    return this.users.delete(id);
  }
}

export const userService = new UserService();
