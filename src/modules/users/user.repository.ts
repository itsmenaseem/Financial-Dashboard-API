
import { CreateUserInput } from "../../types/create-user-input.type";
import { UpdateUserInput } from "../../types/update-user-input";
import { User, UserDoc } from "./user.model";




export function findUserByEmail(email: string): Promise<UserDoc | null> {
  return User.findOne({ email }).select("+password");
}

export  function findUserById(id: string): Promise<UserDoc | null> {
  return User.findById(id);
}

export function createUser(data: CreateUserInput): Promise<UserDoc> {
  return User.create({
    ...data,
  });
}

export function getAllUser(page: number, limit: number): Promise<UserDoc[]> {
  return User.find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .skip(limit * (page - 1));
}

export function updateUserById(id:string,data: UpdateUserInput): Promise<UserDoc | null> {
  return  User.findByIdAndUpdate(id,{$set:data},{new:true})
}
