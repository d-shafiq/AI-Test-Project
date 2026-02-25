import { userService } from './userService';
import { ValidationError } from '../models/User';

describe('UserService', () => {
  beforeEach(async () => {
    // REVIEW FIX: Use safe cleanup method instead of accessing private fields
    // This respects encapsulation while still allowing test cleanup
    await userService._clearAllUsers();
  });

  describe('create', () => {
    it('should create a user with valid data', async () => {
      const user = await userService.create({
        name: 'John Doe',
        email: 'john@example.com',
      });

      expect(user).toHaveProperty('id');
      expect(user.name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
      expect(user).toHaveProperty('createdAt');
    });

    it('should throw ValidationError if email is missing', async () => {
      await expect(
        userService.create({ name: 'John', email: '' })
      ).rejects.toThrow(ValidationError);
    });

    it('should throw ValidationError if name is missing', async () => {
      await expect(
        userService.create({ name: '', email: 'john@example.com' })
      ).rejects.toThrow(ValidationError);
    });

    // REVIEW FIX: Added test for invalid email format
    it('should throw ValidationError if email format is invalid', async () => {
      await expect(
        userService.create({ name: 'John', email: 'invalid-email' })
      ).rejects.toThrow('Invalid email format');
    });

    // REVIEW FIX: Added test for duplicate email
    it('should throw ValidationError if email already exists', async () => {
      await userService.create({ name: 'John', email: 'john@example.com' });
      await expect(
        userService.create({ name: 'Jane', email: 'john@example.com' })
      ).rejects.toThrow('Email already exists');
    });

    // REVIEW FIX: Added test for whitespace handling
    it('should trim and normalize input', async () => {
      const user = await userService.create({
        name: '  John Doe  ',
        email: '  JOHN@EXAMPLE.COM  ',
      });
      expect(user.name).toBe('John Doe');
      expect(user.email).toBe('john@example.com');
    });
  });

  describe('list', () => {
    it('should return empty array initially', async () => {
      const users = await userService.list();
      expect(users).toEqual([]);
    });

    it('should return all users', async () => {
      await userService.create({ name: 'User1', email: 'user1@example.com' });
      await userService.create({ name: 'User2', email: 'user2@example.com' });

      const users = await userService.list();
      expect(users.length).toBe(2);
    });
  });

  describe('getById', () => {
    it('should return user by id', async () => {
      const created = await userService.create({
        name: 'John',
        email: 'john@example.com',
      });

      const found = await userService.getById(created.id);
      expect(found).toEqual(created);
    });

    it('should return null if user not found', async () => {
      const found = await userService.getById('nonexistent-id');
      expect(found).toBeNull();
    });
  });

  describe('delete', () => {
    // REVIEW FIX: Test for successful delete was already here, good coverage
    it('should delete user', async () => {
      const created = await userService.create({
        name: 'John',
        email: 'john@example.com',
      });

      const deleted = await userService.delete(created.id);
      expect(deleted).toBe(true);

      const found = await userService.getById(created.id);
      expect(found).toBeNull();
    });

    // REVIEW FIX: Test for non-existent user delete was already here, good
    it('should return false if user not found', async () => {
      const deleted = await userService.delete('nonexistent-id');
      expect(deleted).toBe(false);
    });
  });
});
