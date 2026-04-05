import { Request, Response } from "express";
import { authenticateUserService, createUserService, getAllUsersService, getUserService, updateUserService } from "./user.service";
import { CreateUserInput } from "../../types/create-user-input.type";
import { Role } from "../../types/role.type";
import { Status } from "../../types/status.type";
import { ForbiddenError } from "../../errors/forbidden.error";
import { BadRequestError } from "../../errors/bad-request.error";

export async function getAllUsersController(req: Request, res: Response) {
    const {page , limit} = req.query;
    const pg = Number(page || 1);
    const lt = Number(limit || 10);
    const users = await getAllUsersService(pg,lt);
    res.status(200).json({
        users,
    });
}


export async function updateUserController(req: Request, res: Response) {
    const {role,status} = req.body;
    const {userId} = req.params;
if(req.user?.id === userId)throw new BadRequestError("You can not change your own role or status")
    const user = await updateUserService(userId as string,{role,status});
    return res.status(200).json({user});
}


export async function createUserController(req: Request, res: Response) {
    const {name,email,password,role,status} = req.body;
    const data:CreateUserInput = {name,email,password,role:Role.VIEWER,status:Status.ACTIVE}
    if(role === Role.ADMIN)throw new BadRequestError("You can not create a User with role as admin")
    if(role !== undefined)data.role = role
    if(status !== undefined)data.status = status
    const user = await createUserService(data);
    return res.status(201).json({user});
}


export async function getUserController(req: Request, res: Response) {
    const {userId} = req.params;
    if(req.user && req.user.role !== Role.ADMIN && req.user.id != userId)throw new ForbiddenError();
    const user = await getUserService(userId as string);
    return res.status(200).json({user});
}


export async function loginUserController(req: Request, res: Response){
    const {email,password} = req.body;
     const user = await authenticateUserService(email,password);
     const token = user.generateJWT();
     return res.status(200).send({user,
        token
     });
}
