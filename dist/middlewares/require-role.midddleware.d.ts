import { NextFunction, Request, Response } from "express";
import { Role } from "../types/role.type";
export declare const requireRoleMiddleware: (...roles: Role[]) => (req: Request, res: Response, next: NextFunction) => void;
//# sourceMappingURL=require-role.midddleware.d.ts.map