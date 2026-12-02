import { pool } from "../../db/db";
import AppError from "../../utils/appError";
import { IEvent } from "./event.interface";

const createEventIntoDB = async (payload: IEvent) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
    organizer_id,
  } = payload;

  
  if (
    !title ||
    !description ||
    !category ||
    !date ||
    !location ||
    total_seats === undefined ||
    price === undefined
  ) {
    throw new AppError(400, "All fields are required");
  }

  
  if (
    typeof total_seats !== "number" ||
    total_seats <= 0 ||
    typeof price !== "number" ||
    price < 0 ||
    isNaN(Date.parse(date))
  ) {
    throw new AppError(400, "Invalid event data");
  }

  const result = await pool.query(
    `INSERT INTO events(
      title, description, category, date, location,
      total_seats, available_seats, price, organizer_id
    )
    VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8)
    RETURNING *`,
    [
      title,
      description,
      category,
      date,
      location,
      total_seats,
      price,
      organizer_id,
    ],
  );

  return result.rows[0];
};
const getEventsFromDB = async () => {
  const result = await pool.query(`
    SELECT * FROM events
    `);
  return result.rows;
};

const getSingleEventFromDB = async (id: string) => {
  const result = await pool.query(
    `
    SELECT * FROM events WHERE id=$1
    `,
    [id],
  );
  if (result.rows.length === 0) {
    throw new AppError(404, "Event not found");
  }
  return result;
};

const updateEventFromDB = async (id: string, payLoad: any) => {
  const {
    title,
    description,
    category,
    date,
    location,
    total_seats,
    price,
  } = payLoad;

  const fields: string[] = [];
  const values: any[] = [];
  let index = 1;

  if (title !== undefined) {
    fields.push(`title = $${index}`);
    values.push(title);
    index++;
  }

  if (description !== undefined) {
    fields.push(`description = $${index}`);
    values.push(description);
    index++;
  }

  if (category !== undefined) {
    fields.push(`category = $${index}`);
    values.push(category);
    index++;
  }

  if (date !== undefined) {
    fields.push(`date = $${index}`);
    values.push(date);
    index++;
  }

  if (location !== undefined) {
    fields.push(`location = $${index}`);
    values.push(location);
    index++;
  }

  if (total_seats !== undefined) {
    const soldResult = await pool.query(
      `
      SELECT COALESCE(SUM(tickets_booked), 0) AS sold
      FROM bookings
      WHERE event_id = $1
      AND status = 'confirmed'
      `,
      [id],
    );

    const sold = Number(soldResult.rows[0].sold);
    const newAvailableSeats = total_seats - sold;

     if (newAvailableSeats < 0) {
      throw new AppError(
        400,
        "Total seats cannot be less than the tickets already sold",
      );
    }

    fields.push(`total_seats = $${index}`);
    values.push(total_seats);
    index++;

    fields.push(`available_seats = $${index}`);
    values.push(newAvailableSeats);
    index++;
  }

  if (price !== undefined) {
    fields.push(`price = $${index}`);
    values.push(price);
    index++;
  }

  if (fields.length === 0) {
    throw new Error("At least one field is required to update");
  }

  fields.push(`updated_at = NOW()`);

  values.push(id);

  const result = await pool.query(
    `
    UPDATE events
    SET ${fields.join(", ")}
    WHERE id = $${index}
    RETURNING *
    `,
    values,
  );

  return result;
};
const deleteEventFromDB = async (id: string) => {
  const bookingResult = await pool.query(
    `
    SELECT id
    FROM bookings
    WHERE event_id = $1
    AND status = 'confirmed'
    `,
    [id],
  );

  if (bookingResult.rows.length > 0) {
    throw new AppError(
      400,
      "Cannot delete event with confirmed bookings",
    );
  }

  const result = await pool.query(
    `
    DELETE FROM events
    WHERE id = $1
    RETURNING *
    `,
    [id],
  );

  if (result.rows.length === 0) {
    throw new AppError(404, "Event not found");
  }

  return result;
};
export const eventService = {
  createEventIntoDB,
  getEventsFromDB,
  getSingleEventFromDB,
  updateEventFromDB,
  deleteEventFromDB
};
