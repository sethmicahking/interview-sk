"use client";

import { orpc } from "@/utils/orpc/client";
import { useQuery } from "@tanstack/react-query";

export const HealthCheck = () => {
  const { data } = useQuery(orpc.health.check.queryOptions());

  return (
    <div>
      <p>API Status: {data?.status}</p>
    </div>
  );
};
