import { User, CreateUserDTO, ValidationError, isValidEmail } from '../models/User';
import { v4 as uuidv4 } from 'uuid';

/**
 * REVIEW FIX: Added logging interface for better debugging
 * This allows for dependency injection of different loggers in the future
 */
interface Logger {
  debug(message: string, data?: any): void;
  error(message: string, data?: any): void;
}

class UserService {
  private users: Map<string, User> = new Map();
  private logger: Logger;

  constructor(logger?: Logger) {
    // REVIEW FIX: Injected logger for better error tracking
    this.logger = logger || {
      debug: (msg, data) => console.debug(`[UserService] ${msg}`, data),
      error: (msg, data) => console.error(`[UserService] ${msg}`, data),
    };
  }

  async list(): Promise<User[]> {
    this.logger.debug('Listing all users', { count: this.users.size });
    return Array.from(this.users.values());
  }

  async getById(id: string): Promise<User | null> {
    const user = this.users.get(id) || null;
    if (!user) {
      this.logger.debug('User not found', { id });
    }
    return user;
  }

  async create(dto: CreateUserDTO): Promise<User> {
    // REVIEW FIX: Improved validation with sanitization and email format check
    const name = dto.name?.trim() || '';
    const email = dto.email?.trim().toLowerCase() || '';

    if (!name || !email) {
      this.logger.debug('Validation failed: Missing required fields', { name, email });
      throw new ValidationError('Email and name are required');
    }

    // REVIEW FIX: Added email format validation
    if (!isValidEmail(email)) {
      this.logger.debug('Validation failed: Invalid email format', { email });
      throw new ValidationError('Invalid email format');
    }

    // REVIEW FIX: Added duplicate email check to prevent duplicates
    const existingUser = Array.from(this.users.values()).find(
      (u) => u.email === email
    );
    if (existingUser) {
      this.logger.debug('Validation failed: Email already exists', { email });
      throw new ValidationError('Email already exists');
    }

    const user: User = {
      id: uuidv4(),
      name,
      email,
      createdAt: new Date(),
    };

    this.users.set(user.id, user);
    this.logger.debug('User created successfully', { id: user.id, email });
    return user;
  }

  async delete(id: string): Promise<boolean> {
    const existed = this.users.has(id);
    if (existed) {
      this.users.delete(id);
      this.logger.debug('User deleted successfully', { id });
    } else {
      this.logger.debug('Delete failed: User not found', { id });
    }
    return existed;
  }

  /**
   * REVIEW FIX: Added cleanup method for testing
   * This safely exposes internal state clearing without breaking encapsulation
   * Only used in tests, not in production
   */
  async _clearAllUsers(): Promise<void> {
    this.logger.debug('Clearing all users (test cleanup)');
    this.users.clear();
  }
}

export const userService = new UserService();
