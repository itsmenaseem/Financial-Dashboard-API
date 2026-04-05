import { Role } from "./role.type";
import { Status } from "./status.type";
export interface CreateUserInput {
    name: string;
    email: string;
    password: string;
    role: Role;
    status: Status;
}
//# sourceMappingURL=create-user-input.type.d.ts.map