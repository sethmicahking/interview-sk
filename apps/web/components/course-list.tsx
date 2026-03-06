"use client";

import { orpc } from "@/utils/orpc/client";
import { useQuery } from "@tanstack/react-query";
import { CourseCard } from "./course-card";

export function CourseList() {
  const { data: courses, isLoading, isError } = useQuery(orpc.courses.list.queryOptions());

  if (isLoading) {
    return <div className="text-center text-muted-foreground">Loading courses…</div>;
  }

  if (isError) {
    return <div className="text-center text-destructive">Failed to load courses.</div>;
  }

  if (!courses || courses.length === 0) {
    return <div className="text-center text-muted-foreground">No courses enrolled.</div>;
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
