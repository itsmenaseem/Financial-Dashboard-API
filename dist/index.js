"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
const app_1 = require("./app");
const port_config_1 = require("./configs/port.config");
const db_wrapper_1 = require("./wrappers/db.wrapper");
const db_config_1 = require("./configs/db.config");
// import { MongoMemoryServer } from 'mongodb-memory-server';
let server = null;
function closeServer() {
    // server.close is async callback version means we need to wait here thats why i have made this promise 
    return new Promise((resolve, reject) => {
        if (!server)
            return resolve();
        server.close((err) => {
            if (err)
                return reject(err);
            resolve();
        });
    });
}
async function gracefullShutdown(exitcode = 0) {
    try {
        if (server) {
            await closeServer();
        }
        // db close
        await db_wrapper_1.MongoDBWrapper.disconnect();
        process.exit(exitcode);
    }
    catch (error) {
        process.exit(1);
    }
}
async function startServer() {
    try {
        // connect to db
        await db_wrapper_1.MongoDBWrapper.connect(db_config_1.dbConfig.MONGO_URI);
        const PORT = port_config_1.portConfig.PORT;
        server = app_1.app.listen(PORT, () => {
            console.log("server is listening on Port: ", PORT);
        });
        process.on("uncaughtException", () => {
            process.exit(1);
        });
        process.on("unhandledRejection", async (err) => {
            console.error(err);
            await gracefullShutdown();
        });
        process.on("SIGTERM", async (err) => {
            console.error(err);
            await gracefullShutdown();
        });
        process.on("SIGINT", async (err) => {
            console.error(err);
            await gracefullShutdown();
        });
        server.on("close", () => {
            console.log("shuting down express server");
        });
    }
    catch (error) {
        console.error(error);
        gracefullShutdown();
    }
}
startServer();
//# sourceMappingURL=index.js.map