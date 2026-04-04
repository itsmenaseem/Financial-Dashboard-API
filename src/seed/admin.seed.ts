import { dbConfig } from "../configs/db.config";
import { User } from "../modules/users/user.model";
import { Role } from "../types/role.type";
import { MongoDBWrapper } from "../wrappers/db.wrapper";
import "dotenv/config"

async function adminSeedInit(){
    try {
        // connect to db
        await MongoDBWrapper.connect(process.env.MONGO_URI!)
        const name = "Admin"
        const email = "admin@gmail.com"
        const password = "admin123"
        const role = Role.ADMIN 
        const admin = await User.create({
            name,email,password,role
        });
        console.log(`Admin created `,admin);
    } catch (error:unknown) {
        const message = (error instanceof Error) ? error.message : "Admin seeding failed"
        console.error(message)
    }
    finally{
        await MongoDBWrapper.disconnect();
    }
}

adminSeedInit();