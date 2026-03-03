import { coursesRouter } from "./courses";
import { healthRouter } from "./health";

export const appRouter = {
  health: healthRouter,
  courses: coursesRouter,
};

export type AppRouter = typeof appRouter;
