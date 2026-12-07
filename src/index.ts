const projectName = "FlexRoutine API";

console.log(`${projectName} iniciada!`);

interface Activity {
    id: number;
    title: string;
    plannedMinutes: number;
    completedMinutes: number;
}

function calculateRemainingMinutes(
    activity: Activity
): number {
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
    return 0;
}

const activity: Activity = {
    id: 1,
    title: "Japonês",
    plannedMinutes: 30,
    completedMinutes: 15
};

console.log(calculateRemainingMinutes(activity));