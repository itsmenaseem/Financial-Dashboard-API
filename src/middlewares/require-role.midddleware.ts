import { NextFunction, Request, Response } from "express";
import { Role } from "../types/role.type";
import { ForbiddenError } from "../errors/forbidden.error";



export const requireRoleMiddleware = (...roles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
       throw new ForbiddenError();
    }
    return next();
  };
};