"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../modules/users/user.model");
const role_type_1 = require("../types/role.type");
const db_wrapper_1 = require("../wrappers/db.wrapper");
require("dotenv/config");
async function adminSeedInit() {
    try {
        // connect to db
        await db_wrapper_1.MongoDBWrapper.connect(process.env.MONGO_URI);
        const name = "Admin";
        const email = "admin@gmail.com";
        const password = "admin123";
        const role = role_type_1.Role.ADMIN;
        const admin = await user_model_1.User.create({
            name, email, password, role
        });
        console.log(`Admin created `, admin);
    }
    catch (error) {
        const message = (error instanceof Error) ? error.message : "Admin seeding failed";
        console.error(message);
    }
    finally {
        await db_wrapper_1.MongoDBWrapper.disconnect();
    }
}
adminSeedInit();
//# sourceMappingURL=admin.seed.js.map