export interface User {
    id: string;
    name: string;
    email: string;
    createdAt: Date;
}
export interface CreateUserDTO {
    name: string;
    email: string;
}
export declare class ValidationError extends Error {
    constructor(message: string);
}
/**
 * Email validation utility
 * Validates email format using basic regex pattern
 * REVIEW FIX: Added email format validation to prevent invalid emails
 */
export declare const isValidEmail: (email: string) => boolean;
//# sourceMappingURL=User.d.ts.map