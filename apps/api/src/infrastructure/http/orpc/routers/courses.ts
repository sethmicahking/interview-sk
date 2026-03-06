import { coursesService } from "@/services/courses.service";
import { z } from "zod";
import { protectedProcedure } from "../init";

const courseSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().nullable(),
});

export const coursesRouter = {
  list: protectedProcedure.output(z.array(courseSchema)).handler(async ({ context }) => {
    return coursesService.listEnrolled(context.user.id);
  }),
};
