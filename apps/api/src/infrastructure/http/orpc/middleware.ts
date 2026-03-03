import { os, ORPCError } from "@orpc/server";
import { createClient } from "@supabase/supabase-js";
import type { ORPCContext } from "./context";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;
if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing Supabase env: NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be set",
  );
}

const supabase = createClient(supabaseUrl, supabaseKey);

export const requireAuth = os.$context<ORPCContext>().middleware(async ({ context, next }) => {
  const token = context.authHeader?.replace(/^Bearer\s+/i, "");
  if (!token) throw new ORPCError("UNAUTHORIZED");

  const { data, error } = await supabase.auth.getUser(token);
  if (error || !data.user) throw new ORPCError("UNAUTHORIZED");

  return next({
    context: {
      user: {
        id: data.user.id,
        email: data.user.email ?? "",
      },
    },
  });
});
