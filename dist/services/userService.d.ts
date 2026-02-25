import { User, CreateUserDTO } from '../models/User';
/**
 * REVIEW FIX: Added logging interface for better debugging
 * This allows for dependency injection of different loggers in the future
 */
interface Logger {
    debug(message: string, data?: any): void;
    error(message: string, data?: any): void;
}
declare class UserService {
    private users;
    private logger;
    constructor(logger?: Logger);
    list(): Promise<User[]>;
    getById(id: string): Promise<User | null>;
    create(dto: CreateUserDTO): Promise<User>;
    delete(id: string): Promise<boolean>;
    /**
     * REVIEW FIX: Added cleanup method for testing
     * This safely exposes internal state clearing without breaking encapsulation
     * Only used in tests, not in production
     */
    _clearAllUsers(): Promise<void>;
}
export declare const userService: UserService;
export {};
//# sourceMappingURL=userService.d.ts.map