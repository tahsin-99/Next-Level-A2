import { pool } from "../../db/db"
import AppError from "../../utils/appError";


const createBookingIntoDB=async(payLoad:{
    event_id:number,
    tickets_booked:number
}, attendee_id:number)=>{
    const {event_id, tickets_booked}=payLoad
if (
    !Number.isInteger(event_id) ||
    event_id <= 0 ||
    !Number.isInteger(tickets_booked) ||
    tickets_booked <= 0
  ) {
    throw new AppError(400, "Invalid event ID or ticket quantity");
  }

    const eventResult=await pool.query(`
       SELECT * FROM events WHERE id=$1 
        `,[event_id])
  if (eventResult.rows.length === 0) {
    throw new AppError(404, "Event not found");
  }
    const event = eventResult.rows[0];
     if (event.organizer_id === attendee_id) {
    throw new AppError(403,"Organizers cannot book their own events");
  }
    if (new Date(event.date) <= new Date()) {
    throw new AppError(400,"Event has already passed");
  }
   if (event.available_seats < tickets_booked) {
    throw new AppError(400,"Insufficient seats");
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

const cancelBookingFromDB=async(booking_id:string,attendee_id:number)=>{
    const bookingResult=await pool.query(`
      SELECT 
      b. *,
      e.date AS event_date
        FROM bookings b
    JOIN events e
     ON b.event_id = e.id
    WHERE b.id = $1
      `,[booking_id])
 if (bookingResult.rows.length === 0) {
    throw new AppError(404,"Booking not found");
  }

  const booking = bookingResult.rows[0];

 
 if (Number(booking.attendee_id) !== Number(attendee_id)) {
      throw new AppError(403, "You are not allowed to cancel this booking");
    }

  
  if (booking.status === "cancelled") {
      throw new AppError(409, "Booking is already cancelled");
    }

  
  if (new Date(booking.event_date).getTime() <= Date.now()) {
      throw new AppError(400, "Booking cannot be cancelled after the event has started");
    }
 const result = await pool.query(
    `
    UPDATE bookings
    SET
      status = 'cancelled',
      updated_at = NOW()
    WHERE id = $1
    RETURNING *
    `,
    [booking_id],
  );

  
  await pool.query(
    `
    UPDATE events
    SET
      available_seats = available_seats + $1,
      updated_at = NOW()
    WHERE id = $2
    `,
    [booking.tickets_booked, booking.event_id],
  );

  return result.rows[0];
}
export const bookingService={
    createBookingIntoDB,
    getUsersBookingFromDB,
    cancelBookingFromDB
}
