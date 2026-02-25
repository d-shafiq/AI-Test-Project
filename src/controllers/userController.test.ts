import { Request, Response } from 'express';
import { ValidationError } from '../models/User';

jest.mock('../services/userService');

import { userController } from './userController';
import { userService } from '../services/userService';

describe('UserController', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockJson: jest.Mock;
  let mockStatus: jest.Mock;

  beforeEach(() => {
    mockJson = jest.fn().mockReturnValue(undefined);
    mockStatus = jest.fn().mockReturnValue({ json: mockJson });

    mockRequest = {
      body: {},
      params: {},
    };

    mockResponse = {
      json: mockJson,
      status: mockStatus,
    };

    jest.clearAllMocks();
  });

  describe('list', () => {
    it('should return list of users', async () => {
      const mockUsers = [
        {
          id: '1',
          name: 'John',
          email: 'john@example.com',
          createdAt: new Date(),
        },
      ];

      (userService.list as jest.Mock).mockResolvedValue(mockUsers);

      await userController.list(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJson).toHaveBeenCalledWith(mockUsers);
    });

    it('should return 500 on error', async () => {
      (userService.list as jest.Mock).mockRejectedValue(
        new Error('Database error')
      );

      await userController.list(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(500);
    });
  });

  describe('getById', () => {
    it('should return user by id', async () => {
      const mockUser = {
        id: '1',
        name: 'John',
        email: 'john@example.com',
        createdAt: new Date(),
      };

      mockRequest.params = { id: '1' };
      (userService.getById as jest.Mock).mockResolvedValue(mockUser);

      await userController.getById(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockJson).toHaveBeenCalledWith(mockUser);
    });

    it('should return 404 if user not found', async () => {
      mockRequest.params = { id: 'nonexistent' };
      (userService.getById as jest.Mock).mockResolvedValue(null);

      await userController.getById(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(404);
    });
  });

  describe('create', () => {
    it('should create user on success', async () => {
      const newUser = {
        id: '1',
        name: 'John',
        email: 'john@example.com',
        createdAt: new Date(),
      };

      mockRequest.body = { name: 'John', email: 'john@example.com' };
      (userService.create as jest.Mock).mockResolvedValue(newUser);

      await userController.create(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(201);
      expect(mockJson).toHaveBeenCalledWith(newUser);
    });

    it('should return 400 on validation error', async () => {
      mockRequest.body = { name: '', email: '' };

      const validationError = new ValidationError('Email and name are required');
      (userService.create as jest.Mock).mockRejectedValue(validationError);

      await userController.create(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(400);
    });

    // REVIEW FIX: Added test for invalid email format
    it('should return 400 on invalid email format', async () => {
      mockRequest.body = { name: 'John', email: 'invalid-email' };

      const validationError = new ValidationError('Invalid email format');
      (userService.create as jest.Mock).mockRejectedValue(validationError);

      await userController.create(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Invalid email format' });
    });

    // REVIEW FIX: Added test for invalid request body
    it('should return 400 on invalid request body', async () => {
      mockRequest.body = null;

      await userController.create(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Invalid request body' });
    });

    // REVIEW FIX: Added test for duplicate email error
    it('should return 400 on duplicate email', async () => {
      mockRequest.body = { name: 'Jane', email: 'john@example.com' };

      const validationError = new ValidationError('Email already exists');
      (userService.create as jest.Mock).mockRejectedValue(validationError);

      await userController.create(
        mockRequest as Request,
        mockResponse as Response
      );

      expect(mockStatus).toHaveBeenCalledWith(400);
      expect(mockJson).toHaveBeenCalledWith({ error: 'Email already exists' });
    });
  });
});
