import {z} from "zod";

export const activitySchema = z.object({
    id: z.int().nonnegative(),
    title: z.string().trim().min(1).max(100),
    plannedMinutes: z.int().positive(),
    completedMinutes: z.int().positive().nullable(),
});