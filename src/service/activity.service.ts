import type { Activity, ActivityStatus } from "../types/activity.types";

export function getActivityStatus(
    activity: Activity
): ActivityStatus {
    if (activity.completedMinutes != null){
    if(activity.plannedMinutes <= activity.completedMinutes ){
    return "completed";
    }
    if(activity.completedMinutes === 0){
        return "missed";
    }
    if(activity.plannedMinutes > activity.completedMinutes){
        return "partial";
    }
}
    return "pending";
}

export function calculateRemainingMinutes(
    activity: Activity
): number | null {
    if(activity.completedMinutes != null){
    if(activity.completedMinutes === 0){
        console.log("atividade não feita: " + activity.completedMinutes);
        return activity.completedMinutes;
    }
    if(activity.completedMinutes > activity.plannedMinutes){
        console.log("voce completou tempo a mais do planejado, muito bom!");
        return 0;
    }
    if(activity.completedMinutes != activity.plannedMinutes){
        const result = activity.plannedMinutes - activity.completedMinutes;
        console.log("atividade completa parcialmente " + result)
        return result;
    }
    if(activity.completedMinutes === activity.plannedMinutes){
        console.log("atividade completa");
        return 0;
    }
}
    return null;
}