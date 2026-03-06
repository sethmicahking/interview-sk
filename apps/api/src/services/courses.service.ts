import { kyselyInstance as db } from "@/infrastructure/config/database";

export const coursesService = {
    listEnrolled: async (userId: string) => {
        return db
            .selectFrom("course_members")
            .innerJoin("courses", "courses.id", "course_members.course_id")
            .select(["courses.id", "courses.title", "courses.description"])
            .where("course_members.user_id", "=", userId)
            .orderBy("courses.title", "asc")
            .execute();
    },
};
