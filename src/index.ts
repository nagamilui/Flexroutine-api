const projectName = "FlexRoutine API";

console.log(`${projectName} iniciada!`);
import * as activity from "./service/activity.service";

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


