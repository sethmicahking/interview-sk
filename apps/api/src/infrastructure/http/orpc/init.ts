import { os } from "@orpc/server";
import type { ORPCContext } from "./context";
import { requireAuth } from "./middleware";

/**
 * Base procedure for public endpoints — no auth required.
 * Context contains db and raw authHeader.
 */
export const publicProcedure = os.$context<ORPCContext>();

/**
 * Base procedure for protected endpoints — requires a valid Supabase JWT.
 * Middleware verifies the token and adds `context.user` ({ id, email }).
 */
export const protectedProcedure = os.$context<ORPCContext>().use(requireAuth);
