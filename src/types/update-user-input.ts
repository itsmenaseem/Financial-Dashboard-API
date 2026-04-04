import { Role } from "./role.type";
import { Status } from "./status.type";

export interface UpdateUserInput {
  role?: Role;
  status?: Status;
};
