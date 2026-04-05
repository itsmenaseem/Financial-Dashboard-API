import express, { NextFunction, Request, Response } from "express";
import { UserRoutes } from "./modules/users/user.route";
import { errorMiddleware } from "./middlewares/error.middleware";
import { NotFoundError } from "./errors/not-found.error";
import { RecordRoutes} from "./modules/records/record.route";
import { Role } from "./types/role.type";
import { DashboardRoutes } from "./modules/dashboard/dashboard.route";
import { authMiddleware } from "./middlewares/auth.middleware";
import { Status } from "./types/status.type";

const app = express();

// extending express request so that can use req.user
declare global {
    namespace Express {
        interface Request {
            user?:{
                id:string,
                email:string,
                role:Role,
                status:Status
            }
        }
    }
}

app.use(express.urlencoded({extended:true}));

app.use(express.json())

app.use("/users",UserRoutes);

app.use("/records",authMiddleware,RecordRoutes)

app.use("/dashboards",authMiddleware,DashboardRoutes)

app.use((req:Request,res:Response,next:NextFunction)=>{
    throw new NotFoundError();
})
app.use(errorMiddleware);

export {app};