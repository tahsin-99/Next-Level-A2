import app from "./app";
import config from "./config";
import { initDB, pool } from "./db/db";



const startServer=async()=>{
    try {

        const time= await pool.query("SELECT NOW()")
        console.log("Database connectted successfully on :" ,time.rows[0].now);

        initDB()

        app.listen(config.port,()=>{
    console.log(`The server is running PORT ${config.port} !!`);
})
    } catch (error) {
        console.error("Failed to connect server",error)
    }
}
startServer()
