import { Router } from "express";
import { eventController } from "./event.controller";
import { authMiddleware } from "../../middleware/auth";


const router=Router()

router.post('/',authMiddleware.verifyToken ,authMiddleware.authorizedRoles("organizer"),eventController.createEvents)
router.get('/',eventController.getAllEvents)
router.get('/:id',eventController.getSingleEvent)
export const eventRoute=router