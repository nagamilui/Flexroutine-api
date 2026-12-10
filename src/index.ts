const projectName = "FlexRoutine API";

console.log(`${projectName} iniciada!`);
import * as Activity from "./service/activity.service";
import { activitySchema } from "./schema/activity.schema";
type RedistributionStrategy = 
  | "single_day" 
  | "specific_days"
  | "consecutive_days";

interface User{
    id: number
    name: string
    email: string
    phone?: string
    timezone?: string
}

