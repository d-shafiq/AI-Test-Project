"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isValidEmail = exports.ValidationError = void 0;
class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
/**
 * Email validation utility
 * Validates email format using basic regex pattern
 * REVIEW FIX: Added email format validation to prevent invalid emails
 */
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};
exports.isValidEmail = isValidEmail;
//# sourceMappingURL=User.js.map