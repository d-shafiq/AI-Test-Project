"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = void 0;
const User_1 = require("../models/User");
const uuid_1 = require("uuid");
class UserService {
    constructor(logger) {
        this.users = new Map();
        // REVIEW FIX: Injected logger for better error tracking
        this.logger = logger || {
            debug: (msg, data) => console.debug(`[UserService] ${msg}`, data),
            error: (msg, data) => console.error(`[UserService] ${msg}`, data),
        };
    }
    async list() {
        this.logger.debug('Listing all users', { count: this.users.size });
        return Array.from(this.users.values());
    }
    async getById(id) {
        const user = this.users.get(id) || null;
        if (!user) {
            this.logger.debug('User not found', { id });
        }
        return user;
    }
    async create(dto) {
        // REVIEW FIX: Improved validation with sanitization and email format check
        const name = dto.name?.trim() || '';
        const email = dto.email?.trim().toLowerCase() || '';
        if (!name || !email) {
            this.logger.debug('Validation failed: Missing required fields', { name, email });
            throw new User_1.ValidationError('Email and name are required');
        }
        // REVIEW FIX: Added email format validation
        if (!(0, User_1.isValidEmail)(email)) {
            this.logger.debug('Validation failed: Invalid email format', { email });
            throw new User_1.ValidationError('Invalid email format');
        }
        // REVIEW FIX: Added duplicate email check to prevent duplicates
        const existingUser = Array.from(this.users.values()).find((u) => u.email === email);
        if (existingUser) {
            this.logger.debug('Validation failed: Email already exists', { email });
            throw new User_1.ValidationError('Email already exists');
        }
        const user = {
            id: (0, uuid_1.v4)(),
            name,
            email,
            createdAt: new Date(),
        };
        this.users.set(user.id, user);
        this.logger.debug('User created successfully', { id: user.id, email });
        return user;
    }
    async delete(id) {
        const existed = this.users.has(id);
        if (existed) {
            this.users.delete(id);
            this.logger.debug('User deleted successfully', { id });
        }
        else {
            this.logger.debug('Delete failed: User not found', { id });
        }
        return existed;
    }
    /**
     * REVIEW FIX: Added cleanup method for testing
     * This safely exposes internal state clearing without breaking encapsulation
     * Only used in tests, not in production
     */
    async _clearAllUsers() {
        this.logger.debug('Clearing all users (test cleanup)');
        this.users.clear();
    }
}
exports.userService = new UserService();
//# sourceMappingURL=userService.js.map