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
        success:true,
        message:'Event created successfully',
        data:result
    })
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllEvents:RequestHandler=async(req,res)=>{
 try {
   const result= await eventService.getEventsFromDB()
   res.send({
        success:true,
        message:'Events retrived successfully',
        data:result
    })
 } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}

const getSingleEvent:RequestHandler=async(req,res)=>{
try {
  const {id}=req.params
  const result=await eventService.getSingleEvent(id as string)
   res.send({
        success:true,
        message:'Event retrived successfully',
        data:result.rows[0]
    })
} catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}
export const eventController={
    createEvents,
    getAllEvents,
    getSingleEvent
}