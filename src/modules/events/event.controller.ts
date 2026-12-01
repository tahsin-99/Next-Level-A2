import { RequestHandler } from "express";
import { eventService } from "./event.service";

const createEvents: RequestHandler = async (req, res) => {
  try {
    const eventData = {
      ...req.body,
      organizer_id: req.user.id,
    };

    const result = await eventService.createEventIntoDB(eventData);

    res.send({
      success: true,
      message: "Event created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllEvents: RequestHandler = async (req, res) => {
  try {
    const result = await eventService.getEventsFromDB();
    res.send({
      success: true,
      message: "Events retrived successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getSingleEvent: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await eventService.getSingleEventFromDB(id as string);
    res.send({
      success: true,
      message: "Event retrived successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateEvent: RequestHandler = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await eventService.updateEventFromDB(id as string,req.body );
    if (result.rowCount === 0) {
      res.status(404).json({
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
    res.status(500).json({
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const deleteEvent:RequestHandler=async(req,res)=>{
 try {
   const {id}=req.params
  const result=await eventService.deleteEventFromDB(id as string)
     if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "Event not found!!",
      });
    
    }

      res.status(200).json({
      success: true,
      message: "Event deleted successfully!",
     data:result.rows[0]
    });
 } catch (error) {
  
 }
}
export const eventController = {
  createEvents,
  getAllEvents,
  getSingleEvent,
  updateEvent,
  deleteEvent
};
