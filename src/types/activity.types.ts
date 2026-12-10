import {z} from "zod"
import { activitySchema } from "../schema/activity.schema";

export type Activity = z.infer<typeof activitySchema>;
export type ActivityStatus = 
    |"pending"
    |"missed"
    |"partial"
    |"completed";
