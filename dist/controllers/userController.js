"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const userService_1 = require("../services/userService");
const User_1 = require("../models/User");
class UserController {
    async list(req, res) {
        try {
            const users = await userService_1.userService.list();
            res.json(users);
        }
        catch (error) {
            // REVIEW FIX: Added error logging for better debugging
            console.error('[UserController] list() error:', error);
            res.status(500).json({ error: 'Failed to fetch users' });
        }
    }
    async getById(req, res) {
        try {
            const user = await userService_1.userService.getById(req.params.id);
            if (!user) {
                res.status(404).json({ error: 'User not found' });
                return;
            }
            res.json(user);
        }
        catch (error) {
            // REVIEW FIX: Added error logging for better debugging
            console.error('[UserController] getById() error:', error);
            res.status(500).json({ error: 'Failed to fetch user' });
        }
    }
    async create(req, res) {
        try {
            // REVIEW FIX: Input validation before reaching service
            if (!req.body || typeof req.body !== 'object') {
                res.status(400).json({ error: 'Invalid request body' });
                return;
            }
            const user = await userService_1.userService.create(req.body);
            res.status(201).json(user);
        }
        catch (error) {
            // REVIEW FIX: Improved error logging with context
            if (error instanceof User_1.ValidationError) {
                console.warn('[UserController] Validation error:', error.message);
                res.status(400).json({ error: error.message });
            }
            else {
                console.error('[UserController] create() error:', error);
                res.status(500).json({ error: 'Failed to create user' });
            }
        }
    }
}
exports.userController = new UserController();
//# sourceMappingURL=userController.js.map