import "dotenv/config"
import {app} from "./app"
import { portConfig } from "./configs/port.config"
import { Server } from "node:http";
import { MongoDBWrapper } from "./wrappers/db.wrapper";
import { dbConfig } from "./configs/db.config";
import { MongoMemoryServer } from 'mongodb-memory-server';

let server:Server| null = null;

function closeServer(): Promise<void> {

    // server.close is async callback version means we need to wait here thats why i have made this promise 
    return new Promise((resolve, reject) => {
        if (!server) return resolve();
        server.close((err) => {
            if (err) return reject(err);
            resolve();
        });
    });
}

async function gracefullShutdown(exitcode = 0){
    try {
        if(server){
           await closeServer();
        }
        // db close
        await MongoDBWrapper.disconnect();
        process.exit(exitcode)
    } catch (error) {
        process.exit(1)
    }
}
async function startServer(){
    try {
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        // connect to db
        await MongoDBWrapper.connect(uri);
        const PORT = portConfig.PORT;
         server = app.listen(PORT , ()=>{
            console.log("server is listening on Port: ",PORT);
        });
        process.on("uncaughtException",()=>{
            process.exit(1);
        })

        process.on("unhandledRejection",async(err)=>{
             console.error(err)
            await gracefullShutdown()
        })

        process.on("SIGTERM" , async(err)=>{
             console.error(err)
            await gracefullShutdown()
        })

        process.on("SIGINT" , async(err)=>{
            console.error(err)
            await gracefullShutdown()
        })
        server.on("close",()=>{
            console.log("shuting down express server");
        })
    } catch (error) {
        console.error(error);
        gracefullShutdown()
    }
}

startServer();
