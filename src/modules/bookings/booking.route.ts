import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authMiddleware } from "../../middleware/auth";

const route=Router()

route.post('/',authMiddleware.verifyToken ,authMiddleware.authorizedRoles("organizer","attendee"),bookingController.createBooking)
route.get('/',authMiddleware.verifyToken,bookingController.getUserBookings)

export const bookingRoute=route