import { pool } from "../../db/db";
import { IEvent } from "./event.interface";

const createEventIntoDB = async (payload: IEvent) => {
  const { title, description, category, date,location,total_seats,price,organizer_id } = payload;
 
  const result = await pool.query(
    `INSERT INTO events( title, description, category, date,location,total_seats,available_seats,price,organizer_id )
        VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8) RETURNING *
        `,
    [title, description, category, date,location,total_seats,price,organizer_id],
  );
  delete result.rows[0].password;
  return result.rows[0];
};
const getEventsFromDB=async()=>{
  const result=await pool.query(`
    SELECT * FROM events
    `)
    return result.rows
}

const getSingleEvent=async(id:string)=>{
  const result=await pool.query(`
    SELECT * FROM events WHERE id=$1
    `,[id])
    return result
}
export const eventService={
    createEventIntoDB,
    getEventsFromDB,
    getSingleEvent
}