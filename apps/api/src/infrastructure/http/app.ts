import { RPCHandler } from "@orpc/server/fetch";
import { Hono } from "hono";
import { createORPCContext } from "./orpc/context";
import { appRouter } from "./orpc/routers/_app";

const handler = new RPCHandler(appRouter);

const app = new Hono();

app.use("/rpc/*", async (c) => {
  const { matched, response } = await handler.handle(c.req.raw, {
    prefix: "/rpc",
    context: createORPCContext(c.req.raw),
  });

  if (matched) {
    return c.newResponse(response.body, response);
  }

  return c.notFound();
});

export { app };
