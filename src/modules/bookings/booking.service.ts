import { pool } from "../../db/db"


const createBookingIntoDB=async(payLoad:{
    event_id:number,
    tickets_booked:number
}, attendee_id:number)=>{
    const {event_id, tickets_booked}=payLoad


    const eventResult=await pool.query(`
       SELECT * FROM events WHERE id=$1 
        `,[event_id])
 if (eventResult.rows.length === 0) {
    throw new Error("Event not found");
  }
    const event = eventResult.rows[0];
     if (event.organizer_id === attendee_id) {
    throw new Error("Organizers cannot book their own events");
  }
    if (new Date(event.date) <= new Date()) {
    throw new Error("Event has already passed");
  }
   if (event.available_seats < tickets_booked) {
    throw new Error("Insufficient seats");
  }
   const total_price = Number(event.price) * tickets_booked;

    await pool.query(
    `
    UPDATE events
    SET
      available_seats = available_seats - $1,
      updated_at = NOW()
    WHERE id = $2
    RETURNING *
    `,
    [tickets_booked, event_id],
  );
   const bookingResult = await pool.query(
    `
    INSERT INTO bookings(
      event_id,
      attendee_id,
      tickets_booked,
      total_price,
      status
    )
    VALUES($1, $2, $3, $4, 'confirmed')
    RETURNING *
    `,
    [
      event_id,
      attendee_id,
      tickets_booked,
      total_price,
    ],
  );

  return bookingResult;
};

const getUsersBookingFromDB=async(attendee_id:number)=>{
    const result=await pool.query(`
       SELECT
       b.id,
       json_build_object(
       'id',e.id,
       'title',e.title,
       'date',e.date,
        'location',e.location

       ) AS event,
         b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at
    FROM bookings b
    JOIN events e
      ON b.event_id = e.id
    WHERE b.attendee_id = $1
    ORDER BY b.created_at DESC
        `,[attendee_id] )
        return result
}
export const bookingService={
    createBookingIntoDB,
    getUsersBookingFromDB
}
