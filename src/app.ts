import express from "express"
import cors from "cors"
import { authRoute } from "./modules/auth/auth.route"
import { eventRoute } from "./modules/events/event.route"
import { bookingRoute } from "./modules/bookings/booking.route"
import globalErrorHandler from "./middleware/error.middleware"



const app=express()
app.use(cors({origin:"http://localhost:3000"}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))


app.use('/api/v1/auth',authRoute)
app.use("/api/v1/events",eventRoute)
app.use('/api/v1/bookings',bookingRoute)

app.get('/', (req, res) => {
  res.send('Assignment 2 is here')
})

app.use(globalErrorHandler);

export default app