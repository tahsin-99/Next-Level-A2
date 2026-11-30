import { JwtPayload } from "jsonwebtoken";
import { IJwtPayload } from "../utils/jwtHelpers";


declare global {
  namespace Express {
    interface Request {
      user: IJwtPayload
    }
  }
}

export type Role = attendee|organizer;


export const USER_ROLE = {
  attendee: "attendee",
  organizer: "organizer",
  
} as const;
export {};