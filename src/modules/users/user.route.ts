import { Router } from "express";
import { createUser, getAllUsers, updateUser, getUser, loginUser } from "./user.controller";

const router = Router();


// Creating user

router.post("/", createUser)

// Assigning roles to user and Managing user status such as active or inactive

router.patch("/:userId", updateUser)

// get all users

router.get("/", getAllUsers)

// get single user

router.get("/", getUser)


// login user 


router.post("/login", loginUser)


export { router as UserRoutes }