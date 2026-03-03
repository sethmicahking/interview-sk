import { publicProcedure } from "../init";

export const healthRouter = {
  check: publicProcedure.handler(async () => {
    return { status: "ok" as const };
  }),
};
