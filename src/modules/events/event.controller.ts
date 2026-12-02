import { RequestHandler } from "express";
import { eventService } from "./event.service";

const createEvents: RequestHandler = async (req, res,next) => {
  try {
    const eventData = {
      ...req.body,
      organizer_id: req.user.id,
    };

    const result = await eventService.createEventIntoDB(eventData);

    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error) {
    next(error)
  }
};

const getAllEvents: RequestHandler = async (req, res,next) => {
  try {
    const result = await eventService.getEventsFromDB();
      res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: result,
    });
  } catch (error) {
   next(error)
  }
};

const getSingleEvent: RequestHandler = async (req, res,next) => {
  try {
    const { id } = req.params;
    const result = await eventService.getSingleEventFromDB(id as string);
     res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    next(error)
  }
};

const updateEvent: RequestHandler = async (req, res,next) => {
  try {
    const { id } = req.params;
    const result = await eventService.updateEventFromDB(id as string,req.body );
    if (result.rowCount === 0) {
     return res.status(404).json({
        success: false,
        message: "Event not found!!",
      });
    }
    res.status(200).json({
      success: true,
      message: "Event updated successfully!",
      data: result.rows[0],
    });
  } catch (error: any) {
   next(error)
  }
};

const deleteEvent:RequestHandler=async(req,res,next)=>{
 try {
   const {id}=req.params
  const result=await eventService.deleteEventFromDB(id as string)
     if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Event not found!!",
      });
    
    }

      res.status(200).json({
      success: true,
      message: "Event deleted successfully!",
     data:null
    });
 } catch (error) {
  next(error)
 }
}
export const eventController = {
  createEvents,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
};
