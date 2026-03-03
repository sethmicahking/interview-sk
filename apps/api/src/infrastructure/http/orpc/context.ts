import { type KyselyInstance, kyselyInstance } from "@/infrastructure/config/database";

export type ORPCContext = {
  db: KyselyInstance;
  authHeader: string | undefined;
};

export const createORPCContext = (request: Request): ORPCContext => {
  return {
    db: kyselyInstance,
    authHeader: request.headers.get("authorization") ?? undefined,
  };
};
