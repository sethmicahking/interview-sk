import { HealthCheck } from "@/components/health-check";
import { HydrateClient, orpc, prefetch } from "@/utils/orpc/server";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function HealthPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirect("/sign-in");
  }

  prefetch(orpc.health.check.queryOptions());

  return (
    <HydrateClient>
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-full h-full flex items-center justify-center">
          <HealthCheck />
        </div>
      </div>
    </HydrateClient>
  );
}
