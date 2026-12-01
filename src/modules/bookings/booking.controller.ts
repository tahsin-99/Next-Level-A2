import { RequestHandler } from "express";
import { bookingService } from "./booking.service";

const createBooking: RequestHandler = async (req, res) => {
  try {
    const result = await bookingService.createBookingIntoDB(
      req.body,
      req.user.id,
    );
    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error,
    });
  }
};
const getUserBookings: RequestHandler = async (req, res) => {
  try {
    const result = await bookingService.getUsersBookingFromDB(req.user.id);

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error,
    });
  }
};

const cancelBookingId:RequestHandler=async(req,res)=>{
  try {
    const result=await bookingService.cancelBookingFromDB(req.params.id as string,
      req.user.id )
       res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
      error,
    });
  }
}
export const bookingController = {
  createBooking,
  getUserBookings,
  cancelBookingId
};
