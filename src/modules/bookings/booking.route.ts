import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authMiddleware } from "../../middleware/auth.middleware";

const route = Router();

route.post(
  "/",
  authMiddleware.verifyToken,
  authMiddleware.authorizedRoles("organizer", "attendee"),
  bookingController.createBooking,
);
route.get("/", authMiddleware.verifyToken, bookingController.getUserBookings);
route.patch(
  "/:id/cancel",
  authMiddleware.verifyToken,
  bookingController.cancelBookingId,
);
export const bookingRoute = route;
