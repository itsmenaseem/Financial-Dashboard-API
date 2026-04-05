import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/unautorized.error";
import  jwt  from "jsonwebtoken";
import { jwtConfig } from "../configs/jwt.config";
import { Role } from "../types/role.type";
import { Status } from "../types/status.type";
interface JwtPayload {
    id:string;
    email:string,
    role:Role,
    status:Status
}
export function authMiddleware(req:Request,res:Response,next:NextFunction){
    const header = req.headers.authorization
    if(!header || !header.startsWith("Bearer ")){
        throw new UnauthorizedError("Token not provided")
    }
    const token = header.split(" ")[1];
    try {
        const payload = jwt.verify(token!,jwtConfig.JWT_SECRET!) as JwtPayload;
        req.user = payload;
        if(req.user?.status === Status.INACTIVE)throw new UnauthorizedError("Your status is inactive please contact your admin")
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            throw new UnauthorizedError("Token expired");
        }
        throw new UnauthorizedError("Invalid token");
    }
}