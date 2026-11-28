import pg from "pg"
import config from "../config"

const {Pool}=pg

export const pool =new Pool({
    connectionString:config.database_url
})

export const initDB=async()=>{
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(200) NOT NULL,
            email VARCHAR(250) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(25) CHECK (role IN ('attendee','organizer')) DEFAULT 'attendee',
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            );
            `);
    } catch (error) {
        console.log(error);
    }
}