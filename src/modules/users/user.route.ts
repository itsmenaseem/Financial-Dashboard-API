import { Router } from "express";
import {
  createUserController,
  getAllUsersController,
  updateUserController,
  getUserController,
  loginUserController,
} from "./user.controller";
import { body, param, query } from "express-validator";
import { requestValidationMiddleware } from "../../middlewares/request-validaton.middleware";
import { Role } from "../../types/role.type";
import { Status } from "../../types/status.type";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { requireRoleMiddleware } from "../../middlewares/require-role.midddleware";

const router = Router();

// Creating user

router.post(
  "/",
  [
    body("name")
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ min: 3, max: 200 })
      .withMessage("Name must be between 3 and 200 characters"),
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .trim()
      .isEmail()
      .withMessage("Email should be valid")
      .toLowerCase(),
    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 6 })
      .withMessage("Password must have atleast 6 char long"),
    body("role")
      .optional()
      .isIn(Object.values(Role))
      .withMessage("Role must be admin, analyst, or viewer"),
    body("status")
      .optional()
      .isIn(Object.values(Status))
      .withMessage("Status must be active, or inactive"),
  ],
  requestValidationMiddleware,
  authMiddleware,
  requireRoleMiddleware(Role.ADMIN),
  createUserController,
);

// login user

router.post(
  "/login",
  [
    body("email")
      .notEmpty()
      .withMessage("Email is required")
      .trim()
      .isEmail()
      .withMessage("Email should be valid")
      .toLowerCase(),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  requestValidationMiddleware,
  loginUserController,
);

// get all users

router.get(
  "/",
  authMiddleware,
  requireRoleMiddleware(Role.ADMIN),
  [
    query("page")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Page should a positive integer "),
    query("limit")
      .optional()
      .isInt({ min: 1 })
      .withMessage("Limit should a positive integer "),
  ],
  requestValidationMiddleware,
  getAllUsersController,
);

// Assigning roles to user and Managing user status such as active or inactive

router.patch(
  "/:userId",
  authMiddleware,
  requireRoleMiddleware(Role.ADMIN),
  [
    param("userId")
      .notEmpty()
      .withMessage("UserId is required")
      .isMongoId()
      .withMessage("Invalid MongoDB ID"),
    body("role")
      .optional()
      .isIn(Object.values(Role))
      .withMessage("Role must be admin, analyst, or viewer"),
    body("status")
      .optional()
      .isIn(Object.values(Status))
      .withMessage("Status must be active, or inactive"),
  ],
  requestValidationMiddleware,
  updateUserController,
);

// get single user

router.get(
  "/:userId",
  authMiddleware,
  requireRoleMiddleware(Role.ADMIN, Role.ANALYST, Role.VIEWER),
  [
    param("userId")
      .notEmpty()
      .withMessage("userId is required")
      .isMongoId()
      .withMessage("Invalid MongoDB ID"),
  ],
  requestValidationMiddleware,
  getUserController,
);

export { router as UserRoutes };
