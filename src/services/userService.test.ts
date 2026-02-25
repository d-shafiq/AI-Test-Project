import { userService } from './userService';
import { ValidationError } from '../models/User';

describe('UserService', () => {
  beforeEach(() => {
    // Clear users before each test
    (userService as any).users.clear();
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

    it('should return false if user not found', async () => {
      const deleted = await userService.delete('nonexistent-id');
      expect(deleted).toBe(false);
    });
  });
});
