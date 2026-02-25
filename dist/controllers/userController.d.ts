import { Request, Response } from 'express';
declare class UserController {
    list(req: Request, res: Response): Promise<void>;
    getById(req: Request, res: Response): Promise<void>;
    create(req: Request, res: Response): Promise<void>;
}
export declare const userController: UserController;
export {};
//# sourceMappingURL=userController.d.ts.map