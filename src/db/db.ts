import pg from "pg";
import config from "../config";

const { Pool } = pg;

export const pool = new Pool({
  connectionString: config.database_url,
});

export const initDB = async () => {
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
    await pool.query(`
            CREATE TABLE IF NOT EXISTS events(
            id SERIAL PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description TEXT  NOT NULL,
            category VARCHAR(255) NOT NULL,
            date TIMESTAMP NOT NULL ,
            location VARCHAR(255) NOT NULL ,
            total_seats INT NOT NULL CHECK(total_seats>0) ,
            available_seats INT NOT NULL 
            CHECK(available_seats>=0 AND available_seats<=total_seats),
            price NUMERIC(10,2) NOT NULL CHECK(PRICE>=0),
            organizer_id INT  NOT NULL  REFERENCES users(id) ON DELETE CASCADE,
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            );
            `);

    await pool.query(`
  CREATE TABLE IF NOT EXISTS bookings(
    id SERIAL PRIMARY KEY,

    event_id INT NOT NULL
      REFERENCES events(id) ON DELETE CASCADE,

    attendee_id INT NOT NULL
      REFERENCES users(id) ON DELETE CASCADE,

    tickets_booked INT NOT NULL
      CHECK (tickets_booked > 0),

    total_price NUMERIC(10,2) NOT NULL
      CHECK (total_price >= 0),

    status VARCHAR(20) NOT NULL
      DEFAULT 'confirmed'
      CHECK (status IN ('confirmed', 'cancelled')),

    created_at TIMESTAMP DEFAULT NOW(),

    updated_at TIMESTAMP DEFAULT NOW()
  );
`);
  } catch (error) {
    console.log(error);
  }
};
