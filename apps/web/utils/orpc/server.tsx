import "server-only";

import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";
import { HydrationBoundary, dehydrate } from "@tanstack/react-query";
import type { AppRouter } from "@workspace/api";
import { cache } from "react";
import { createClient } from "@/utils/supabase/server";
import { makeQueryClient } from "./query-client";

export const getQueryClient = cache(makeQueryClient);

const apiUrl = `${process.env.NEXT_PUBLIC_API_URL}/rpc`;

export const getServerOrpc = cache(async () => {
  const supabase = await createClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const headers: Record<string, string> = session?.access_token
    ? { Authorization: `Bearer ${session.access_token}` }
    : {};

  const link = new RPCLink({ url: apiUrl, headers });
  const client = createORPCClient<RouterClient<AppRouter>>(link);
  return createTanstackQueryUtils(client);
});

export function HydrateClient(props: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return <HydrationBoundary state={dehydrate(queryClient)}>{props.children}</HydrationBoundary>;
}
