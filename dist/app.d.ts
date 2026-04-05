import { Role } from "./types/role.type";
import { Status } from "./types/status.type";
declare const app: import("express-serve-static-core").Express;
declare global {
    namespace Express {
        interface Request {
            user?: {
                id: string;
                email: string;
                role: Role;
                status: Status;
            };
        }
    }
}
export { app };
//# sourceMappingURL=app.d.ts.map