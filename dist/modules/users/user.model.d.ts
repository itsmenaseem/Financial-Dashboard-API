import mongoose from "mongoose";
import { Role } from "../../types/role.type";
import { Status } from "../../types/status.type";
export interface UserDoc extends Document {
    name: string;
    email: string;
    password: string;
    role: Role;
    status: Status;
    comparePassword(password: string): Promise<boolean>;
    generateJWT(): string;
}
export declare const User: mongoose.Model<UserDoc, {}, {}, {}, mongoose.Document<unknown, {}, UserDoc, {}, mongoose.DefaultSchemaOptions> & UserDoc & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, UserDoc>;
//# sourceMappingURL=user.model.d.ts.map